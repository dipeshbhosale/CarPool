import React, { useState } from 'react';
import { Booking } from '../types';
import { CalendarIcon, UsersIcon } from './Icons';

interface MyRidesProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onGoHome: () => void;
}

const MyRides: React.FC<MyRidesProps> = ({ bookings, onCancelBooking, onGoHome }) => {
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-800">My Bookings</h1>
        <button 
          onClick={onGoHome}
          className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          Book a new ride
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300 shadow-sm">
          <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <CalendarIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-1">No upcoming rides</h3>
          <p className="text-gray-500 mb-6">You haven't booked any rides yet.</p>
          <button
            onClick={onGoHome}
            className="px-6 py-2 bg-slate-900 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
          >
            Find a Ride
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                {/* Ride Info */}
                <div className="flex-1 space-y-4">
                   {/* Header with Date & Status */}
                   <div className="flex items-center justify-between md:justify-start md:gap-4">
                      <div className="flex items-center text-sm font-semibold text-slate-700 bg-gray-50 px-3 py-1 rounded-full">
                        <CalendarIcon className="w-4 h-4 mr-2 text-gray-500" />
                        {booking.ride.date} • {booking.ride.time}
                      </div>
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-100">CONFIRMED</span>
                   </div>

                   {/* Route */}
                   <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center">
                         <div className="w-2.5 h-2.5 rounded-full border-2 border-slate-800 bg-white"></div>
                         <div className="w-0.5 h-8 bg-gray-200 my-0.5"></div>
                         <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                      </div>
                      <div className="flex-1">
                         <div className="text-lg font-bold text-slate-900 leading-tight mb-3">{booking.ride.origin}</div>
                         <div className="text-lg font-bold text-slate-900 leading-tight">{booking.ride.destination}</div>
                      </div>
                   </div>
                </div>

                {/* Driver & Price Info */}
                <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 md:min-w-[200px]">
                   <div className="flex items-center gap-3">
                      <div className="text-right hidden md:block">
                        <div className="text-sm font-medium text-slate-900">{booking.ride.driver.name}</div>
                        <div className="text-xs text-gray-500">Driver</div>
                      </div>
                      <img 
                        src={booking.ride.driver.avatarUrl} 
                        alt={booking.ride.driver.name} 
                        className="w-10 h-10 rounded-full border border-gray-200"
                      />
                      <div className="text-left md:hidden">
                        <div className="text-sm font-medium text-slate-900">{booking.ride.driver.name}</div>
                        <div className="text-xs text-gray-500">Driver</div>
                      </div>
                   </div>

                   <div className="text-right">
                      <div className="flex items-center justify-end gap-1 text-xs text-gray-500 mb-1">
                        <UsersIcon className="w-3 h-3" />
                        {booking.seats} seat{booking.seats > 1 ? 's' : ''}
                      </div>
                      <div className="text-xl font-bold text-blue-600">₹{booking.totalPrice}</div>
                   </div>
                </div>
              </div>

              {/* Actions with Inline Confirmation */}
              <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
                {confirmingId === booking.id ? (
                  <div className="flex items-center gap-2 animate-in fade-in duration-200">
                    <span className="text-sm text-gray-600 font-medium mr-2">Are you sure?</span>
                    <button
                      type="button"
                      onClick={() => setConfirmingId(null)}
                      className="text-sm font-medium text-slate-600 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
                    >
                      Keep Ride
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onCancelBooking(booking.id);
                        setConfirmingId(null);
                      }}
                      className="text-sm font-medium bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm"
                    >
                      Yes, Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingId(booking.id)}
                    className="text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRides;