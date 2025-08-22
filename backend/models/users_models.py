from models import db
from datetime import datetime
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    full_name = db.Column(db.String(255))
    profile_photo=db.Column(db.String(255),nullable=True)
    email = db.Column(db.String(255), unique=True)
    password = db.Column(db.String(255))
    role_id = db.Column(db.Integer, db.ForeignKey('role.id'))
    join_date = db.Column(db.DateTime, default=datetime.utcnow)
    is_verified = db.Column(db.Boolean, default=False)
    last_login = db.Column(db.DateTime)
    is_verified = db.Column(db.Boolean, default=False)   # 🔑 new
