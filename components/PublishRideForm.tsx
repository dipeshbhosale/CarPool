import React, { useState } from 'react';
import { getTripInsights, generateRideDescription } from '../services/geminiService';
import { SparklesIcon } from './Icons';
import { TripInsight } from '../types';

interface PublishRideFormProps {
  onPublish: (rideData: any) => void;
  onCancel: () => void;
}

const PublishRideForm: React.FC<PublishRideFormProps> = ({ onPublish, onCancel }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [price, setPrice] = useState<number | ''>('');
  const [seats, setSeats] = useState<number>(3);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<TripInsight | null>(null);

  const handleAiAssist = async () => {
    if (!origin || !destination) return;
    setLoading(true);
    
    // Parallel requests for better UX
    const [fetchedInsight, fetchedDescription] = await Promise.all([
      getTripInsights(origin, destination),
      generateRideDescription(origin, destination)
    ]);

    if (fetchedInsight) {
      setInsight(fetchedInsight);
      if (price === '') setPrice(fetchedInsight.estimatedPrice);
    }
    if (fetchedDescription && !description) {
      setDescription(fetchedDescription);
    }
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPublish({ 
      origin, 
      destination, 
      date, 
      time, 
      price, 
      seatsAvailable: seats,
      description,
      duration: insight?.duration || '3h 00m' // Default duration if AI didn't run
    });
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Publish a Ride</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Leaving from</label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g. London"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Going to</label>
            <input
              type="text"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Manchester"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input
              type="time"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        {/* AI Assistant Button */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-blue-800 font-semibold flex items-center">
              <SparklesIcon className="w-5 h-5 mr-2" />
              AI Ride Assistant
            </h3>
            <button
              type="button"
              onClick={handleAiAssist}
              disabled={loading || !origin || !destination}
              className={`text-sm px-3 py-1.5 rounded-lg bg-blue-600 text-white font-medium shadow-sm hover:bg-blue-700 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Analyzing...' : 'Auto-Fill & Estimate'}
            </button>
          </div>
          <p className="text-sm text-blue-600 mb-3">
            Let Gemini estimate a fair price, check the weather, and write your description.
          </p>
          
          {insight && (
            <div className="text-sm text-slate-700 space-y-2 mt-3 bg-white p-3 rounded-lg border border-blue-100">
               <p><span className="font-semibold">Suggested Price:</span> ₹{insight.estimatedPrice}</p>
               <p><span className="font-semibold">Duration:</span> {insight.duration}</p>
               <p><span className="font-semibold">Forecast:</span> {insight.weatherForecast}</p>
               <p><span className="font-semibold">Fun Fact:</span> {insight.funFact}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price per seat (₹)</label>
            <input
              type="number"
              required
              min="1"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              placeholder="e.g. 250"
            />
          </div>
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seats Available</label>
            <select 
              value={seats}
              onChange={(e) => setSeats(Number(e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
            </select>
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Ride Description</label>
           <textarea
             className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
             rows={3}
             value={description}
             onChange={(e) => setDescription(e.target.value)}
             placeholder="Tell passengers about your ride..."
           ></textarea>
        </div>

        <div className="flex justify-end space-x-4 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 rounded-lg text-gray-600 hover:bg-gray-100 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-bold shadow-md hover:bg-blue-700 transition-colors"
          >
            Publish Ride
          </button>
        </div>
      </form>
    </div>
  );
};

export default PublishRideForm;