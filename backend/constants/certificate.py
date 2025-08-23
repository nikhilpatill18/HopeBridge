from models.donation_request_models import DonationRequest
from models.volunteer_assignment_models import VolunteerAssignment
from models.food_item_models import FoodItem
from models.certificates_model import Certificate
from models import db
import io, datetime, cloudinary, cloudinary.uploader
from flask import current_app
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import Color, gold, black, darkblue, navy
from reportlab.lib.units import inch
from reportlab.platypus import Paragraph
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT



def generate_certificate_image(user, title):
    from reportlab.lib import colors
    from reportlab.lib.units import inch
    from reportlab.platypus import Paragraph
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
    from reportlab.lib.enums import TA_CENTER
    
    cloudinary.config(
        cloud_name=current_app.config['CLOUD_NAME'],
        api_key=current_app.config['CLOUD_API_KEY'],
        api_secret=current_app.config['CLOUD_API_SECRET']
    )
    
    buffer = io.BytesIO()
    c = canvas.Canvas(buffer, pagesize=letter)
    width, height = letter  # 612, 792 points
    
    # Background gradient effect (simulated with rectangles)
    c.setFillColor(colors.HexColor('#f8f9fa'))
    c.rect(0, 0, width, height, fill=1)
    
    # Outer decorative border
    c.setStrokeColor(colors.HexColor('#2c3e50'))
    c.setLineWidth(4)
    c.rect(30, 30, width-60, height-60, fill=0)
    
    # Inner decorative border
    c.setStrokeColor(colors.HexColor('#3498db'))
    c.setLineWidth(2)
    c.rect(50, 50, width-100, height-100, fill=0)
    
    # Elegant corner decorations
    corner_size = 40
    # Top-left corner
    c.setFillColor(colors.HexColor('#e8f4fd'))
    c.circle(70, height-70, corner_size//2, fill=1)
    # Top-right corner
    c.circle(width-70, height-70, corner_size//2, fill=1)
    # Bottom-left corner
    c.circle(70, 70, corner_size//2, fill=1)
    # Bottom-right corner
    c.circle(width-70, 70, corner_size//2, fill=1)
    
    # HopeBridge branding at the top
    c.setFillColor(colors.HexColor('#2c3e50'))
    c.setFont("Helvetica-Bold", 16)
    brand_text = "HOPEBRIDGE"
    brand_width = c.stringWidth(brand_text, "Helvetica-Bold", 16)
    c.drawString((width - brand_width) / 2, height - 100, brand_text)
    
    # Small decorative line under brand
    c.setStrokeColor(colors.HexColor('#3498db'))
    c.setLineWidth(2)
    brand_line_start = (width - brand_width) / 2
    brand_line_end = brand_line_start + brand_width
    c.line(brand_line_start, height - 110, brand_line_end, height - 110)
    
    # Header section with background - made taller and more visible
    header_y = height - 170
    c.setFillColor(colors.HexColor('#ffffff'))  # White background for better contrast
    c.setStrokeColor(colors.HexColor('#2c3e50'))
    c.setLineWidth(2)
    c.rect(60, header_y - 25, width-120, 70, fill=1, stroke=1)
    
    # Main title - darker color for better visibility
    c.setFillColor(colors.HexColor('#2c3e50'))  # Dark color on white background
    c.setFont("Helvetica-Bold", 30)
    title_text = "CERTIFICATE OF APPRECIATION"
    title_width = c.stringWidth(title_text, "Helvetica-Bold", 30)
    c.drawString((width - title_width) / 2, header_y, title_text)
    
    # Decorative line under title
    c.setStrokeColor(colors.HexColor('#3498db'))
    c.setLineWidth(3)
    line_start = (width - title_width) / 2
    line_end = line_start + title_width
    c.line(line_start, header_y - 15, line_end, header_y - 15)
    
    # "This certifies that" text
    c.setFillColor(colors.HexColor('#34495e'))
    c.setFont("Helvetica-Oblique", 18)
    certifies_text = "This certifies that"
    certifies_width = c.stringWidth(certifies_text, "Helvetica-Oblique", 18)
    c.drawString((width - certifies_width) / 2, height - 270, certifies_text)
    
    # Recipient name with elegant styling
    c.setFillColor(colors.HexColor('#2c3e50'))
    c.setFont("Helvetica-Bold", 28)
    name_text = user.full_name.upper()
    name_width = c.stringWidth(name_text, "Helvetica-Bold", 28)
    name_x = (width - name_width) / 2
    name_y = height - 320
    
    # Name background highlight
    c.setFillColor(colors.HexColor('#ecf0f1'))
    c.rect(name_x - 20, name_y - 10, name_width + 40, 40, fill=1)
    
    # Draw the name
    c.setFillColor(colors.HexColor('#2c3e50'))
    c.drawString(name_x, name_y, name_text)
    
    # Decorative underline for name
    c.setStrokeColor(colors.HexColor('#3498db'))
    c.setLineWidth(2)
    c.line(name_x, name_y - 15, name_x + name_width, name_y - 15)
    
    # Achievement description
    c.setFillColor(colors.HexColor('#34495e'))
    c.setFont("Helvetica", 16)
    
    # Multi-line text handling for title
    max_width = width - 160
    words = title.split()
    lines = []
    current_line = ""
    
    for word in words:
        test_line = current_line + " " + word if current_line else word
        if c.stringWidth(test_line, "Helvetica", 16) <= max_width:
            current_line = test_line
        else:
            if current_line:
                lines.append(current_line)
            current_line = word
    if current_line:
        lines.append(current_line)
    
    # Draw achievement description lines
    line_height = 20
    start_y = height - 400
    for i, line in enumerate(lines):
        line_width = c.stringWidth(line, "Helvetica", 16)
        c.drawString((width - line_width) / 2, start_y - (i * line_height), line)
    
    # Date section
    date_y = height - 500
    c.setFillColor(colors.HexColor('#2c3e50'))
    c.setFont("Helvetica-Bold", 14)
    date_text = f"Issued on: {datetime.datetime.utcnow().strftime('%B %d, %Y')}"
    date_width = c.stringWidth(date_text, "Helvetica-Bold", 14)
    c.drawString((width - date_width) / 2, date_y, date_text)
    
    # Signature section
    sig_y = height - 580
    
    # Left signature line
    c.setStrokeColor(colors.HexColor('#34495e'))
    c.setLineWidth(1)
    c.line(120, sig_y, 280, sig_y)
    c.setFillColor(colors.HexColor('#7f8c8d'))
    c.setFont("Helvetica", 10)
    c.drawString(150, sig_y - 15, "HopeBridge Authority")
    
    # Right signature line
    c.line(width - 280, sig_y, width - 120, sig_y)
    c.drawString(width - 250, sig_y - 15, "Date")
    
    # Footer decoration with HopeBridge branding
    footer_y = 120
    c.setFillColor(colors.HexColor('#bdc3c7'))
    c.setFont("Helvetica-Oblique", 10)
    footer_text = "★ HopeBridge - Building Bridges to Success ★"
    footer_width = c.stringWidth(footer_text, "Helvetica-Oblique", 10)
    c.drawString((width - footer_width) / 2, footer_y, footer_text)
    
    # Add some decorative elements
    # Small stars around the certificate
    c.setFillColor(colors.HexColor('#f39c12'))
    star_positions = [(150, height-180), (width-150, height-180), 
                     (100, height-400), (width-100, height-400)]
    
    for x, y in star_positions:
        # Simple star shape using lines
        c.setStrokeColor(colors.HexColor('#f39c12'))
        c.setLineWidth(2)
        # Draw a simple star
        c.line(x-5, y, x+5, y)  # Horizontal line
        c.line(x, y-5, x, y+5)  # Vertical line
        c.line(x-3, y-3, x+3, y+3)  # Diagonal /
        c.line(x-3, y+3, x+3, y-3)  # Diagonal \
    
    c.showPage()
    c.save()
    buffer.seek(0)

    # Upload as image
    upload_result = cloudinary.uploader.upload(
        buffer,
        resource_type="image",
        folder="certificates",
        public_id=f"certificate_{user.id}",
        format="png"
    )
    
    return upload_result["secure_url"]

def check_donor_certificate(user):
    """Issue donor certificate after 5 donations"""
    donation_count = db.session.query(FoodItem).filter_by(
        donor_id=user.id, status="inactive"
    ).count()

    if donation_count > 0 and donation_count % 1 == 0:
        title = f"For completing {donation_count} food donations"
        cert_url = generate_certificate_image(user, title)
        cert = Certificate(user_id=user.id, title=title, url=cert_url)
        db.session.add(cert)
        db.session.commit()
        return cert
    return None
def check_volunteer_certificate(user):
    """Issue volunteer certificate after 5 deliveries"""
    delivery_count = db.session.query(VolunteerAssignment).filter_by(
        volunteer_id=user.id, status="delivered"
    ).count()

    if delivery_count > 0 and delivery_count % 1 == 0:
        title = f"For completing {delivery_count} food deliveries"
        cert_url = generate_certificate_image(user, title)
        cert = Certificate(user_id=user.id, title=title, url=cert_url)
        db.session.add(cert)
        db.session.commit()
        return cert
    return None
