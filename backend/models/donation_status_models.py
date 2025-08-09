from models import db
class DonationStatus(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    food_id = db.Column(db.Integer, db.ForeignKey('food_item.id'), unique=True)
    status_id = db.Column(db.Enum('pickedup', 'delivered', 'ontheway', name='status_enum'))