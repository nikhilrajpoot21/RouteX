import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

export default function HomePage() {

  const navigate = useNavigate();
  const [settingBar,setSettingBar] = useState(false);

  const handleLogout = ()=>{
    navigate('/home');
  }

  return (

<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col">
  {/* Navbar */}
  <header className="flex items-center justify-between px-8 py-4 border-b border-gray-700">
    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
      RouteX 🚗
    </h1>
    <nav className="flex items-center space-x-6">
      <Link to="/rides" className="hover:text-cyan-400">Your Rides</Link>
      
        <div className="relative">
          <button
            onClick={() => setSettingBar(!settingBar)}
            className="hover:text-cyan-400 focus:outline-none"
          >
            Settings
          </button>

          {settingBar && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg z-20">
              <Link to="/profile" className="block px-4 py-2 hover:bg-gray-700">Profile</Link>
              <Link to="/privacy & security" className="block px-4 py-2 hover:bg-gray-700">privacy & security</Link>
              <Link to="/about" className="block px-4 py-2 hover:bg-gray-700">about</Link>
              <Link to="/contactUs" className="block px-4 py-2 hover:bg-gray-700">contact Us</Link>
              <button onClick={handleLogout} className="block w-full py-2 hover:bg-gray-700 text-red-400">Logout</button>
            </div>
          )}
        </div>
      <img
        src="/profile.jpg"
        alt="Profile"
        className="w-10 h-10 rounded-full border-2 border-cyan-500 hover:border-teal-400 cursor-pointer"
      />
    </nav>
  </header>

  {/* Main Content */}
  <main className="flex flex-grow px-8 py-6 relative">
    {/* Left Section - Live Tracking */}
    <section className="w-full md:w-1/2 p-4">
      <div className="h-full rounded-2xl overflow-hidden border border-gray-700 bg-gray-900/70">
        {/* Placeholder for Map */}
        <div className="h-full w-full bg-gray-800 flex items-center justify-center text-gray-400">
          Live Map Tracking 🗺️
        </div>
      </div>
    </section>

    {/* Blurry Divider */}
    <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-transparent via-gray-600/20 to-transparent pointer-events-none"></div>

    {/* Right Section - Ride Info */}
    <section className="w-full md:w-1/2 p-4 space-y-6">
    <div className="bg-gray-900/70 p-4 rounded-2xl border border-gray-700 relative">
    {/* Distance Teller */}
    <div className="absolute top-4 right-4 px-3 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 text-black text-sm font-semibold shadow-md">
        Distance: 0 km
    </div>

    <h2 className="text-xl font-semibold mb-4">Your Route</h2>

    {/* Location Input */}
    <div className="mb-4">
        <label htmlFor="location" className="block text-gray-400 mb-1">📍 Current Location</label>
        <input
        id="location"
        type="text"
        placeholder="Enter your location"
        className="w-full p-2 rounded bg-gray-800 text-white border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        />
    </div>

    {/* Destination Input */}
    <div>
        <label htmlFor="destination" className="block text-gray-400 mb-1">🏁 Destination</label>
        <input
        id="destination"
        type="text"
        placeholder="Enter your destination"
        className="w-full p-2 rounded bg-gray-800 text-white border border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
    </div>
    </div>

        <div className="bg-gray-900/70 p-4 rounded-2xl border border-gray-700">
    <h2 className="text-xl font-semibold mb-4">Available Drivers</h2>
    
    <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar">
        <ul className="space-y-4">
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Rajesh 🚘</span>
            <span className="text-cyan-400">₹320</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Anita </span>
            <span className="text-cyan-400">₹290</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Imran </span>
            <span className="text-cyan-400">₹310</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Afshaan </span>
            <span className="text-cyan-400">₹290</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: John</span>
            <span className="text-cyan-400">₹300</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Alex </span>
            <span className="text-cyan-400">₹380</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Bagga </span>
            <span className="text-cyan-400">₹300</span>
        </li>
        <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">Driver: Hacker</span>
            <span className="text-cyan-400">₹3</span>
        </li>
        {/* Add more drivers here */}
        </ul>
    </div>
    </div>
    </section>
  </main>

  {/* Footer */}
  <footer className="text-center py-2 border-t border-gray-700 text-gray-400 text-sm">
    © {new Date().getFullYear()} RouteX. All rights reserved.
  </footer>
</div>
  )
}