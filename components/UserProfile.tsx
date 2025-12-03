import React, { useState } from 'react';
import { User, Booking } from '../types';
import { CalendarIcon, StarIcon, UsersIcon } from './Icons';

interface UserProfileProps {
  user: User;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onLogout: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, bookings, onCancelBooking, onLogout }) => {
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  return (
    <div className="max-w-4xl mx-auto px-4 pb-10">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-20 -mt-20 opacity-50 pointer-events-none"></div>

        <div className="relative z-10 shrink-0">
          <img 
            src={user.avatarUrl} 
            alt={user.name} 
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
          />
          <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white" title="Online"></div>
        </div>

        <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">{user.name}</h1>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
             <span className="flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                <StarIcon className="w-4 h-4 text-yellow-500" filled />
                {user.rating} / 5.0
             </span>
             <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
               Verified ID
             </span>
             <span className="text-gray-500 text-sm">
               Member since 2023
             </span>
          </div>

          <div className="text-gray-500 max-w-lg">
             <p className="mb-4">
               Passionate traveler and reliable passenger. I love meeting new people and sharing travel stories.
             </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full md:w-auto z-10">
           <button className="bg-white border border-gray-300 text-slate-700 hover:bg-gray-50 font-medium py-2.5 px-6 rounded-xl transition-colors shadow-sm">
             Edit Profile
           </button>
           <button 
             onClick={onLogout}
             className="bg-red-50 text-red-600 hover:bg-red-100 font-medium py-2.5 px-6 rounded-xl transition-colors"
           >
             Log Out
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         {/* Sidebar Stats */}
         <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Stats</h3>
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                     <span className="text-gray-500">Rides taken</span>
                     <span className="font-semibold text-slate-900">{bookings.length + 12}</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-gray-500">Distance traveled</span>
                     <span className="font-semibold text-slate-900">1,240 km</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-gray-500">Co2 Saved</span>
                     <span className="font-semibold text-green-600">85 kg</span>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
               <h3 className="text-lg font-bold text-slate-800 mb-4">Verifications</h3>
               <div className="space-y-3">
                  <div className="flex items-center gap-3 text-green-700">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Email Address</span>
                  </div>
                  <div className="flex items-center gap-3 text-green-700">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-medium">Phone Number</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Bookings List */}
         <div className="md:col-span-2">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Active Bookings</h2>
            
            {bookings.length === 0 ? (
               <div className="bg-white rounded-2xl p-10 border border-gray-100 text-center">
                  <p className="text-gray-400 font-medium">No active rides booked.</p>
               </div>
            ) : (
               <div className="space-y-4">
                  {bookings.map(booking => (
                     <div key={booking.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                           <div>
                              <div className="text-sm text-gray-500 font-medium mb-1">
                                 {booking.ride.date} • {booking.ride.time}
                              </div>
                              <div className="flex items-center gap-2">
                                 <span className="font-bold text-slate-900 text-lg">{booking.ride.origin}</span>
                                 <span className="text-gray-300">→</span>
                                 <span className="font-bold text-slate-900 text-lg">{booking.ride.destination}</span>
                              </div>
                           </div>
                           <div className="text-right">
                              <span className="block text-xl font-bold text-blue-600">₹{booking.totalPrice}</span>
                              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                 {booking.seats} seat{booking.seats > 1 ? 's' : ''}
                              </span>
                           </div>
                        </div>
                        
                        <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                           <div className="flex items-center gap-2">
                              <img src={booking.ride.driver.avatarUrl} className="w-6 h-6 rounded-full" alt="Driver" />
                              <span className="text-sm font-medium text-slate-700">{booking.ride.driver.name}</span>
                           </div>

                           {confirmingId === booking.id ? (
                             <div className="flex items-center gap-2">
                               <button 
                                 onClick={() => setConfirmingId(null)}
                                 className="text-xs text-gray-500 hover:text-gray-700 px-2"
                               >
                                 Keep
                               </button>
                               <button 
                                 onClick={() => {
                                   onCancelBooking(booking.id);
                                   setConfirmingId(null);
                                 }}
                                 className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 font-medium"
                               >
                                 Confirm Cancel
                               </button>
                             </div>
                           ) : (
                             <button 
                               onClick={() => setConfirmingId(booking.id)}
                               className="text-xs text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg font-medium transition-colors"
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
      </div>
    </div>
  );
};

export default UserProfile;