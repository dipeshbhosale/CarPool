import React from 'react';
import { HistoryItem } from '../types';

interface HistoryProps {
  historyItems: HistoryItem[];
}

const History: React.FC<HistoryProps> = ({ historyItems }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return (
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
      case 'trip_created':
        return (
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
        );
      case 'search':
        return (
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        );
      case 'login':
        return (
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
    }
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Activity History</h1>
        <p className="text-gray-500 mt-2">Track all your carpooling activities</p>
      </div>

      {historyItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-2">No Activity Yet</h3>
          <p className="text-gray-500">Your activity history will appear here once you start using the app.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyItems.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {getIcon(item.type)}
                
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-1">{item.description}</h3>
                      <p className="text-sm text-gray-500">{formatDate(item.timestamp)}</p>
                    </div>
                    
                    {item.details && (
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {item.type.replace('_', ' ')}
                      </span>
                    )}
                  </div>
                  
                  {item.details && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm">
                      {item.type === 'booking' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-gray-500">Route:</span>
                            <span className="ml-2 font-medium text-slate-800">
                              {item.details.origin} → {item.details.destination}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Seats:</span>
                            <span className="ml-2 font-medium text-slate-800">{item.details.seats}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Amount:</span>
                            <span className="ml-2 font-medium text-green-600">₹{item.details.totalPrice}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Driver:</span>
                            <span className="ml-2 font-medium text-slate-800">{item.details.driverName}</span>
                          </div>
                        </div>
                      )}
                      
                      {item.type === 'trip_created' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-gray-500">Route:</span>
                            <span className="ml-2 font-medium text-slate-800">
                              {item.details.origin} → {item.details.destination}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Price:</span>
                            <span className="ml-2 font-medium text-slate-800">₹{item.details.price}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Seats:</span>
                            <span className="ml-2 font-medium text-slate-800">{item.details.seats}</span>
                          </div>
                          <div>
                            <span className="text-gray-500">Date:</span>
                            <span className="ml-2 font-medium text-slate-800">{item.details.date}</span>
                          </div>
                        </div>
                      )}
                      
                      {item.type === 'search' && (
                        <div>
                          <span className="text-gray-500">Searched for:</span>
                          <span className="ml-2 font-medium text-slate-800">
                            {item.details.origin} → {item.details.destination}
                          </span>
                          {item.details.resultsCount !== undefined && (
                            <span className="ml-2 text-gray-500">
                              ({item.details.resultsCount} result{item.details.resultsCount !== 1 ? 's' : ''} found)
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
