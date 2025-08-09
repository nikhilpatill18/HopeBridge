from models import db
class FoodImage(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    food_id = db.Column(db.Integer, db.ForeignKey('food_item.id'))
    image_url = db.Column(db.String)