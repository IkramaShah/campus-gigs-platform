import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="text-center max-w-2xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-secondary-900 mb-6">
          Welcome to CampusGigs
        </h1>
        <p className="text-lg text-secondary-600 mb-8">
          Connect with fellow students for quick tasks and opportunities to earn money in your free time.
        </p>
        <div className="space-x-4">
          <Link to="/register" className="btn-primary">
            Get Started
          </Link>
          <Link to="/gigs" className="btn-secondary">
            Browse Gigs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
