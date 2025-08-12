from flask import Blueprint , request,jsonify,make_response,current_app,redirect,url_for
from routes.auth_routes import authmiddleware
from models.donation_request_models import DonationRequest
from models.volunteer_assignment_models import VolunteerAssignment



volunteer=Blueprint('volunteer',__name__,url_prefix='/api/v1/volunteer')



@volunteer.route('/get-requests',methods=['GET'])
def get_request():
    try:
        user=request.user
    except Exception as e:
        print(Exception)
        return jsonify({'message':'server error'}),500