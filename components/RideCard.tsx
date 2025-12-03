import React from 'react';
import { Ride } from '../types';
import { StarIcon, SparklesIcon, UserCircleIcon } from './Icons';

interface RideCardProps {
  ride: Ride;
  onBook: (ride: Ride) => void;
}

const RideCard: React.FC<RideCardProps> = ({ ride, onBook }) => {
  return (
    <div 
      className="group relative bg-white rounded-2xl p-5 mb-4 border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-blue-100 hover:-translate-y-1 overflow-hidden"
    >
      {/* Background decoration for AI suggested rides */}
      {ride.isAiSuggested && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-100/50 to-transparent -mr-8 -mt-8 rounded-bl-full pointer-events-none" />
      )}

      <div className="flex justify-between items-stretch mb-6 relative z-10">
        <div className="flex flex-1 gap-3 sm:gap-4">
          {/* Time & Duration Column */}
          <div className="flex flex-col items-end w-14 sm:w-16 shrink-0 pt-0.5">
            <span className="text-lg font-bold text-slate-900 leading-none">{ride.time}</span>
            <span className="text-xs text-gray-400 font-medium mt-1.5 text-right">{ride.duration}</span>
          </div>

          {/* Timeline Visual */}
          <div className="flex flex-col items-center pt-1.5 w-4">
            <div className="w-3 h-3 rounded-full border-[2.5px] border-slate-800 bg-white z-10 box-border"></div>
            <div className="w-1 flex-grow bg-slate-200 my-1 rounded-full"></div>
            <div className="w-3 h-3 rounded-full bg-slate-800 z-10"></div>
          </div>

          {/* Locations Column */}
          <div className="flex flex-col justify-between flex-1 py-0.5 min-h-[80px]">
             <h3 className="text-lg font-semibold text-slate-800 leading-none truncate pr-2">{ride.origin}</h3>
             
             {ride.description && (
                <p className="text-xs text-gray-500 line-clamp-1 my-3 italic pl-2 border-l-2 border-gray-100">
                  {ride.description}
                </p>
             )}

             <h3 className="text-lg font-semibold text-slate-800 leading-none truncate pr-2">{ride.destination}</h3>
          </div>
        </div>

        {/* Price Column */}
        <div className="flex flex-col items-end shrink-0 pl-2">
           <div className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">₹{ride.price}</div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50 relative z-10">
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden border border-gray-200">
               {ride.driver.avatarUrl ? (
                  <img src={ride.driver.avatarUrl} alt={ride.driver.name} className="w-full h-full object-cover" />
               ) : (
                  <UserCircleIcon className="w-full h-full text-gray-400 p-1" />
               )}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
               <span className="text-sm font-medium text-slate-700">{ride.driver.name}</span>
               <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded">
                  <StarIcon className="w-3 h-3 text-yellow-400 mr-1" filled />
                  <span className="font-bold text-slate-700">{ride.driver.rating}</span>
               </div>
            </div>
         </div>

         <div className="flex items-center gap-3">
            {ride.isAiSuggested && (
               <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 text-purple-700 text-xs font-bold shadow-sm">
                  <SparklesIcon className="w-3 h-3" />
                  <span className="hidden sm:inline">AI Pick</span>
               </div>
            )}
            
            <div className={`hidden sm:block px-2.5 py-1 rounded-full text-xs font-medium border ${ride.seatsAvailable < 2 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
               {ride.seatsAvailable} seat{ride.seatsAvailable !== 1 && 's'}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onBook(ride);
              }}
              className="bg-slate-900 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Book Now
            </button>
         </div>
      </div>
    </div>
  );
};

export default RideCard;