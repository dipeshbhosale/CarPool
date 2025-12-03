export interface User {
  id: string;
  name: string;
  rating: number;
  reviewsCount: number;
  avatarUrl: string;
}

export interface Ride {
  id: string;
  driver: User;
  origin: string;
  destination: string;
  date: string;
  time: string;
  price: number;
  seatsAvailable: number;
  duration: string;
  description?: string;
  isAiSuggested?: boolean;
}

export interface Booking {
  id: string;
  rideId: string;
  ride: Ride;
  seats: number;
  totalPrice: number;
  bookingDate: string;
}

export interface TripInsight {
  estimatedPrice: number;
  duration: string;
  funFact: string;
  weatherForecast: string;
}

export enum ViewState {
  HOME = 'HOME',
  SEARCH_RESULTS = 'SEARCH_RESULTS',
  PUBLISH_RIDE = 'PUBLISH_RIDE',
  MY_RIDES = 'MY_RIDES',
  PROFILE = 'PROFILE',
  HISTORY = 'HISTORY'
}

export interface HistoryItem {
  id: string;
  type: 'booking' | 'trip_created' | 'search' | 'login';
  timestamp: string;
  description: string;
  details: any;
}

export interface SearchParams {
  origin: string;
  destination: string;
  date: string;
  passengers: number;
  minPrice?: number;
  maxPrice?: number;
  timeOfDay?: string; // 'any', 'morning', 'afternoon', 'evening', 'night'
  minRating?: number;
}