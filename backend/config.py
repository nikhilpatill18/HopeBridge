import os
from dotenv import load_dotenv


load_dotenv()

class Config:
    CLOUD_NAME=os.environ.get('CLOUD_NAME')
    CLOUD_API_KEY=os.environ.get('CLOUD_API_KEY')
    CLOUD_API_SECRET=os.environ.get('CLOUD_API_SECRET')
    
    MAIL_SERVER = 'smtp.gmail.com'
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.environ.get('GMAIL_USER')       # Your Gmail
    MAIL_PASSWORD = os.environ.get('GMAIL_PASSWORD')   # App password
    MAIL_DEFAULT_SENDER = os.environ.get('GMAIL_USER')