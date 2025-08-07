from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os
from dotenv import load_dotenv
from config import Config


# Load .env variables if present
load_dotenv()

# Initialize extensions (without app yet)
db=SQLAlchemy()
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

# Import models after db is initialized to avoid circular import
import models

# For running directly
if __name__ == "__main__":
    app.run(debug=True)


