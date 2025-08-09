from models import db
class Role(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.Enum('Donar', 'Recevier', 'Volunteer', name='role_enum'))