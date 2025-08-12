from models import db
from datetime import datetime
class FoodItem(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    donor_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    category_id = db.Column(db.Integer, db.ForeignKey('food_category.id'))
    title = db.Column(db.String(255))
    description = db.Column(db.Text)
    quantity = db.Column(db.Integer)
    location = db.Column(db.String(255))
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)
    status=db.Column(db.String(255),nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)