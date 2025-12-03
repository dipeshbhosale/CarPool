import { Ride, SearchParams, Booking } from '../types';

const API_URL = 'http://localhost:8000';

export const api = {
  // Fetch all trips or search with params
  searchTrips: async (params?: SearchParams): Promise<Ride[]> => {
    try {
      const query = new URLSearchParams();
      if (params?.origin) query.append('origin', params.origin);
      if (params?.destination) query.append('destination', params.destination);
      if (params?.date) query.append('date', params.date);
      
      const response = await fetch(`${API_URL}/search_trips?${query.toString()}`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.warn("Backend API not reachable, using mock data.", error);
      return []; // Return empty to trigger fallback in UI
    }
  },

  // Create a new trip
  createTrip: async (tripData: any): Promise<any> => {
    const response = await fetch(`${API_URL}/create_trip`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tripData),
    });
    return response.json();
  },

  // Book a trip
  bookTrip: async (bookingData: { trip_id: string; passenger_id: string; seats: number }) => {
    const response = await fetch(`${API_URL}/book_trip`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    return response.json();
  },

  // Register user
  register: async (email: string, password: string, name?: string) => {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Registration failed');
    }
    return response.json();
  },

  // Login user
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }
    return response.json();
  },

  // Add history item
  addHistory: async (historyData: { user_id: string; type: string; description: string; details: any; timestamp?: string }) => {
    try {
      const response = await fetch(`${API_URL}/add_history`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(historyData),
      });
      return response.json();
    } catch (error) {
      console.error('Failed to add history:', error);
      return { success: false };
    }
  },

  // Get user history
  getUserHistory: async (userId: string) => {
    try {
      const response = await fetch(`${API_URL}/history/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch history');
      return response.json();
    } catch (error) {
      console.error('Failed to fetch history:', error);
      return [];
    }
  }
};
