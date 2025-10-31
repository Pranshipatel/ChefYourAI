import React from 'react';
import { Link } from 'react-router-dom';
// Icons from Lucide-react
import { Search, Menu, X, CookingPot, Bolt } from 'lucide-react'; 

// NOTE: Ensure your component is structured to receive these props from its parent.

const Navbar = ({ 
  searchQuery, 
  setSearchQuery, 
  setIsModalOpen, 
  menuOpen, 
  setMenuOpen 
}) => {
  return (
    // Dark background with a subtle, glowing border and smooth transition
    <nav className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-lg p-4 text-white flex justify-between items-center shadow-2xl border-b-2 border-transparent hover:border-lime-500/20 transition-all duration-500">
      
      {/* 1. Logo/Brand Name - Dynamic scale and color on hover */}
      <Link 
        to="/home" 
        className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05] active:scale-100"
      >
        <CookingPot size={26} className="text-lime-500 transition-colors duration-300" />
        <h1 className="text-2xl font-extrabold tracking-wider uppercase">
          Recipe<span className="text-lime-500">Hub</span>
        </h1>
      </Link>

      {/* 2. Search Bar - Floating, transparent effect with animated focus */}
      <div className="relative w-full max-w-sm mx-4 hidden md:block">
        <div className="flex items-center bg-white/5 px-4 py-2 rounded-full shadow-lg transition-all duration-300 border border-white/10 focus-within:border-lime-500 focus-within:ring-4 focus-within:ring-lime-500/30">
          <Search size={18} className="text-gray-400 transition-colors duration-300 group-focus-within:text-lime-500" />
          <input
            type="text"
            placeholder="Find your next meal..."
            className="ml-3 w-full bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 3. Desktop Menu */}
      <div className="hidden sm:flex space-x-6 items-center">
        
        {/* Navigation Links with animated underline (better than simple hover) */}
        <Link 
          to="/profile/" 
          className="text-gray-300 font-medium hover:text-lime-500 transition-all duration-300 relative group p-1"
        >
          Profile
          <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-lime-500 transition-all duration-300 group-hover:w-full"></span>
        </Link>
        <Link 
          to="/" 
          className="text-gray-300 font-medium hover:text-lime-500 transition-all duration-300 relative group p-1"
        >
          Logout
          <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-lime-500 transition-all duration-300 group-hover:w-full"></span>
        </Link>
        
        {/* Action Button - Neon glow effect and click animation */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-lime-500 text-gray-900 font-bold px-5 py-2 rounded-lg shadow-2xl shadow-lime-500/50 
                     transition-all duration-300 transform hover:scale-105 active:scale-95 
                     hover:shadow-lime-400/70 animate-pulse-slow"
        >
          <Bolt size={18} className="text-gray-900" />
          <span>Ask Gemini</span>
        </button>
      </div>

      {/* 4. Mobile Menu Button - Distinct color on hover and click animation */}
      <button
        aria-label={menuOpen ? "Close Menu" : "Open Menu"}
        className="sm:hidden text-white p-2 rounded-lg hover:bg-lime-500/20 active:scale-95 transition-all duration-200"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu Dropdown - Uses a slide-in animation */}
      {menuOpen && (
        <div 
          className="sm:hidden absolute top-full left-0 w-full bg-gray-950/95 backdrop-blur-md shadow-2xl 
                     flex flex-col items-center py-6 space-y-5 transition-transform duration-300 
                     animate-in slide-in-from-top-4" // Requires Tailwind CSS 'tailwindcss-animate' plugin or custom CSS
        >
            <div className="w-11/12 px-4">
              <input
                type="text"
                placeholder="Find your next meal..."
                className="w-full bg-white/10 text-white placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 transition-colors"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Link to="/profile/" className="text-white text-lg font-medium hover:text-lime-500 transition-colors duration-200">Profile</Link>
            <Link to="/" className="text-white text-lg font-medium hover:text-lime-500 transition-colors duration-200">Logout</Link>
            
            <button
                onClick={() => { setIsModalOpen(true); setMenuOpen(false); }}
                className="flex items-center space-x-2 bg-lime-500 text-gray-900 font-bold px-8 py-3 rounded-full shadow-xl shadow-lime-500/50 transition-all duration-300 transform hover:scale-105 mt-4"
            >
                <Bolt size={18} className="text-gray-900" />
                <span>Ask Gemini</span>
            </button>
        </div>
      )}

    </nav>
  );
};

export default Navbar;