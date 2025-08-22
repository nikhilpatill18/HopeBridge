from models import db

class Organization(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    receiver_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    organization_name = db.Column(db.String(200), nullable=False)
    type = db.Column(db.String(100), nullable=False)   # e.g., NGO, Shelter, Company
    people = db.Column(db.Integer, nullable=False)     # number of people
    address = db.Column(db.String(300), nullable=False)

