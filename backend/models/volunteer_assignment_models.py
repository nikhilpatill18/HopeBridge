from models import db
from datetime import datetime
class VolunteerAssignment(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    food_id = db.Column(db.Integer, db.ForeignKey('food_item.id'))
    volunteer_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    assigned_at = db.Column(db.DateTime, default=datetime.utcnow)
    delivered_at = db.Column(db.DateTime)
    delivery_otp = db.Column(db.String(10))
    confirmation_photo_url = db.Column(db.String)