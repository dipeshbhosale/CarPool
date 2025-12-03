import React, { useState, useRef, useEffect } from 'react';
import { ViewState, User } from '../types';
import { PlusCircleIcon, SearchIcon, UserCircleIcon, CalendarIcon } from './Icons';

interface NavbarProps {
  setView: (view: ViewState) => void;
  currentView: ViewState;
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView, user, onLoginClick, onLogoutClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMyRidesClick = () => {
    if (user) {
      setView(ViewState.MY_RIDES);
    } else {
      onLoginClick();
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => setView(ViewState.HOME)}>
            <div className="text-3xl font-bold text-blue-600 tracking-tighter">Car<span className="text-slate-800">pool</span></div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={() => setView(ViewState.HOME)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === ViewState.HOME || currentView === ViewState.SEARCH_RESULTS ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <SearchIcon className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline">Find a Ride</span>
            </button>
            
            <button
              onClick={handleMyRidesClick}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === ViewState.MY_RIDES ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <CalendarIcon className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline">My Rides</span>
            </button>

            <button
              onClick={() => setView(ViewState.HISTORY)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === ViewState.HISTORY ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="hidden sm:inline">History</span>
            </button>

            <button
              onClick={() => setView(ViewState.PUBLISH_RIDE)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === ViewState.PUBLISH_RIDE ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600'}`}
            >
              <PlusCircleIcon className="w-5 h-5 mr-1" />
              <span className="hidden sm:inline">Publish a Ride</span>
            </button>
            
            {/* User Profile Dropdown */}
            <div className="ml-2 sm:ml-4 flex items-center relative" ref={menuRef}>
               <button 
                 onClick={() => setIsMenuOpen(!isMenuOpen)}
                 className="text-gray-500 hover:text-gray-700 focus:outline-none transition-transform active:scale-95"
               >
                  {user ? (
                    <img 
                      src={user.avatarUrl} 
                      alt={user.name} 
                      className="w-9 h-9 rounded-full border border-gray-200 object-cover shadow-sm" 
                    />
                  ) : (
                    <UserCircleIcon className="w-9 h-9" />
                  )}
               </button>

               {isMenuOpen && (
                 <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    {user ? (
                      <>
                        <div className="px-4 py-3 border-b border-gray-50 mb-1">
                          <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                          <div className="flex items-center text-xs text-gray-500 mt-0.5">
                             <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-[10px] font-bold mr-2">VERIFIED</span>
                             <span>4.9 ★</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => { setView(ViewState.MY_RIDES); setIsMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 transition-colors font-medium"
                        >
                          My Rides
                        </button>
                        <button 
                          onClick={() => { setView(ViewState.HISTORY); setIsMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 transition-colors font-medium"
                        >
                          History
                        </button>
                        <button 
                          onClick={() => { setView(ViewState.PROFILE); setIsMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-gray-50 transition-colors font-medium"
                        >
                          Profile Settings
                        </button>
                        <div className="border-t border-gray-50 my-1"></div>
                        <button 
                          onClick={() => { onLogoutClick(); setIsMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
                        >
                          Log Out
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="px-4 py-2 pb-3">
                           <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Account</p>
                           <button 
                            onClick={() => { onLoginClick(); setIsMenuOpen(false); }}
                            className="w-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-bold py-2 rounded-lg transition-colors shadow-sm"
                          >
                            Log In
                          </button>
                        </div>
                        <div className="border-t border-gray-50 pt-2">
                           <button 
                              className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-gray-50 transition-colors font-medium"
                           >
                              Sign Up
                           </button>
                           <button 
                              className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-gray-50 transition-colors font-medium"
                           >
                              Help Center
                           </button>
                        </div>
                      </>
                    )}
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;