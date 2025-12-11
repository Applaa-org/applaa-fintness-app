import { Link } from '@tanstack/react-router';
import { Dumbbell, Home, Library, Activity, TrendingUp, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 shadow-2xl border-b border-white/10">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Dumbbell className="text-white" size={28} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-white tracking-tight">
                FitFlow
              </span>
              <span className="text-xs text-cyan-100 font-medium">Your Fitness Journey</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-2">
            <Link 
              to="/"
              className="px-5 py-2.5 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-semibold flex items-center space-x-2 backdrop-blur-sm"
            >
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link 
              to="/exercises"
              className="px-5 py-2.5 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-semibold flex items-center space-x-2 backdrop-blur-sm"
            >
              <Library size={18} />
              <span>Exercises</span>
            </Link>
            <Link 
              to="/workouts"
              className="px-5 py-2.5 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-semibold flex items-center space-x-2 backdrop-blur-sm"
            >
              <Activity size={18} />
              <span>Workouts</span>
            </Link>
            <Link 
              to="/progress"
              className="px-5 py-2.5 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-semibold flex items-center space-x-2 backdrop-blur-sm"
            >
              <TrendingUp size={18} />
              <span>Progress</span>
            </Link>
            <Link 
              to="/profile"
              className="px-5 py-2.5 text-white hover:bg-white/20 rounded-xl transition-all duration-300 font-semibold flex items-center space-x-2 backdrop-blur-sm"
            >
              <User size={18} />
              <span>Profile</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}