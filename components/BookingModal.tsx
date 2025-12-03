import React, { useState } from 'react';
import { Ride } from '../types';
import { CalendarIcon, UserCircleIcon, UsersIcon } from './Icons';

interface BookingModalProps {
  ride: Ride;
  defaultSeats: number;
  onConfirm: (seats: number) => void;
  onCancel: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ ride, defaultSeats, onConfirm, onCancel }) => {
  // Initialize seats state, capped at available seats, minimum 1
  const [seats, setSeats] = useState(Math.min(Math.max(1, defaultSeats), ride.seatsAvailable));

  if (!ride) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 animate-in zoom-in-95 duration-200">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-1">Confirm Booking</h2>
          <p className="text-gray-500 text-sm mb-6">Review trip details & select seats.</p>

          {/* Trip Route Visual */}
          <div className="flex gap-4 mb-6 relative px-2">
             <div className="flex flex-col items-center mt-1.5">
                <div className="w-3 h-3 rounded-full border-[3px] border-slate-800 bg-white z-10 box-border"></div>
                <div className="w-0.5 flex-grow bg-slate-200 my-1 rounded-full"></div>
                <div className="w-3 h-3 rounded-full bg-slate-800 z-10 shadow-sm"></div>
             </div>
             <div className="flex-1 space-y-5">
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">Leaving from</p>
                   <p className="text-lg font-bold text-slate-900 leading-tight">{ride.origin}</p>
                   <p className="text-sm text-gray-500 font-medium">{ride.time}</p>
                </div>
                <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">Going to</p>
                   <p className="text-lg font-bold text-slate-900 leading-tight">{ride.destination}</p>
                   <p className="text-sm text-gray-500 font-medium">{ride.duration} ride</p>
                </div>
             </div>
          </div>

          {/* Details Card */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-3 mb-6 border border-gray-100">
             <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2 font-medium">
                   <CalendarIcon className="w-4 h-4 text-gray-400" /> Date
                </span>
                <span className="font-semibold text-slate-900">{ride.date}</span>
             </div>
             <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2 font-medium">
                   <UserCircleIcon className="w-4 h-4 text-gray-400" /> Driver
                </span>
                <span className="font-semibold text-slate-900">{ride.driver.name}</span>
             </div>
             
             {/* Seat Selector */}
             <div className="flex items-center justify-between text-sm pt-2">
                 <span className="text-gray-600 flex items-center gap-2 font-medium">
                    <UsersIcon className="w-4 h-4 text-gray-400" /> Seats
                 </span>
                 <div className="flex items-center bg-white rounded-lg border border-gray-200 shadow-sm">
                    <button 
                      onClick={() => setSeats(Math.max(1, seats - 1))}
                      disabled={seats <= 1}
                      className="px-2.5 py-1 text-slate-600 hover:bg-gray-50 disabled:opacity-30 font-bold transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-slate-900">{seats}</span>
                    <button 
                      onClick={() => setSeats(Math.min(ride.seatsAvailable, seats + 1))}
                      disabled={seats >= ride.seatsAvailable}
                      className="px-2.5 py-1 text-slate-600 hover:bg-gray-50 disabled:opacity-30 font-bold transition-colors"
                    >
                      +
                    </button>
                 </div>
             </div>

             <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                <span className="font-bold text-slate-800">Total Price</span>
                <span className="font-bold text-2xl text-blue-600">₹{ride.price * seats}</span>
             </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={onCancel}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-slate-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={() => onConfirm(seats)}
              className="flex-1 py-3 px-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-blue-600 shadow-lg shadow-blue-900/10 hover:shadow-blue-600/20 transition-all"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;