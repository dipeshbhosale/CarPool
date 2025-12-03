from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from firebase_config import initialize_firebase, get_firestore_db

app = FastAPI(title="Carpool API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Firebase
db = initialize_firebase()
FIREBASE_ENABLED = db is not None

# Pydantic models
class Driver(BaseModel):
    id: str
    name: str
    rating: float
    reviewsCount: int
    avatarUrl: Optional[str] = None

class Trip(BaseModel):
    driver: Driver
    origin: str
    destination: str
    date: str
    time: str
    price: float
    seatsAvailable: int
    duration: Optional[str] = None
    description: Optional[str] = None
    isAiSuggested: Optional[bool] = False

class TripCreate(BaseModel):
    driver_id: str
    driver_name: str
    origin: str
    destination: str
    date: str
    time: str
    price: float
    seats_available: int
    duration: Optional[str] = None
    description: Optional[str] = None

class Booking(BaseModel):
    trip_id: str
    passenger_id: str
    passenger_name: str
    seats: int

class UserLogin(BaseModel):
    email: str
    password: str
    name: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    created_at: str

class HistoryItem(BaseModel):
    user_id: str
    type: str  # 'booking', 'trip_created', 'search', 'login'
    description: str
    details: dict
    timestamp: Optional[str] = None

# Mock data for testing
MOCK_TRIPS = [
    {
        "id": "1",
        "driver": {"id": "d1", "name": "Arjun", "rating": 4.8, "reviewsCount": 124, "avatarUrl": "https://picsum.photos/50/50?random=1"},
        "origin": "Delhi",
        "destination": "Agra",
        "date": "2023-11-15",
        "time": "07:00",
        "price": 450,
        "seatsAvailable": 3,
        "duration": "3h 30m",
        "description": "Going to visit Taj Mahal. Spacious boot for luggage."
    },
    {
        "id": "2",
        "driver": {"id": "d2", "name": "Priya", "rating": 4.5, "reviewsCount": 42, "avatarUrl": "https://picsum.photos/50/50?random=2"},
        "origin": "Mumbai",
        "destination": "Pune",
        "date": "2023-11-15",
        "time": "14:30",
        "price": 350,
        "seatsAvailable": 1,
        "duration": "2h 45m",
        "description": "Daily commuter, AC on, good music playlist."
    }
]

@app.get("/")
def read_root():
    return {
        "message": "Carpool API is running",
        "firebase_enabled": FIREBASE_ENABLED,
        "endpoints": ["/search_trips", "/create_trip", "/book_trip", "/login", "/register", "/history", "/add_history"]
    }

@app.post("/add_history")
def add_history(history: HistoryItem):
    """Add a history item for a user"""
    if FIREBASE_ENABLED:
        try:
            history_data = {
                "user_id": history.user_id,
                "type": history.type,
                "description": history.description,
                "details": history.details,
                "timestamp": history.timestamp or datetime.now().isoformat()
            }
            
            doc_ref = db.collection('history').add(history_data)
            return {
                "success": True,
                "history_id": doc_ref[1].id
            }
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error adding history: {str(e)}")
    else:
        return {"success": True, "history_id": "mock_history_id"}

@app.get("/history/{user_id}")
def get_user_history(user_id: str, limit: int = 50):
    """Get history for a specific user"""
    if FIREBASE_ENABLED:
        try:
            history_ref = db.collection('history')
            query = history_ref.where('user_id', '==', user_id).order_by('timestamp', direction='DESCENDING').limit(limit)
            
            results = query.stream()
            history_items = []
            for doc in results:
                item_data = doc.to_dict()
                item_data['id'] = doc.id
                history_items.append(item_data)
            
            return history_items
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error fetching history: {str(e)}")
    else:
        return []

@app.post("/register")
def register_user(user: UserLogin):
    """Register a new user"""
    if FIREBASE_ENABLED:
        try:
            # Check if user already exists
            users_ref = db.collection('users')
            existing_user = users_ref.where('email', '==', user.email).limit(1).stream()
            
            if any(existing_user):
                raise HTTPException(status_code=400, detail="User already exists")
            
            # Create new user
            user_data = {
                "email": user.email,
                "name": user.name or user.email.split('@')[0],
                "password": user.password,  # In production, hash this!
                "created_at": datetime.now().isoformat(),
                "rating": 5.0,
                "reviewsCount": 0
            }
            
            doc_ref = db.collection('users').add(user_data)
            
            return {
                "success": True,
                "user": {
                    "id": doc_ref[1].id,
                    "email": user.email,
                    "name": user_data["name"],
                    "created_at": user_data["created_at"]
                }
            }
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error creating user: {str(e)}")
    else:
        return {
            "success": True,
            "user": {
                "id": "mock_user_id",
                "email": user.email,
                "name": user.name or user.email.split('@')[0],
                "created_at": datetime.now().isoformat()
            }
        }

@app.post("/login")
def login_user(user: UserLogin):
    """Login a user"""
    if FIREBASE_ENABLED:
        try:
            # Find user by email
            users_ref = db.collection('users')
            user_query = users_ref.where('email', '==', user.email).limit(1).stream()
            
            user_doc = None
            for doc in user_query:
                user_doc = doc
                break
            
            if not user_doc:
                raise HTTPException(status_code=404, detail="User not found")
            
            user_data = user_doc.to_dict()
            
            # Check password (in production, use proper password hashing)
            if user_data.get('password') != user.password:
                raise HTTPException(status_code=401, detail="Invalid password")
            
            # Update last login
            db.collection('users').document(user_doc.id).update({
                'last_login': datetime.now().isoformat()
            })
            
            return {
                "success": True,
                "user": {
                    "id": user_doc.id,
                    "email": user_data["email"],
                    "name": user_data["name"],
                    "rating": user_data.get("rating", 5.0),
                    "reviewsCount": user_data.get("reviewsCount", 0),
                    "created_at": user_data["created_at"]
                }
            }
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error logging in: {str(e)}")
    else:
        return {
            "success": True,
            "user": {
                "id": "mock_user_id",
                "email": user.email,
                "name": user.email.split('@')[0],
                "rating": 5.0,
                "reviewsCount": 0,
                "created_at": datetime.now().isoformat()
            }
        }

@app.get("/search_trips")
def search_trips(origin: Optional[str] = None, destination: Optional[str] = None, date: Optional[str] = None):
    """Search for available trips"""
    if FIREBASE_ENABLED:
        try:
            trips_ref = db.collection('trips')
            query = trips_ref
            
            # Apply filters if provided
            if origin:
                query = query.where('origin', '==', origin)
            if destination:
                query = query.where('destination', '==', destination)
            if date:
                query = query.where('date', '==', date)
            
            # Only show trips with available seats
            query = query.where('seatsAvailable', '>', 0)
            
            results = query.stream()
            trips = []
            for doc in results:
                trip_data = doc.to_dict()
                trip_data['id'] = doc.id
                trips.append(trip_data)
            
            return trips if trips else MOCK_TRIPS
        except Exception as e:
            print(f"Firebase query error: {e}")
            return MOCK_TRIPS
    else:
        # Use mock data if Firebase is not available
        filtered_trips = MOCK_TRIPS
        if origin:
            filtered_trips = [t for t in filtered_trips if t['origin'].lower() == origin.lower()]
        if destination:
            filtered_trips = [t for t in filtered_trips if t['destination'].lower() == destination.lower()]
        if date:
            filtered_trips = [t for t in filtered_trips if t['date'] == date]
        return filtered_trips

@app.post("/create_trip")
def create_trip(trip: TripCreate):
    """Create a new trip"""
    if FIREBASE_ENABLED:
        try:
            trip_data = {
                "driver": {
                    "id": trip.driver_id,
                    "name": trip.driver_name,
                    "rating": 4.5,
                    "reviewsCount": 0,
                    "avatarUrl": None
                },
                "origin": trip.origin,
                "destination": trip.destination,
                "date": trip.date,
                "time": trip.time,
                "price": trip.price,
                "seatsAvailable": trip.seats_available,
                "duration": trip.duration,
                "description": trip.description,
                "isAiSuggested": False,
                "created_at": datetime.now().isoformat()
            }
            
            doc_ref = db.collection('trips').add(trip_data)
            return {
                "success": True,
                "trip_id": doc_ref[1].id,
                "message": "Trip created successfully"
            }
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error creating trip: {str(e)}")
    else:
        return {
            "success": True,
            "trip_id": "mock_id",
            "message": "Firebase not enabled - mock response"
        }

@app.post("/book_trip")
def book_trip(booking: Booking):
    """Book a trip"""
    if FIREBASE_ENABLED:
        try:
            # Create booking record
            booking_data = {
                "trip_id": booking.trip_id,
                "passenger_id": booking.passenger_id,
                "passenger_name": booking.passenger_name,
                "seats": booking.seats,
                "created_at": datetime.now().isoformat(),
                "status": "confirmed"
            }
            
            doc_ref = db.collection('bookings').add(booking_data)
            
            # Update seats available in trip
            trip_ref = db.collection('trips').document(booking.trip_id)
            trip = trip_ref.get()
            
            if trip.exists:
                current_seats = trip.to_dict().get('seatsAvailable', 0)
                new_seats = current_seats - booking.seats
                
                if new_seats < 0:
                    raise HTTPException(status_code=400, detail="Not enough seats available")
                
                trip_ref.update({'seatsAvailable': new_seats})
                
                return {
                    "success": True,
                    "booking_id": doc_ref[1].id,
                    "message": f"Booking confirmed! {booking.seats} seat(s) booked."
                }
            else:
                raise HTTPException(status_code=404, detail="Trip not found")
                
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error creating booking: {str(e)}")
    else:
        return {
            "success": True,
            "booking_id": "mock_booking_id",
            "message": "Firebase not enabled - mock response"
        }

@app.get("/trips/{trip_id}")
def get_trip(trip_id: str):
    """Get a specific trip by ID"""
    if FIREBASE_ENABLED:
        try:
            doc = db.collection('trips').document(trip_id).get()
            if doc.exists:
                trip_data = doc.to_dict()
                trip_data['id'] = doc.id
                return trip_data
            else:
                raise HTTPException(status_code=404, detail="Trip not found")
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))
    else:
        trip = next((t for t in MOCK_TRIPS if t['id'] == trip_id), None)
        if trip:
            return trip
        raise HTTPException(status_code=404, detail="Trip not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
