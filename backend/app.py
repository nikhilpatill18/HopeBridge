from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os
from dotenv import load_dotenv
from config import Config
from routes.auth_routes import auth_user
from routes.donor_routes import donation_requests
from routes.volunteer_routes import volunteer
from models import db
from models import Role
from models.food_category_models import FoodCategory
from flask_cors import CORS


# Load .env variables if present
load_dotenv()

# Initialize extensions (without app yet)
# db=SQLAlchemy()
migrate = Migrate()

# Create Flask app
app = Flask(__name__)

# Configure app
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///fooddonation.db'
app.config.from_object(Config)
app.config['SECRET_KEY']='foodonationapp'

# Initialize extensions with app
db.init_app(app)
migrate.init_app(app, db)
CORS(app)

# blue print

app.register_blueprint(auth_user,url_prefix='/api/v1/auth')
app.register_blueprint(donation_requests, url_prefix='/api/v1/requests')
app.register_blueprint(volunteer, url_prefix='/api/v1/volunteer')

# Import models after db is initialized to avoid circular import
import models

with app.app_context(): 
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

# For running directly
if __name__ == "__main__":
    import json
    from flask import send_from_directory

    @app.route('/api/v1/health-tips', methods=['GET'])
    def get_health_tips():
        try:
            with open('eatright_tips.json', 'r', encoding='utf-8') as f:
                tips = json.load(f)
            return jsonify(tips)
        except Exception as e:
            return jsonify({'error': str(e)}), 500

    app.run(debug=True)



