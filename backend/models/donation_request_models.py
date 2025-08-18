from models import db
from datetime import datetime
class DonationRequest(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    food_id = db.Column(db.Integer, db.ForeignKey('food_item.id'))
    organization = db.Column(db.String(500))
    type = db.Column(db.String(255))
    quantity = db.Column(db.Integer)
    description = db.Column(db.String(255))
    receiver_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    request_time = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(
        db.Enum(
            'pending', 'accepted', 'assigned', 'completed', 'cancelled',
            name='donation_request_status'
        ),
        default='pending'
    )

    # Store receiver location for delivery purposes
    receiver_location = db.Column(db.String(255))
    receiver_latitude = db.Column(db.Float)
    receiver_longitude = db.Column(db.Float)

    # ✅ Relationship to FoodItem
    food_item = db.relationship("FoodItem", backref=db.backref("donation_requests", lazy=True))

    