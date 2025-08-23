from flask import Blueprint , request,jsonify,make_response,current_app,redirect,url_for
from models import db
from werkzeug.security import generate_password_hash,check_password_hash
from functools import wraps
import jwt
import cloudinary
import cloudinary.uploader
from models.users_models import User
from models.roles_models import Role
from models.orginazation import Organization
import datetime
from flask_mail import Mail, Message
import random
from models.certificates_model import Certificate

auth_user=Blueprint('auth_user',__name__,url_prefix='/api/v1/auth')

mail = Mail()
# middleware

def authmiddleware(f):
    @wraps(f)
    def decorated_function(*args,**kwargs):
        token=request.headers.get('Authorization','').replace('Bearer ','')
        if not token:
            return jsonify({'message':'Unauthorized user'}),401
        try:
            payload=jwt.decode(token,current_app.config['SECRET_KEY'],algorithms='HS256')
            user=User.query.filter_by(id=payload['user_id']).first()
            if not user:
                return jsonify({'message':'User not found'}),404
            request.user=user
        except jwt.ExpiredSignatureError :
            return jsonify({'messgae':'token expired'}),401 
        except jwt.InvalidTokenError :
            return jsonify({'message':'Invalid Token'}),401
        return f(*args,**kwargs)
    return decorated_function

@auth_user.route('/signup',methods=['POST'])
def signup():
    cloudinary.config(
        cloud_name=current_app.config['CLOUD_NAME'],
        api_key=current_app.config['CLOUD_API_KEY'],
        api_secret=current_app.config['CLOUD_API_SECRET']
    )
    try:
        full_name = request.form.get('full_name')
        email = request.form.get('email')
        password = request.form.get('password')
        role = request.form.get('role')
        profile_photo = request.files.get('profile_photo')
        if role=='Receiver':
            org_name=request.form.get('organization_name')
            org_type=request.form.get('organization_type')
            no_of_people=request.form.get('number_of_people')
            org_location=request.form.get('organization_location')
        profile_photo_url = None
        if profile_photo:
            upload_result = cloudinary.uploader.upload(profile_photo)
            profile_photo_url = upload_result['url']

        # Only allow Gmail
        if not email.endswith("@gmail.com"):
            return jsonify({"message": "Please use a valid Gmail address"}), 400

        # Check if email already exists
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            return jsonify({"message": "Email already exists"}), 400

        role_id = Role.query.filter_by(name=role).first().id
        hashedpassword = generate_password_hash(password=password)

        # Create user as unverified
        user = User(
            full_name=full_name,
            email=email,
            password=hashedpassword,
            role_id=role_id,
            last_login=datetime.datetime.utcnow(),
            profile_photo=profile_photo_url,
            is_verified=False
        )
        db.session.add(user)
        db.session.flush()
        if role=='Receiver':
            organization=Organization(receiver_id=user.id,organization_name=org_name,type=org_type,people=no_of_people,address=org_location)
            db.session.add(organization)
        # Generate 6-digit OTP
        otp = str(random.randint(100000, 999999))
        current_app.config.setdefault("OTP_STORE", {})
        current_app.config["OTP_STORE"][email] = otp

        # Send OTP email
        msg = Message(
            "Verify Your Email",
            sender=current_app.config['MAIL_USERNAME'],
            recipients=[email]
        )
        msg.body = f"Hello {full_name},\n\nYour verification OTP is {otp}. It expires in 5 minutes."
        mail.send(msg)
        db.session.commit()

        return jsonify({"message": "User created successfully. Please verify your email with the OTP sent."}), 200

    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message':'server error'}), 500
    
    
@auth_user.route('/verify-email', methods=['POST'])
def verify_email():
    try:
        data = request.get_json()
        email = data.get("email")
        otp = data.get("otp")

        stored_otp = current_app.config.get("OTP_STORE", {}).get(email)
        if not stored_otp:
            return jsonify({"message": "No OTP found, request a new one"}), 400
        if stored_otp != otp:
            return jsonify({"message": "Invalid OTP"}), 400

        user = User.query.filter_by(email=email).first()
        if not user:
            return jsonify({"message": "User not found"}), 404

        user.is_verified = True
        db.session.commit()

        # Remove OTP from memory
        current_app.config["OTP_STORE"].pop(email, None)

        return jsonify({"message": "Email verified successfully"}), 200

    except Exception as e:
        print(e)
        return jsonify({"message": "server error"}), 500
    
 



@auth_user.route('/login',methods=['POST'])
def login():
    try:
        email = request.form.get('email')
        password = request.form.get('password')
        user = User.query.filter_by(email=email).first()
        if not user:
            return jsonify({'message':'User not found, enter correct email'}), 404

        # Only verified users can login
        if not user.is_verified:
            return jsonify({"message": "Please verify your email first"}), 403

        checkPass = check_password_hash(user.password, password)
        if not checkPass:
            return jsonify({'message':'Unauthorized request'}), 401

        role = Role.query.get(user.role_id).name
        accessToken = jwt.encode({
            'user_id': user.id,
            'role': role,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1)
        }, current_app.config['SECRET_KEY'], algorithm='HS256')

        user.last_login = datetime.datetime.utcnow()
        db.session.commit()

        response = make_response(jsonify({
            "message": 'Login successfully',
            'data': {
                'user_id': user.id,
                'full_name': user.full_name,
                'join_date': user.join_date,
                'profile_photo': user.profile_photo,
                'email': user.email
            },
            'cookies': accessToken
        }), 200)
        response.set_cookie('accessToken', accessToken, httponly=False, secure=True)
        return response

    except Exception as e:
        print(e)
        return jsonify({'message':'server error'}), 500


@auth_user.route('/logout')
@authmiddleware
def logout():
    try:
        response=make_response(jsonify({'message':'Logout successfully'}),200)
        response.delete_cookie('accessToken')
        return response
    except Exception as e:
        print(e)
        return jsonify({'messgae':'server error'}),500



@auth_user.route('/updateprofile', methods=['PUT'])
@authmiddleware
def update_profile():
    """Update user profile"""
    try:
        user = request.user
        
        # Get data from request
        data = request.get_json()
        
        # Update allowed fields
        if 'full_name' in data:
            user.full_name = data['full_name']
        if 'email' in data:
            # Check if email is already taken by another user
            existing_user = User.query.filter_by(email=data['email']).first()
            if existing_user and existing_user.id != user.id:
                return jsonify({'message': 'Email already exists'}), 400
            user.email = data['email']
        
        db.session.commit()
        
        return jsonify({
            'message': 'Profile updated successfully',
            'data': {
                'id': user.id,
                'full_name': user.full_name,
                'email': user.email,
                'profile_photo': user.profile_photo,
                'join_date': user.join_date,
                'last_login': user.last_login,
                'is_verified': user.is_verified
            }
        }), 200
        
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


@auth_user.route('/profile', methods=['GET'])
@authmiddleware
def get_profile():
    """Get current user's profile data"""
    try:
        user = request.user
        role = Role.query.get(user.role_id)
        
        return jsonify({
            'message': 'Profile retrieved successfully',
            'data': {
                'id': user.id,
                'full_name': user.full_name,
                'email': user.email,
                'profile_photo': user.profile_photo,
                'role': role.name if role else None,
                'join_date': user.join_date,
                'last_login': user.last_login,
                'is_verified': user.is_verified
            }
        }), 200
    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500


@auth_user.route('/stats', methods=['GET'])
@authmiddleware
def get_user_stats():
    """Get user statistics including donation count"""
    try:
        user = request.user
        role = Role.query.get(user.role_id)
        role_name = role.name if role else None
        
        print(f"Getting stats for user {user.id} with role {role_name}")
        
        # Get donation statistics based on user role
        if role_name == 'Donor':
            # For donors: count their donations
            from models.food_item_models import FoodItem
            
            # Get all donations by this donor
            all_donations = FoodItem.query.filter_by(donor_id=user.id).all()
            total_donations = len(all_donations)
            
            print(f"Found {total_donations} total donations for user {user.id}")
            
            # Count active donations (status is 'active' or None)
            active_donations = FoodItem.query.filter(
                FoodItem.donor_id == user.id,
                (FoodItem.status == 'active') | (FoodItem.status.is_(None))
            ).count()
            
            # Count past donations (status is not 'active' and not None)
            past_donations = FoodItem.query.filter(
                FoodItem.donor_id == user.id,
                FoodItem.status != 'active',
                FoodItem.status.isnot(None)
            ).count()
            
            print(f"Donor stats - Total: {total_donations}, Active: {active_donations}, Past: {past_donations}")
            
            # Debug: print all donations
            for donation in all_donations:
                print(f"Donation ID: {donation.id}, Title: {donation.title}, Status: {donation.status}")
            
        elif role_name == 'Receiver':
            # For receivers: count their requests
            from models.donation_request_models import DonationRequest
            
            # Get all requests by this receiver
            all_requests = DonationRequest.query.filter_by(receiver_id=user.id).all()
            total_donations = len(all_requests)
            
            # Count pending requests
            active_donations = DonationRequest.query.filter_by(
                receiver_id=user.id, 
                status='pending'
            ).count()
            
            # Count non-pending requests
            past_donations = DonationRequest.query.filter(
                DonationRequest.receiver_id == user.id,
                DonationRequest.status != 'pending'
            ).count()
            
            print(f"Receiver stats - Total: {total_donations}, Active: {active_donations}, Past: {past_donations}")
        elif role_name == 'Volunteer':
            from models.volunteer_assignment_models import VolunteerAssignment

            total_donations = VolunteerAssignment.query.filter(VolunteerAssignment.volunteer_id==user.id).count()
            active_donations = VolunteerAssignment.query.filter(VolunteerAssignment.volunteer_id==user.id,VolunteerAssignment.status=='accepted').count()
            past_donations = VolunteerAssignment.query.filter(VolunteerAssignment.volunteer_id==user.id,VolunteerAssignment.status=='delivered').count()

            print(f"Volunteer stats - Total: {total_donations}, Active: {active_donations}, Past: {past_donations}")


        else:
            total_donations = 0
            active_donations = 0
            past_donations = 0
            print(f"Unknown role {role_name} - setting all stats to 0")
        
        return jsonify({
            'message': 'User statistics retrieved successfully',
            'data': {
                'total_donations': total_donations,
                'active_donations': active_donations,
                'past_donations': past_donations,
                'role': role_name
            }
        }), 200
    except Exception as e:
        print(f"Error in get_user_stats: {e}")
        return jsonify({'message': 'server error'}), 500


@auth_user.route('/me', methods=['GET'])
def me():
    token=request.headers.get('Authorization','').replace('Bearer ','')
    print(token)
    if not token:
        return jsonify({'message': 'No token found'}), 401

    try:
        decoded = jwt.decode(
            token,
            current_app.config['SECRET_KEY'],
            algorithms=['HS256']
        )
        user=User.query.get(decoded['user_id'])
        return jsonify({
            'user_id': decoded['user_id'],
            'full_name':user.full_name,
            'email':user.email,
            'role': decoded['role']
        }), 200
    except jwt.ExpiredSignatureError:
        return jsonify({'message': 'Token expired'}), 401
    except jwt.InvalidTokenError:
        return jsonify({'message': 'Invalid token'}), 401


@auth_user.route('/debug-donations', methods=['GET'])
@authmiddleware
def debug_donations():
    """Debug route to check donations in database"""
    print("hello")
    try:
        user = request.user
        from models.food_item_models import FoodItem
        
        # Get all donations for this user
        donations = FoodItem.query.filter_by(donor_id=user.id).all()
        
        donation_data = []
        for donation in donations:
            donation_data.append({
                'id': donation.id,
                'title': donation.title,
                'status': donation.status,
                'created_at': donation.created_at.isoformat() if donation.created_at else None
            })
        
        return jsonify({
            'message': 'Debug donations data',
            'user_id': user.id,
            'total_donations': len(donations),
            'donations': donation_data
        }), 200
    except Exception as e:
        print(f"Error in debug_donations: {e}")
        return jsonify({'message': 'server error'}), 500
    
@auth_user.route("/certificate", methods=["GET"])
@authmiddleware
def get_certificates():
    try:
        user=request.user
        certs = Certificate.query.filter_by(user_id=user.id).all()
        print(certs)
        return jsonify({'data':[{"id": c.id, "title": c.title, "url": c.url, "issued_at": c.issued_at} for c in certs]})
    except Exception as e:
        print(e)
        return jsonify({'message':'server error'}),500
        return jsonify({'message': 'server error'}), 500