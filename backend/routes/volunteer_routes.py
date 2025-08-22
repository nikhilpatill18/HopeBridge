from flask import Blueprint , request,jsonify,make_response,current_app,redirect,url_for
from routes.auth_routes import authmiddleware
from models import db
from models.donation_request_models import DonationRequest
from models.volunteer_assignment_models import VolunteerAssignment
from models.food_item_models import FoodItem
from models.food_category_models import FoodCategory
from models.foodimage_models import FoodImage
from models.location_track_models import LocationTrack
from models.users_models import User
from routes.auth_routes import authmiddleware
from datetime import datetime
from sqlalchemy import or_
from constants.certificate import generate_certificate_image,check_donor_certificate,check_volunteer_certificate



volunteer=Blueprint('volunteer',__name__,url_prefix='/api/v1/volunteer')



@volunteer.route('/get-requests',methods=['GET'])
@authmiddleware
def get_request():
    try:
        user = request.user  
        result = []

        requests = DonationRequest.query.filter_by(status='accepted').all()
        is_active=VolunteerAssignment.query.filter_by(volunteer_id=user.id).filter(or_(VolunteerAssignment.status=='accepted',VolunteerAssignment.status=='picked_up',VolunteerAssignment.status=='on_the_way')).first()
        print(is_active)
        for req in requests:
            foodData = FoodItem.query.get(req.food_id)
            if not foodData:
                continue

            images = FoodImage.query.filter_by(food_id=req.food_id).all()
            image_urls = [img.image_url for img in images]

            result.append({
                'id':req.id,
                'title': foodData.title,
                'description': foodData.description,
                'quantity': foodData.quantity,
                'pickup': foodData.location,
                'drop': req.receiver_location,
                'images': image_urls,
                'status':foodData.status,
            })

        return jsonify({'message': 'Success', 'data': result,'is_active':True if is_active else False})    
    except Exception as e:
        print(e)
        return jsonify({'message':'server error'}),500
    


# runs when the voluntter accept the donation requets
@volunteer.route('/accept-request/<int:donation_request_id>',methods=['GET'])
@authmiddleware
def accept_request(donation_request_id:int):

    try:
        user = request.user  # volunteer object from auth middleware
        donation_req = DonationRequest.query.get(donation_request_id)
        if not donation_req:
            return jsonify({'message': 'Donation request not found'}), 404

        if donation_req.status != 'accepted':
            return jsonify({'message': 'This request is not available for volunteer assignment'}), 400


        existing_assignment = VolunteerAssignment.query.filter_by(
            donation_request_id=donation_request_id
        ).first()
        if existing_assignment:
            return jsonify({'message': 'This delivery has already been taken'}), 400


        food_item = FoodItem.query.get(donation_req.food_id)
        if not food_item:
            return jsonify({'message': 'Food item not found'}), 404

        assignment = VolunteerAssignment(
            donation_request_id=donation_request_id,
            volunteer_id=user.id,
            pickup_latitude=food_item.latitude,
            pickup_longitude=food_item.longitude,
            delivery_latitude=donation_req.receiver_latitude,
            delivery_longitude=donation_req.receiver_longitude,
            status='accepted'
        )
        db.session.add(assignment)


        donation_req.status = 'assigned'

        db.session.commit()

        return jsonify({
            'message': 'Delivery accepted successfully',
            'assignment_id': assignment.id,
            'pickup': {
                'location':food_item.location,
                'lat': food_item.latitude,
                'lng': food_item.longitude
            },
            'delivery': {
                'location':donation_req.receiver_location,
                'lat': donation_req.receiver_latitude,
                'lng': donation_req.receiver_longitude
            }
        }), 200
    except Exception as e:
        print(e)
        return jsonify({'messgae':'server error'}),200
    




@volunteer.route('/update-status/<int:request_id>',methods=['PUT'])
@authmiddleware
def update_status(request_id):
    try:
        print(request.get_json('status'))
        status=request.get_json('status')['status']
        assignment=VolunteerAssignment.query.get(request_id)
        donation_request=DonationRequest.query.get(assignment.donation_request_id)
        food_data=FoodItem.query.get(donation_request.food_id)
        if status=='picked_up':
            assignment.picked_up_at=datetime.utcnow()
        elif status=='delivered':
            assignment.delivered_at=datetime.utcnow()
            food_data.status='inactive'
            donation_request.status='completed'
            volunteer = User.query.get(assignment.volunteer_id)
            donor = User.query.get(food_data.donor_id)
            db.session.flush()
            # Check for volunteer certificate
            cert = check_volunteer_certificate(volunteer)

                # Check for donor certificate
            donor_cert = check_donor_certificate(donor)
            
        assignment.status=status
        db.session.commit()
        return jsonify({'message':'status updated success fully'}),200
    except Exception as e:
        print(e)
        return jsonify({'message':'server error'})
    

@volunteer.route('/updatelocation',methods=['POST'])
@authmiddleware
def update_location():
    try:
        lat = request.form.get('latitude')
        lon = request.form.get('longitude')
        user = request.user

        # Validate input
        if not lat or not lon:
            return jsonify({'message': 'Latitude and Longitude are required'}), 400

        # Save the new location
        new_location = LocationTrack(
            volunteer_id=user.id,  # assuming middleware sets request.user.id
            latitude=float(lat),
            longitude=float(lon)
        )
        db.session.add(new_location)
        db.session.commit()

        # Get the latest location
        latest_location = (
            LocationTrack.query
            .filter_by(volunteer_id=user.id)
            .order_by(LocationTrack.timestamp.desc())
            .first()
        )

        return jsonify({
            'message': 'Location updated successfully',
            'latest_location': {
                'latitude': latest_location.latitude,
                'longitude': latest_location.longitude,
                'timestamp': latest_location.timestamp.isoformat()
            }
        }), 200
        

    except Exception as e:
        print(e)
        return jsonify({'message':'server error'})

@volunteer.route('/get-location/<int:volunteer_id>',methods=['GET'])
@authmiddleware
def get_location(volunteer_id):
    try:
        latest_location = (
            LocationTrack.query
            .filter_by(volunteer_id=volunteer_id)
            .order_by(LocationTrack.timestamp.desc())
            .first()
        )

        return jsonify({
            'message': 'Location updated successfully',
            'latest_location': {
                'latitude': latest_location.latitude,
                'longitude': latest_location.longitude,
                'timestamp': latest_location.timestamp.isoformat()
            }
        }), 200
    except Exception as e:
        print(e)
        return jsonify({'message':'server error'})

@volunteer.route('/get-requests/past',methods=['GET'])
@authmiddleware
def get_request_past():
    try:
        user = request.user  
        data = []

        # Delivered assignments for this volunteer
        assignments = VolunteerAssignment.query.filter_by(
            volunteer_id=user.id,
            status='delivered'
        ).all()

        for assignment in assignments:
            donation = assignment.donation_request
            if not donation or donation.status != 'completed':
                continue

            food = donation.food_item  # ✅ directly via relationship
            if not food:
                continue

            images = FoodImage.query.filter_by(food_id=food.id).all()
            image_urls = [img.image_url for img in images]

            data.append({
                'assignment_id': assignment.id,
                'donation_id': donation.id,
                'food_id': food.id,
                'title': food.title,
                'description': food.description,
                'quantity': food.quantity,
                'pickup': food.location,
                'drop': donation.receiver_location,
                'delivered_at': assignment.delivered_at,
                'images': image_urls
            })

        return jsonify({'message': 'Success', 'data': data})

    except Exception as e:
        print("Error in get_request_past:", e)
        return jsonify({'message': 'server error'}), 500



@volunteer.route('/active-delivery', methods=['GET'])
@authmiddleware
def active_delivery():
    try:
        user = request.user  # logged-in volunteer

        # Get all active assignments for this volunteer
        assignments = VolunteerAssignment.query.filter_by(
            volunteer_id=user.id,   # or other active statuses like 'picked_up', 'on_the_way'
        ).filter(or_(VolunteerAssignment.status=='accepted',VolunteerAssignment.status=='picked_up',VolunteerAssignment.status=='on_the_way')).all()

        result = []
        for assignment in assignments:
            req = assignment.donation_request  # thanks to relationship
            food_data=FoodItem.query.get(req.food_id)
            result.append({
                "assignment_id": assignment.id,
                "donation_request_id": req.id,
                "title": food_data.title,
                'donor_location':food_data.location,
                "organization": req.organization,
                "type": req.type,
                "quantity": req.quantity,
                "description": req.description,
                "receiver_id": req.receiver_id,
                "receiver_location": req.receiver_location,
                "receiver_latitude": req.receiver_latitude,
                "receiver_longitude": req.receiver_longitude,
                "donation_status": req.status,
                "assignment_status": assignment.status,
                "assigned_at": assignment.assigned_at.strftime("%Y-%m-%d %H:%M:%S") if assignment.assigned_at else None,
                "picked_up_at": assignment.picked_up_at.strftime("%Y-%m-%d %H:%M:%S") if assignment.picked_up_at else None,
                "delivered_at": assignment.delivered_at.strftime("%Y-%m-%d %H:%M:%S") if assignment.delivered_at else None,
            })

        return jsonify({"active_deliveries": result}), 200

    except Exception as e:
        print(e)
        return jsonify({"message": "Server error"}), 500

