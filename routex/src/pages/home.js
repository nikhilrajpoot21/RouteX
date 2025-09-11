import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import L from "leaflet";
import Pin_png from '../utils/pin.png'
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Child component to safely use useMap inside MapContainer
const LocationUpdater = ({ setPosition, position }) => {
  const map = useMap();

  const redPinIcon = new L.Icon({
    iconUrl: Pin_png, // Make sure this file is in your public folder
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
    shadowSize: [41, 41],
  });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        map.setView([latitude, longitude], 13);
      },
      (err) => {
        console.error("Location error:", err);
        alert("Unable to fetch your location. Please enable location access.");
      }
    );
  }, [map, setPosition]);

  return (
    <Marker position={position} icon={redPinIcon}>
      <Popup>You are here 📍</Popup>
    </Marker>
  );
};

export default function HomePage() {
  const [position, setPosition] = useState([23.2599, 77.4126]); // Default to Bhopal
  const [settingBar, setSettingBar] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("");
  const [destination, setDestination] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    // Example: clear session
    localStorage.removeItem("authToken");
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-700">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
          RouteX 🚗
        </h1>
        <nav className="flex items-center space-x-6">
          <Link to="/rides" className="hover:text-cyan-400">
            Your Rides
          </Link>

          <div className="relative">
            <button
              onClick={() => setSettingBar(!settingBar)}
              className="hover:text-cyan-400 focus:outline-none"
            >
              Settings
            </button>

            {settingBar && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg z-20">
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-700">
                  Profile
                </Link>
                <Link to="/privacy-security" className="block px-4 py-2 hover:bg-gray-700">
                  Privacy & Security
                </Link>
                <Link to="/about" className="block px-4 py-2 hover:bg-gray-700">
                  About
                </Link>
                <Link to="/contactUs" className="block px-4 py-2 hover:bg-gray-700">
                  Contact Us
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full py-2 hover:bg-gray-700 text-red-400"
                >
                  Logout
                </button>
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
            <MapContainer
              center={position}
              zoom={13}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
              />
              <LocationUpdater setPosition={setPosition} position={position} />
            </MapContainer>
          </div>
        </section>

        {/* Blurry Divider */}
        <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-transparent via-gray-600/20 to-transparent pointer-events-none"></div>

        {/* Right Section - Ride Info */}
        <section className="w-full md:w-1/2 p-4 space-y-6">
          <div className="bg-gray-900/70 p-4 rounded-2xl border border-gray-700 relative">
            <div className="absolute top-4 right-4 px-3 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 text-black text-sm font-semibold shadow-md">
              Distance: 0 km
            </div>

            <h2 className="text-xl font-semibold mb-4">Your Route</h2>

            <div className="mb-4">
              <label htmlFor="location" className="block text-gray-400 mb-1">
                📍 Current Location
              </label>
              <input
                id="location"
                type="text"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value)}
                placeholder="Enter your location"
                className="w-full p-2 rounded bg-gray-800 text-white border border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label htmlFor="destination" className="block text-gray-400 mb-1">
                🏁 Destination
              </label>
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter your destination"
                className="w-full p-2 rounded bg-gray-800 text-white border border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>
          </div>

          <div className="bg-gray-900/70 p-4 rounded-2xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Available Drivers</h2>

            <div className="max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              <ul className="space-y-4">
                {[
                  { name: "Rajesh 🚘", fare: "₹320" },
                  { name: "Anita", fare: "₹290" },
                  { name: "Imran", fare: "₹310" },
                  { name: "Afshaan", fare: "₹290" },
                  { name: "John", fare: "₹300" },
                  { name: "Alex", fare: "₹380" },
                  { name: "Bagga", fare: "₹300" },
                ].map((driver, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center border-b border-gray-700 pb-2"
                  >
                    <span className="text-gray-300">Driver: {driver.name}</span>
                    <span className="text-cyan-400">{driver.fare}</span>
                  </li>
                ))}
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
  );
}
