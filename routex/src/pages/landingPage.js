import { Link } from "react-router-dom";
import { Car, MapPin, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-700">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
          RouteX 🚗
        </h1>
        <nav className="flex space-x-6">
          <Link to="/" className="hover:text-cyan-400">Home</Link>
          <Link to="/about" className="hover:text-cyan-400">About</Link>
          <Link to="/login" className="px-4 py-1 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 transition-all">
            Login
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between flex-grow px-8 py-16">
        <div className="max-w-lg space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Ride Smarter with{" "}
            <p className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-500 bg-clip-text text-transparent">
              RouteX
            </p>
          </h2>
          <p className="text-gray-300 text-lg">
            Your futuristic ride-sharing partner 🚘. Connect, share, and travel
            with comfort, safety, and speed — all in one app.
          </p>
          <div className="flex space-x-4">
            <Link
              to="/signup"
              className="px-6 py-2 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 transition-all shadow-lg shadow-cyan-500/30"
            >
              Get Started
            </Link>
            <Link
              to="/about"
              className="px-6 py-2 rounded-xl font-semibold border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Illustration / Icon Section */}
        <div className="mt-12 md:mt-0 md:ml-12 grid grid-cols-1 gap-6">
          <div className="flex items-center space-x-4 bg-gray-900/70 p-6 rounded-2xl border border-gray-700">
            <Car className="text-cyan-400" size={32} />
            <div>
              <h3 className="font-semibold text-xl">Seamless Rides</h3>
              <p className="text-gray-400 text-sm">
                Book a ride instantly with just a tap.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-gray-900/70 p-6 rounded-2xl border border-gray-700">
            <MapPin className="text-emerald-400" size={32} />
            <div>
              <h3 className="font-semibold text-xl">Smart Routes</h3>
              <p className="text-gray-400 text-sm">
                AI-powered navigation for faster trips.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4 bg-gray-900/70 p-6 rounded-2xl border border-gray-700">
            <Users className="text-teal-400" size={32} />
            <div>
              <h3 className="font-semibold text-xl">Community Driven</h3>
              <p className="text-gray-400 text-sm">
                Share rides, reduce costs, and meet people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700 text-gray-400 text-sm">
        © {new Date().getFullYear()} RouteX. All rights reserved.
      </footer>
    </div>
  );
}
