from models import db
class FoodCategory(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.Enum('cooked', 'uncooked', 'processed', name='food_category_enum'))