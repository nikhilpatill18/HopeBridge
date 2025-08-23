from flask import Flask,request,jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os
from dotenv import load_dotenv
from config import Config
from routes.auth_routes import auth_user
from routes.donor_routes import donation_requests
from routes.volunteer_routes import volunteer
from routes.health_tips_routes import health_tips
from models import db
from models import Role
from models.food_category_models import FoodCategory
from flask_cors import CORS
import requests
import base64
from flask_mail import Mail



# Load .env variables if present
load_dotenv()



# Initialize extensions (without app yet)
# db=SQLAlchemy()
migrate = Migrate()


mail = Mail()


# Create Flask app
app = Flask(__name__)

# Configure app
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///fooddonation.db'
app.config.from_object(Config)
app.config['SECRET_KEY']='foodonationapp'

# Initialize extensions with app
db.init_app(app)
migrate.init_app(app, db)
mail.init_app(app)
CORS(app)

# blue print

app.register_blueprint(auth_user,url_prefix='/api/v1/auth')
app.register_blueprint(donation_requests, url_prefix='/api/v1/requests')
app.register_blueprint(volunteer, url_prefix='/api/v1/volunteer')
app.register_blueprint(health_tips, url_prefix='/api/v1')

# Import models after db is initialized to avoid circular import
import models

with app.app_context(): 
    # db.session.query(models.users_models.User).delete()
    # db.session.query(models.roles_models.Role).delete()
    # role1=Role(id=1,name="Donor")
    # role2=Role(id=2,name="Receiver")
    # role3=Role(id=3,name="Volunteer")
    # cat1=FoodCategory(id=1,name='cooked')
    # cat2=FoodCategory(id=2,name='uncooked')
    # cat3=FoodCategory(id=3,name='processed')
    # db.session.add_all([role1,role2,role3])
    # db.session.add_all([cat1,cat2,cat3])
    # de=models.volunteer_assignment_models.VolunteerAssignment.query.delete()
    # db.session.query(models.volunteer_assignment_models.VolunteerAssignment).delete()
    db.session.commit()

# GEMINI_API_KEY = "AIzaSyCrS2K3VoKM_kI52vYthkn9gVqn9oTw95"  # put in .env or system env
# GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"

# @app.route("/check-food", methods=["POST"])
# def check_food():
#     if "image" not in request.files:
#         return jsonify({"error": "No image uploaded"}), 400

#     img_file = request.files["image"]
#     img_bytes = img_file.read()
#     img_b64 = base64.b64encode(img_bytes).decode("utf-8")

#     payload = {
#         "contents": [
#             {
#                 "parts": [
#                     {"text": "Is this food fresh or spoiled? Answer only 'Fresh' or 'Spoiled'."},
#                     {
#                         "inline_data": {
#                             "mime_type": "image/jpeg",
#                             "data": img_b64
#                         }
#                     }
#                 ]
#             }
#         ]
#     }

#     headers = {"Content-Type": "application/json"}

#     response = requests.post(
#         f"{GEMINI_URL}?key={GEMINI_API_KEY}",
#         headers=headers,
#         json=payload
#     )

#     try:
#         data = response.json()
#         verdict = data["candidates"][0]["content"]["parts"][0]["text"]
#         print(verdict)
#         return jsonify({"result": verdict})
#     except Exception as e:
#         return jsonify({"error": "Failed to process", "details": str(e), "response": data}), 500

# For running directly
if __name__ == "__main__":
    app.run(debug=True)



