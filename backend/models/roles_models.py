from models import db
class Role(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.Enum('Donor', 'Receiver', 'Volunteer', name='role_enum'))