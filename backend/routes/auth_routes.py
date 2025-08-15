from flask import Blueprint , request,jsonify,make_response,current_app,redirect,url_for
from models import db
from werkzeug.security import generate_password_hash,check_password_hash
from functools import wraps
import jwt
import cloudinary
import cloudinary.uploader
from models.users_models import User
from models.roles_models import Role
import datetime


auth_user=Blueprint('auth_user',__name__,url_prefix='/api/v1/auth')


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
        full_name=request.form.get('full_name')
        email=request.form.get('email')
        password=request.form.get('password')
        role=request.form.get('role')
        profile_photo=request.files.get('profile_photo')
        profile_photo_url=None
        if profile_photo:
            upload_result=cloudinary.uploader.upload(profile_photo)
            profile_photo_url=upload_result['url']
        
        role_id=Role.query.filter_by(name=role).first().id
        hashedpassword=generate_password_hash(password=password)
        print(hashedpassword)
        user=User(full_name=full_name,email=email,password=hashedpassword,role_id=role_id,last_login=datetime.datetime.utcnow(),profile_photo=profile_photo_url)
        db.session.add(user)
        db.session.flush()
        if not user:
            return jsonify({'message':'Server error not able to create the user'}),500
        accessToken=jwt.encode({'user_id':user.id,'role':role,'exp':datetime.datetime.utcnow()+datetime.timedelta(hours=1)
},current_app.config['SECRET_KEY'],algorithm='HS256')
        response=make_response(jsonify({'message':'User created successfully','data':{'user_id':user.id,'full_name':user.full_name,'join_date':user.join_date,'profile_photo':user.profile_photo,'email':user.email},'cookies':accessToken}),200)
        response.set_cookie('accessToken',accessToken,httponly=True,secure=False)
        db.session.commit()
        return response
    except Exception as e:
        print(e)
        return jsonify({'message':'server error '}),500


@auth_user.route('/login',methods=['POST'])
def login():
    try:
        email=request.form.get('email')
        password=request.form.get('password')
        user=User.query.filter_by(email=email).first()
        if not user:
            return jsonify({'message':'User not found enter correct email'}),404
        checkPass=check_password_hash(user.password,password)
        if not checkPass:
            return jsonify({'message':'Unauthorized request'}),401
        role=Role.query.get(user.role_id).name
        accessToken=jwt.encode({'user_id':user.id,'role':role,'exp':datetime.datetime.utcnow()+datetime.timedelta(hours=1)},
        current_app.config['SECRET_KEY'],
        algorithm='HS256')
        user.last_login=datetime.datetime.utcnow()
        db.session.commit()
        response=make_response(jsonify({"message":'login successfully','data':{'user_id':user.id,'full_name':user.full_name,'join_date':user.join_date,'profile_photo':user.profile_photo,'email':user.email},'cookies':accessToken}),200)
        response.set_cookie('accessToken',accessToken,httponly=False,secure=True)
        return response
    except Exception as e:
        print(e)
        return jsonify({'message':'server  error'}),500
    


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



@auth_user.route('/updateprofile')
@authmiddleware
def update_profile():
    try:
        user=request.user
        
        pass
    except Exception as e:
        print(e)
        return jsonify({'message':'server error'}),500
    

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
        return jsonify({
            'user_id': decoded['user_id'],
            'role': decoded['role']
        }), 200
    except jwt.ExpiredSignatureError:
        return jsonify({'message': 'Token expired'}), 401
    except jwt.InvalidTokenError:
        return jsonify({'message': 'Invalid token'}), 401