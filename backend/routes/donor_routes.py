from flask import Blueprint, request, jsonify
from models import db
from models.donation_request_models import DonationRequest
from models.food_item_models import FoodItem
from models.roles_models import Role
from routes.auth_routes import authmiddleware
from models.food_category_models import FoodCategory
from models.users_models import User
from models.foodimage_models import FoodImage
from models.volunteer_assignment_models import VolunteerAssignment


donation_requests = Blueprint('donation_requests', __name__)


# runs when the recevier makes the request
@donation_requests.route('/send-request', methods=['POST'])
@authmiddleware
def create_request():
    
    try:
        user = request.user
        # Prefer form-data, fallback to JSON
        form = request.form or {}
        payload = request.get_json(silent=True) or {}

        def get_value(key):
            return form.get(key) if key in form else payload.get(key)

        food_id_raw = get_value('food_id')
        if not food_id_raw:
            return jsonify({'message': 'food_id is required'}), 400
        try:
            food_id = int(food_id_raw)
        except (TypeError, ValueError):
            return jsonify({'message': 'food_id must be an integer'}), 400

        # Optional receiver location fields
        receiver_location = get_value('receiver_location')
        organization=get_value('organization')
        description=get_value('description')
        quantity=get_value('quantity')
        type=get_value('type')
        receiver_lat_raw = 11.25
        receiver_lng_raw = 10.58
        try:
            receiver_latitude = float(receiver_lat_raw) if receiver_lat_raw not in (None, '') else None
        except (TypeError, ValueError):
            return jsonify({'message': 'receiver_latitude must be a float'}), 400
        try:
            receiver_longitude = float(receiver_lng_raw) if receiver_lng_raw not in (None, '') else None
        except (TypeError, ValueError):
            return jsonify({'message': 'receiver_longitude must be a float'}), 400

        food_item = FoodItem.query.filter_by(id=food_id).first()
        if not food_item:
            return jsonify({'message': 'Food item not found'}), 404

        # Prevent requesting own donation
        if food_item.donor_id == user.id:
            return jsonify({'message': 'You cannot request your own donation'}), 400

        # Prevent duplicate requests for same food by the same receiver (ignore cancelled)
        existing = (
            DonationRequest.query
            .filter_by(food_id=food_item.id, receiver_id=user.id)
            .filter(DonationRequest.status != 'cancelled')
            .first()
        )
        if existing:
            return jsonify({'message': 'Request already exists'}), 409

        donation_request = DonationRequest(
            food_id=food_item.id,
            receiver_id=user.id,
            receiver_location=receiver_location,
            receiver_latitude=receiver_latitude,
            receiver_longitude=receiver_longitude,
            organization=organization,
            description=description,
            type=type,
            quantity=quantity  )
        db.session.add(donation_request)
        db.session.commit()

        return jsonify({
            'message': 'Request created',
            'data': {
                'id': donation_request.id,
                'food_id': donation_request.food_id,
                'receiver_id': donation_request.receiver_id,
                'status': donation_request.status,
                'request_time': donation_request.request_time,
                'receiver_location': donation_request.receiver_location,
                'receiver_latitude': donation_request.receiver_latitude,
                'receiver_longitude': donation_request.receiver_longitude,
                'organization' :donation_request.organization,
                'description' : donation_request.description,
                'type' : donation_request.type,
                'quantity' : donation_request.quantity
                
            }
        }), 201
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500



# fetch the request which made by receiver or donar gets
@donation_requests.route('/', methods=['GET'])
@authmiddleware
def get_my_requests():
    try:
        user = request.user
        role = Role.query.get(user.role_id)
        role_name = role.name if role else None

        # If Receiver: return requests created by the user
        if role_name == 'Recevier':
            requests_qs = DonationRequest.query.filter_by(receiver_id=user.id).all()
        # If Donor: return requests for the user's donations
        elif role_name == 'Donar':
            requests_qs = (
                db.session.query(DonationRequest)
                .join(FoodItem, FoodItem.id == DonationRequest.food_id)
                .filter(FoodItem.donor_id == user.id)
                .all()
            )
        else:
            requests_qs = []

        data = [
            {
                'id': r.id,
                'food_id': r.food_id,
                'receiver_id': r.receiver_id,
                'status': r.status,
                'request_time': r.request_time,
                'receiver_location': r.receiver_location,
                'receiver_latitude': r.receiver_latitude,
                'receiver_longitude': r.receiver_longitude,
            }
            for r in requests_qs
        ]

        return jsonify({'message':'succes','data':response}), 200
    except Exception as e:
        print(e)
        return jsonify({"message": "Server Error"}), 500

# runs when the donor accept the incoming request
@donation_requests.route('/<int:request_id>/accept', methods=['PUT'])
@authmiddleware
def accept_request(request_id: int):
    try:
        user = request.user
        donation_request = DonationRequest.query.get(request_id)
        if not donation_request:
            return jsonify({'message': 'Request not found'}), 404

        food_item = FoodItem.query.get(donation_request.food_id)
        if not food_item:
            return jsonify({'message': 'Food item not found'}), 404

        # Only the donor owning the food item can accept
        if food_item.donor_id != user.id:
            return jsonify({'message': 'Forbidden'}), 403

        donation_request.status = 'accepted'
        db.session.commit()

        return jsonify({'message': 'Request accepted'}), 200
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500



# runs when the donor rejest the upcoming donation
@donation_requests.route('/<int:request_id>/reject', methods=['PUT'])
@authmiddleware
def reject_request(request_id: int):
    try:
        user = request.user
        donation_request = DonationRequest.query.get(request_id)
        if not donation_request:
            return jsonify({'message': 'Request not found'}), 404

        food_item = FoodItem.query.get(donation_request.food_id)
        if not food_item:
            return jsonify({'message': 'Food item not found'}), 404

        # Only the donor owning the food item can reject
        if food_item.donor_id != user.id:
            return jsonify({'message': 'Forbidden'}), 403

        donation_request.status = 'cancelled'
        db.session.commit()

        return jsonify({'message': 'Request rejected'}), 200
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500




# get listing of all the food
@donation_requests.route('/donations/get', methods=['GET'])
@authmiddleware
def get_all_donation():
    try:
        user = request.user  # Authenticated user (from middleware)
        food_datas = FoodItem.query.all()
        result = []

        for food_data in food_datas:
            donar=User.query.filter_by(id=food_data.donor_id).first()
            category=FoodCategory.query.filter_by(id=food_data.category_id).first()
            images=FoodImage.query.filter_by(food_id=food_data.id).all()
            result.append({
                'title':food_data.title,
                'description':food_data.description,
                'quantity':food_data.quantity,
                'location':food_data.location,
                'category':category.name,
                'status':food_data.status,
                'donar_name':donar.full_name,
                'donar_email':donar.email,
                'images':[img.image_url for img in images]
            })

        return jsonify({'message': 'success', 'data': result})

    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500


# ===== CATEGORY ROUTES =====

@donation_requests.route('/categories', methods=['GET'])
def get_categories():
    """Get all food categories"""
    try:
        categories = FoodCategory.query.all()
        return jsonify({
            'message': 'Categories retrieved successfully',
            'data': [{'id': cat.id, 'name': cat.name} for cat in categories]
        }), 200
    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500

# ===== DONATION (FOOD ITEM) ROUTES =====

@donation_requests.route('/donations', methods=['POST'])
@authmiddleware
def create_donation():
    """Create a new food donation"""
    try:
        user = request.user
        print(user)
        # Prefer form-data, fallback to JSON if not present
        form = request.form or {}
        json_payload = request.get_json(silent=True) or {}
        print(form)
        print(json_payload)
        
        def get_value(key):
            return form.get(key) if key in form else json_payload.get(key)
        
        # Validate required fields
        required_fields = ['title', 'description', 'quantity', 'location', 'category']
        for field in required_fields:
            if not get_value(field):
                return jsonify({'message': f'{field} is required'}), 400
        
        # Type conversions
        try:
            
            quantity_val = float(get_value('quantity'))
        except (TypeError, ValueError):
            return jsonify({'message': 'quantity must be an integer'}), 400
        try:
            
            category=FoodCategory.query.filter_by(name=get_value('category').lower()).first()
            print(category)
            print("category")
            category_id_val = int(category.id)
            print(category_id_val)
        except (TypeError, ValueError) as e:
            print(e)
            return jsonify({'message': 'category_id must be an integer'}), 400
        
        latitude_raw = 115
        longitude_raw = 112
        try:
            latitude_val = float(latitude_raw) if latitude_raw not in (None, '') else None
        except (TypeError, ValueError):
            return jsonify({'message': 'latitude must be a float'}), 400
        try:
            longitude_val = float(longitude_raw) if longitude_raw not in (None, '') else None
        except (TypeError, ValueError):
            return jsonify({'message': 'longitude must be a float'}), 400
        
        # Create new food item
        food_item = FoodItem(
            donor_id=user.id,
            category_id=category_id_val,
            title=get_value('title'),
            description=get_value('description'),
            quantity=quantity_val,
            location=get_value('location'),
            latitude=latitude_val,
            longitude=longitude_val,
            status='active',  # Default status
        )
        
        db.session.add(food_item)
        db.session.commit()
        
        return jsonify({
            'message': 'Donation created successfully',
            'data': {
                'id': food_item.id,
                'donor_id': food_item.donor_id,
                'category_id': food_item.category_id,
                'title': food_item.title,
                'description': food_item.description,
                'quantity': food_item.quantity,
                'location': food_item.location,
                'latitude': food_item.latitude,
                'longitude': food_item.longitude,
                'created_at': food_item.created_at
            }
        }), 200
        
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


@donation_requests.route('/donations', methods=['GET'])
@authmiddleware
def get_my_donations():
    """Get all donations created by the authenticated user"""
    try:
        user = request.user
        donations = FoodItem.query.filter(FoodItem.status=="active",FoodItem.donor_id==user.id).all()
        
        data = []
        for donation in donations:
            # Get category name
            category = FoodCategory.query.get(donation.category_id)
            category_name = category.name if category else None
            
            data.append({
                'id': donation.id,
                'donor_id': donation.donor_id,
                'category_id': donation.category_id,
                'category': category_name,
                'title': donation.title,
                'description': donation.description,
                'quantity': donation.quantity,
                'location': donation.location,
                'latitude': donation.latitude,
                'longitude': donation.longitude,
                'status': donation.status,
                'created_at': donation.created_at
            })
        
        print(data)
        return jsonify({'message': 'Donations fetched', 'data': data}), 200
        
    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500


@donation_requests.route('/donations/<int:donation_id>', methods=['PUT'])
@authmiddleware
def update_donation(donation_id: int):
    """Update an existing donation"""
    try:
        user = request.user
        # Prefer form-data, fallback to JSON if not present
        form = request.form or {}
        json_payload = request.get_json(silent=True) or {}

        def get_value(key):
            return form.get(key) if key in form else json_payload.get(key)
        
        # Find the donation
        food_item = FoodItem.query.get(donation_id)
        if not food_item:
            return jsonify({'message': 'Donation not found'}), 404
        
        # Only the donor who created the donation can update it
        if food_item.donor_id != user.id:
            return jsonify({'message': 'Forbidden'}), 403
        
        # Update fields if provided, with type conversion where needed
        title_val = get_value('title')
        if title_val is not None:
            food_item.title = title_val
        description_val = get_value('description')
        if description_val is not None:
            food_item.description = description_val
        quantity_val = get_value('quantity')
        if quantity_val is not None and quantity_val != '':
            try:
                food_item.quantity = int(quantity_val)
            except (TypeError, ValueError):
                return jsonify({'message': 'quantity must be an integer'}), 400
        location_val = get_value('location')
        if location_val is not None:
            food_item.location = location_val
        latitude_val = get_value('latitude')
        if latitude_val is not None and latitude_val != '':
            try:
                food_item.latitude = float(latitude_val)
            except (TypeError, ValueError):
                return jsonify({'message': 'latitude must be a float'}), 400
        longitude_val = get_value('longitude')
        if longitude_val is not None and longitude_val != '':
            try:
                food_item.longitude = float(longitude_val)
            except (TypeError, ValueError):
                return jsonify({'message': 'longitude must be a float'}), 400
        category_name_val = get_value('category_name')
        if category_name_val is not None and category_name_val != '':
            try:
                category = FoodCategory.query.filter_by(name=category_name_val.lower()).first()
                if category:
                    food_item.category_id = category.id
                else:
                    return jsonify({'message': f'Category "{category_name_val}" not found'}), 400
            except (TypeError, ValueError):
                return jsonify({'message': 'category_name must be a string'}), 400
        
        # Handle status update
        status_val = get_value('status')
        if status_val is not None and status_val != '':
            food_item.status = status_val.lower()
        
        db.session.commit()
        
        # Get category name for response
        category = FoodCategory.query.get(food_item.category_id)
        category_name = category.name if category else None
        
        return jsonify({
            'message': 'Donation updated successfully',
            'data': {
                'id': food_item.id,
                'donor_id': food_item.donor_id,
                'category_id': food_item.category_id,
                'category': category_name,
                'title': food_item.title,
                'description': food_item.description,
                'quantity': food_item.quantity,
                'location': food_item.location,
                'latitude': food_item.latitude,
                'longitude': food_item.longitude,
                'status': food_item.status,
                'created_at': food_item.created_at
            }
        }), 200
        
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


@donation_requests.route('/donations/<int:donation_id>', methods=['DELETE'])
@authmiddleware
def delete_donation(donation_id: int):
    """Delete a donation"""
    try:
        user = request.user
        
        # Find the donation
        food_item = FoodItem.query.get(donation_id)
        if not food_item:
            return jsonify({'message': 'Donation not found'}), 404
        
        # Only the donor who created the donation can delete it
        if food_item.donor_id != user.id:
            return jsonify({'message': 'Forbidden'}), 403
        
        # Delete associated donation requests first
        DonationRequest.query.filter_by(food_id=donation_id).delete()
        
        # Delete the food item
        db.session.delete(food_item)
        db.session.commit()
        
        return jsonify({'message': 'Donation deleted successfully'}), 200
        
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500
    
@donation_requests.route('/donations/past', methods=['GET'])
@authmiddleware
def past_donations():
    """Get all donations created by the authenticated user"""
    try:
        user = request.user
        donations = FoodItem.query.filter(FoodItem.status != "active", FoodItem.donor_id == user.id).all()
        
        data = []
        for donation in donations:
            # Get category name
            category = FoodCategory.query.get(donation.category_id)
            category_name = category.name if category else None
            
            data.append({
                'id': donation.id,
                'donor_id': donation.donor_id,
                'category_id': donation.category_id,
                'category': category_name,
                'title': donation.title,
                'description': donation.description,
                'quantity': donation.quantity,
                'location': donation.location,
                'latitude': donation.latitude,
                'longitude': donation.longitude,
                'status': donation.status,
                'created_at': donation.created_at
            })
        
        print(data)
        return jsonify({'message': 'Donations fetched', 'data': data}), 200
        
    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500
