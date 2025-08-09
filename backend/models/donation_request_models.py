from models import db
from datetime import datetime
class DonationRequest(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    food_id = db.Column(db.Integer, db.ForeignKey('food_item.id'))
    receiver_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    request_time = db.Column(db.DateTime, default=datetime.utcnow)
    is_accepted = db.Column(db.Boolean, default=False)