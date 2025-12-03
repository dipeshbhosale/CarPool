import React, { useState } from 'react';
import { MapPinIcon, CalendarIcon, UsersIcon, SearchIcon, SparklesIcon } from './Icons';
import { SearchParams } from '../types';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  initialParams?: SearchParams;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, initialParams }) => {
  const [origin, setOrigin] = useState(initialParams?.origin || '');
  const [destination, setDestination] = useState(initialParams?.destination || '');
  const [date, setDate] = useState(initialParams?.date || '');
  const [passengers, setPassengers] = useState(initialParams?.passengers || 1);
  
  // Advanced filters state
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [timeOfDay, setTimeOfDay] = useState('any');
  const [minRating, setMinRating] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ 
      origin, 
      destination, 
      date, 
      passengers,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      timeOfDay: timeOfDay !== 'any' ? timeOfDay : undefined,
      minRating: minRating ? Number(minRating) : undefined
    });
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl shadow-lg flex flex-col md:flex-row gap-2 divide-y md:divide-y-0 md:divide-x divide-gray-100 border border-gray-200 relative z-20">
        <div className="flex-1 flex items-center px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors group relative">
          <MapPinIcon className="w-6 h-6 text-gray-400 group-focus-within:text-blue-600" />
          <div className="ml-3 w-full">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Leaving from</label>
            <input
              type="text"
              required
              placeholder="Mumbai, Dadar..."
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full bg-transparent outline-none text-slate-900 placeholder-gray-400 font-medium"
            />
          </div>
        </div>

        <div className="flex-1 flex items-center px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors group relative">
          <MapPinIcon className="w-6 h-6 text-gray-400 group-focus-within:text-blue-600" />
          <div className="ml-3 w-full">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Going to</label>
            <input
              type="text"
              required
              placeholder="Pune, Shivaji Nagar..."
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-transparent outline-none text-slate-900 placeholder-gray-400 font-medium"
            />
          </div>
        </div>

        <div className="flex-0 md:w-40 flex items-center px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors group relative">
          <CalendarIcon className="w-6 h-6 text-gray-400 group-focus-within:text-blue-600" />
          <div className="ml-3 w-full">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent outline-none text-slate-900 font-medium"
            />
          </div>
        </div>

        <div className="flex-0 md:w-28 flex items-center px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors group relative">
          <UsersIcon className="w-6 h-6 text-gray-400 group-focus-within:text-blue-600" />
          <div className="ml-3 w-full">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Seats</label>
            <input
              type="number"
              min="1"
              max="8"
              value={passengers}
              onChange={(e) => setPassengers(parseInt(e.target.value))}
              className="w-full bg-transparent outline-none text-slate-900 font-medium"
            />
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md"
        >
          Search
        </button>
      </form>

      <div className="mt-2 flex justify-end">
        <button 
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-1 bg-white/80 px-3 py-1 rounded-full backdrop-blur-sm shadow-sm"
        >
          <SparklesIcon className="w-4 h-4" />
          {showFilters ? 'Hide Filters' : 'Advanced Filters'}
        </button>
      </div>

      {showFilters && (
        <div className="mt-2 bg-white p-4 rounded-xl shadow-lg border border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2">
          <div>
             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Price Range (₹)</label>
             <div className="flex gap-2 items-center">
               <input 
                 type="number" 
                 placeholder="Min" 
                 value={minPrice}
                 onChange={(e) => setMinPrice(e.target.value)}
                 className="w-full p-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
               />
               <span className="text-gray-400">-</span>
               <input 
                 type="number" 
                 placeholder="Max" 
                 value={maxPrice}
                 onChange={(e) => setMaxPrice(e.target.value)}
                 className="w-full p-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
               />
             </div>
          </div>

          <div>
             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Time of Day</label>
             <select 
               value={timeOfDay} 
               onChange={(e) => setTimeOfDay(e.target.value)}
               className="w-full p-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
             >
               <option value="any">Anytime</option>
               <option value="morning">Morning (6am - 12pm)</option>
               <option value="afternoon">Afternoon (12pm - 5pm)</option>
               <option value="evening">Evening (5pm - 9pm)</option>
               <option value="night">Night (9pm - 6am)</option>
             </select>
          </div>

          <div>
             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Driver Rating</label>
             <select 
               value={minRating} 
               onChange={(e) => setMinRating(e.target.value)}
               className="w-full p-2 bg-gray-50 rounded-lg border border-gray-200 text-sm focus:border-blue-500 outline-none"
             >
               <option value="">Any Rating</option>
               <option value="4.5">4.5+ ★ Only</option>
               <option value="4">4.0+ ★</option>
               <option value="3">3.0+ ★</option>
             </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchForm;