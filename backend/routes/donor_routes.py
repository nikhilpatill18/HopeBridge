from flask import Blueprint, request, jsonify
from models import db
from models.donation_request_models import DonationRequest
from models.food_item_models import FoodItem
from models.roles_models import Role
from routes.auth_routes import authmiddleware


donation_requests = Blueprint('donation_requests', __name__)


@donation_requests.route('/', methods=['POST'])
@authmiddleware
def create_request():
    try:
        user = request.user
        payload = request.get_json(silent=True) or {}
        food_id = payload.get('food_id') or request.form.get('food_id')

        if not food_id:
            return jsonify({'message': 'food_id is required'}), 400

        food_item = FoodItem.query.filter_by(id=food_id).first()
        if not food_item:
            return jsonify({'message': 'Food item not found'}), 404

        # Prevent requesting own donation
        if food_item.donor_id == user.id:
            return jsonify({'message': 'You cannot request your own donation'}), 400

        # Prevent duplicate requests for same food by the same receiver
        existing = DonationRequest.query.filter_by(food_id=food_item.id, receiver_id=user.id).first()
        if existing:
            return jsonify({'message': 'Request already exists'}), 409

        donation_request = DonationRequest(food_id=food_item.id, receiver_id=user.id)
        db.session.add(donation_request)
        db.session.commit()

        return jsonify({
            'message': 'Request created',
            'data': {
                'id': donation_request.id,
                'food_id': donation_request.food_id,
                'receiver_id': donation_request.receiver_id,
                'is_accepted': donation_request.is_accepted,
                'request_time': donation_request.request_time
            }
        }), 201
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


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
                'is_accepted': r.is_accepted,
                'request_time': r.request_time,
            }
            for r in requests_qs
        ]

        return jsonify({'message': 'Requests fetched', 'data': data}), 200
    except Exception as e:
        print(e)
        return jsonify({'message': 'server error'}), 500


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

        donation_request.is_accepted = True
        db.session.commit()

        return jsonify({'message': 'Request accepted'}), 200
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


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

        db.session.delete(donation_request)
        db.session.commit()

        return jsonify({'message': 'Request rejected'}), 200
    except Exception as e:
        print(e)
        db.session.rollback()
        return jsonify({'message': 'server error'}), 500


