from models import db
from datetime import datetime
class VolunteerAssignment(db.Model):
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)

    donation_request_id = db.Column(db.Integer, db.ForeignKey('donation_request.id'), nullable=False)
    volunteer_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    assigned_at = db.Column(db.DateTime, default=datetime.utcnow())
    picked_up_at = db.Column(db.DateTime, nullable=True)
    delivered_at = db.Column(db.DateTime, nullable=True)
    pickup_latitude = db.Column(db.Float, nullable=True)
    pickup_longitude = db.Column(db.Float, nullable=True)
    delivery_latitude = db.Column(db.Float, nullable=True)
    delivery_longitude = db.Column(db.Float, nullable=True)
    confirmation_photo_url = db.Column(db.String, nullable=True)

    status = db.Column(
        db.Enum( 'accepted', 'picked_up', 'on_the_way', 'delivered', 'cancelled',
            name='volunteer_assignment_status'
        ),
        default='accepted',
        nullable=False
    )

    # Relationships
    donation_request = db.relationship('DonationRequest', backref=db.backref('assignments', lazy=True))
    volunteer = db.relationship('User', backref=db.backref('volunteer_assignments', lazy=True))