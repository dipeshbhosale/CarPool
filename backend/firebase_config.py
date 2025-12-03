import firebase_admin
from firebase_admin import credentials, firestore
import os

# Use environment variable or fallback to local file
SERVICE_ACCOUNT_PATH = os.getenv(
    'FIREBASE_SERVICE_ACCOUNT_PATH',
    r"C:\Users\v-dibhosale\Downloads\carpool\carpool-89118-firebase-adminsdk-fbsvc-5698590ce2.json"
)

def initialize_firebase():
    """Initialize Firebase Admin SDK"""
    try:
        cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
        firebase_admin.initialize_app(cred)
        db = firestore.client()
        print("✅ Firebase initialized successfully")
        return db
    except Exception as e:
        print(f"❌ Firebase initialization failed: {e}")
        return None

def get_firestore_db():
    """Get Firestore database instance"""
    try:
        return firestore.client()
    except Exception as e:
        print(f"Error getting Firestore client: {e}")
        return None
