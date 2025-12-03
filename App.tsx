import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchForm from './components/SearchForm';
import RideCard from './components/RideCard';
import PublishRideForm from './components/PublishRideForm';
import BookingModal from './components/BookingModal';
import LoginModal from './components/LoginModal';
import MyRides from './components/MyRides';
import UserProfile from './components/UserProfile';
import History from './components/History';
import { ViewState, Ride, SearchParams, User, Booking, HistoryItem } from './types';
import { SparklesIcon } from './components/Icons';
import { api } from './services/api';

// Mock Data (Fallback)
const MOCK_RIDES: Ride[] = [
  {
    id: '1',
    driver: { id: 'd1', name: 'Arjun', rating: 4.8, reviewsCount: 124, avatarUrl: 'https://picsum.photos/50/50?random=1' },
    origin: 'Delhi',
    destination: 'Agra',
    date: '2023-11-15',
    time: '07:00',
    price: 450,
    seatsAvailable: 3,
    duration: '3h 30m',
    description: "Going to visit Taj Mahal. Spacious boot for luggage."
  },
  {
    id: '2',
    driver: { id: 'd2', name: 'Priya', rating: 4.5, reviewsCount: 42, avatarUrl: 'https://picsum.photos/50/50?random=2' },
    origin: 'Mumbai',
    destination: 'Pune',
    date: '2023-11-15',
    time: '14:30',
    price: 350,
    seatsAvailable: 1,
    duration: '2h 45m',
    description: "Daily commuter, AC on, good music playlist."
  },
  {
    id: '3',
    driver: { id: 'd3', name: 'Rahul', rating: 5.0, reviewsCount: 12, avatarUrl: 'https://picsum.photos/50/50?random=3' },
    origin: 'Bangalore',
    destination: 'Mysore',
    date: '2023-11-20',
    time: '06:00',
    price: 300,
    seatsAvailable: 2,
    duration: '3h 15m',
    isAiSuggested: true,
    description: "Early morning drive to beat the traffic. Coffee stop included!"
  },
  {
    id: '4',
    driver: { id: 'd4', name: 'Suresh', rating: 3.9, reviewsCount: 8, avatarUrl: 'https://picsum.photos/50/50?random=4' },
    origin: 'Mumbai',
    destination: 'Pune',
    date: '2023-11-15',
    time: '20:00',
    price: 250,
    seatsAvailable: 3,
    duration: '3h 00m',
    description: "Night drive. Peaceful and fast."
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [rides, setRides] = useState<Ride[]>(MOCK_RIDES);
  const [searchResults, setSearchResults] = useState<Ride[]>([]);
  const [lastSearchParams, setLastSearchParams] = useState<SearchParams | null>(null);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  // Booking Modal State
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Add to history helper
  const addToHistory = async (type: HistoryItem['type'], description: string, details?: any) => {
    const timestamp = new Date().toISOString();
    const newItem: HistoryItem = {
      id: Date.now().toString() + Math.random().toString(),
      type,
      timestamp,
      description,
      details
    };
    
    // Update local state immediately
    setHistoryItems(prev => [newItem, ...prev]);
    
    // Save to Firebase if user is logged in
    if (currentUser) {
      try {
        await api.addHistory({
          user_id: currentUser.id,
          type,
          description,
          details,
          timestamp
        });
      } catch (error) {
        console.error('Failed to save history to database:', error);
      }
    }
  };

  // Load initial data from backend if available
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await api.searchTrips();
        if (data && data.length > 0) {
          setRides(data);
        }
      } catch (e) {
        // Fallback to MOCK_RIDES is automatic via initial state
      }
    };
    loadData();
  }, []);

  const getTimeOfDay = (timeStr: string) => {
    const hour = parseInt(timeStr.split(':')[0]);
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  };

  const handleSearch = async (params: SearchParams) => {
    setLastSearchParams(params);
    
    // Try to fetch from backend first
    let results: Ride[] = [];
    try {
      const apiResults = await api.searchTrips(params);
      if (apiResults.length > 0) {
        results = apiResults;
      } else {
        // Fallback to local filtering if API returns empty or fails (simplification for demo)
        throw new Error("Empty or failed, try local");
      }
    } catch (e) {
      // Local filtering logic (Fallback)
      results = rides.filter(ride => {
         // 1. Basic matching
         const matchOrigin = ride.origin.toLowerCase().includes(params.origin.toLowerCase());
         const matchDest = ride.destination.toLowerCase().includes(params.destination.toLowerCase());
         
         // 2. Advanced Filters
         let matchesFilters = true;
    
    setSearchResults(results);
    setView(ViewState.SEARCH_RESULTS);
    
    // Add to history
    addToHistory('search', `Searched for rides from ${params.origin} to ${params.destination}`, {
      origin: params.origin,
      destination: params.destination,
      date: params.date,
      resultsCount: results.length
    });

         if (params.minPrice !== undefined && ride.price < params.minPrice) matchesFilters = false;
         if (params.maxPrice !== undefined && ride.price > params.maxPrice) matchesFilters = false;
         
         if (params.timeOfDay && params.timeOfDay !== 'any') {
            if (getTimeOfDay(ride.time) !== params.timeOfDay) matchesFilters = false;
         }

         if (params.minRating !== undefined && ride.driver.rating < params.minRating) matchesFilters = false;

         return matchOrigin && matchDest && matchesFilters;
      });
    }

    setSearchResults(results);
    setView(ViewState.SEARCH_RESULTS);
  };

  const handlePublish = async (rideData: any) => {
    if (!currentUser) {
      setIsLoginModalOpen(true);
      return;
    }

    // Optimistic UI Update
    const newRide: Ride = {
      id: Math.random().toString(),
      driver: currentUser,
      ...rideData,
    };
    
    try {
      // Try backend
      await api.createTrip({
        driver_id: currentUser.id,
        driver_name: currentUser.name,
        ...rideData
      });
    } catch (e) {
      console.log("Backend offline, using local state");
    }

    setRides([newRide, ...rides]);
    setView(ViewState.HOME);
    
    // Add to history
    addToHistory('trip_created', `Created a trip from ${rideData.origin} to ${rideData.destination}`, {
      origin: rideData.origin,
      destination: rideData.destination,
      price: rideData.price,
      seats: rideData.seatsAvailable,
      date: rideData.date,
      time: rideData.time
    });
    
    alert("Ride published successfully!");
  };

  const handleBook = (ride: Ride) => {
    if (!currentUser) {
      setIsLoginModalOpen(true);
      return;
    }
    setSelectedRide(ride);
    setIsBookingModalOpen(true);
  };

  const confirmBooking = async (seats: number) => {
    if (selectedRide && currentUser) {
       const totalPrice = selectedRide.price * seats;
       
       try {
         // Try backend
         await api.bookTrip({
           trip_id: selectedRide.id,
           passenger_id: currentUser.id,
           seats: seats
         });
       } catch (e) {
         console.log("Backend offline, processing locally");
       }

       // Update seats in mock data to reflect booking
       const updateRides = (list: Ride[]) => list.map(r => {
         if (r.id === selectedRide.id) {
           return { ...r, seatsAvailable: Math.max(0, r.seatsAvailable - seats) };
         }
         return r;
       });

       setRides(updateRides(rides));
       setSearchResults(updateRides(searchResults));

       // Create Booking Record
       const newBooking: Booking = {
         id: Math.random().toString(),
         rideId: selectedRide.id,
         ride: selectedRide,
         seats: seats,
         totalPrice: totalPrice,
         bookingDate: new Date().toLocaleDateString()
       };
       setMyBookings([newBooking, ...myBookings]);
       
       // Add to history
       addToHistory('booking', `Booked ${seats} seat${seats > 1 ? 's' : ''} from ${selectedRide.origin} to ${selectedRide.destination}`, {
         origin: selectedRide.origin,
         destination: selectedRide.destination,
         seats: seats,
         totalPrice: totalPrice,
         driverName: selectedRide.driver.name,
         date: selectedRide.date,
         time: selectedRide.time
       });
       
       alert(`Booking Confirmed!\n\nTrip: ${selectedRide.origin} -> ${selectedRide.destination}\nDriver: ${selectedRide.driver.name}\nSeats: ${seats}\nTotal: ₹${totalPrice}\n\nHave a safe journey!`);
       
       setIsBookingModalOpen(false);
       setSelectedRide(null);
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    const booking = myBookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Use functional updates to ensure we have the latest state
    const updateRides = (list: Ride[]) => list.map(r => {
      if (r.id === booking.rideId) {
        return { ...r, seatsAvailable: r.seatsAvailable + booking.seats };
      }
      return r;
    });

    setRides(prevRides => updateRides(prevRides));
    setSearchResults(prevResults => updateRides(prevResults));
    setMyBookings(prevBookings => prevBookings.filter(b => b.id !== bookingId));
  };

  const handleLogin = async (userData: any) => {
    // Store user data from Firebase
    const user: User = {
      id: userData.id,
      name: userData.name,
      rating: userData.rating || 5.0,
      reviewsCount: userData.reviewsCount || 0,
      avatarUrl: `https://ui-avatars.com/api/?name=${userData.name}&background=0D8ABC&color=fff`
    };
    setCurrentUser(user);
    setIsLoginModalOpen(false);
    
    // Load user's history from database
    try {
      const userHistory = await api.getUserHistory(userData.id);
      setHistoryItems(userHistory);
    } catch (error) {
      console.error('Failed to load history:', error);
    }
    
    // Add login event to history
    addToHistory('login', `Logged in as ${userData.name}`, {
      email: userData.email,
      loginTime: new Date().toISOString()
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView(ViewState.HOME);
    setMyBookings([]);
    setHistoryItems([]); // Clear history on logout
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar 
        currentView={view} 
        setView={setView} 
        user={currentUser}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {view === ViewState.HOME && (
          <div className="flex flex-col items-center">
             <div className="w-full relative h-[400px] rounded-3xl overflow-hidden mb-[-120px] shadow-xl z-0">
                <img 
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
                  alt="Road trip" 
                  className="w-full h-full object-cover brightness-[0.75]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
                    Your pick of rides at low prices
                  </h1>
                  <p className="text-lg text-white/90 font-medium max-w-2xl drop-shadow-md">
                    No matter where you're going, find the perfect ride from our wide range of destinations and routes at low prices.
                  </p>
                </div>
             </div>
             
             <div className="w-full max-w-4xl z-10 relative">
                <SearchForm onSearch={handleSearch} />
             </div>

             <div className="mt-24 w-full">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                  <SparklesIcon className="w-6 h-6 text-purple-600 mr-2" />
                  Popular trips nearby
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-fr">
                   {rides.slice(0, 3).map(ride => (
                     <RideCard key={ride.id} ride={ride} onBook={handleBook} />
                   ))}
                </div>
             </div>
          </div>
        )}

        {view === ViewState.SEARCH_RESULTS && (
          <div className="max-w-3xl mx-auto">
             <div className="mb-6">
                <button 
                  onClick={() => setView(ViewState.HOME)} 
                  className="text-blue-600 font-medium hover:underline mb-4 inline-block"
                >
                  &larr; Back to search
                </button>
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800">
                      {lastSearchParams?.origin} &rarr; {lastSearchParams?.destination}
                    </h2>
                    <p className="text-gray-500">
                      {searchResults.length} rides available
                    </p>
                  </div>
                  {lastSearchParams?.timeOfDay || lastSearchParams?.minPrice || lastSearchParams?.minRating ? (
                    <div className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      Filters active
                    </div>
                  ) : null}
                </div>
             </div>

             <div className="space-y-4">
                {searchResults.length > 0 ? (
                  searchResults.map(ride => (
                    <RideCard key={ride.id} ride={ride} onBook={handleBook} />
                  ))
                ) : (
                  <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">No rides found matching your filters.</p>
                    <p className="text-gray-400 text-sm mt-2">Try adjusting your price range or time preference.</p>
                  </div>
                )}
             </div>
          </div>
        )}

        {view === ViewState.PUBLISH_RIDE && (
           <PublishRideForm onPublish={handlePublish} onCancel={() => setView(ViewState.HOME)} />
        )}

        {view === ViewState.MY_RIDES && (
          <MyRides 
            bookings={myBookings} 
            onCancelBooking={handleCancelBooking} 
            onGoHome={() => setView(ViewState.HOME)} 
          />
        )}

        {view === ViewState.HISTORY && (
          <History historyItems={historyItems} />
        )}

        {view === ViewState.PROFILE && currentUser && (
          <UserProfile 
            user={currentUser}
            bookings={myBookings}
            onCancelBooking={handleCancelBooking}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Booking Modal */}
      {isBookingModalOpen && selectedRide && (
        <BookingModal 
          ride={selectedRide}
          defaultSeats={lastSearchParams?.passengers || 1}
          onConfirm={confirmBooking} 
          onCancel={() => {
            setIsBookingModalOpen(false);
            setSelectedRide(null);
          }}
        />
      )}

      {/* Login Modal */}
      {isLoginModalOpen && (
        <LoginModal 
          onLogin={handleLogin} 
          onCancel={() => setIsLoginModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;