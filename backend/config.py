import os
from dotenv import load_dotenv


load_dotenv()

class Config:
    CLOUD_NAME=os.environ.get('CLOUD_NAME')
    CLOUD_API_KEY=os.environ.get('CLOUD_API_KEY')
    CLOUD_API_SECRET=os.environ.get('CLOUD_API_SECRET')