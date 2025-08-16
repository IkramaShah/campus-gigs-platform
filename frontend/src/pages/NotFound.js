import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch, FaArrowLeft } from 'react-icons/fa';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="mx-auto w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-6xl">404</span>
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-secondary-600 mb-8">
          Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link
            to="/"
            className="btn-primary w-full py-3 text-base font-medium inline-flex items-center justify-center"
          >
            <FaHome className="w-5 h-5 mr-2" />
            Go to Homepage
          </Link>
          
          <Link
            to="/gigs"
            className="btn-outline w-full py-3 text-base font-medium inline-flex items-center justify-center"
          >
            <FaSearch className="w-5 h-5 mr-2" />
            Browse Gigs
          </Link>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <button
            onClick={() => window.history.back()}
            className="text-secondary-500 hover:text-secondary-700 font-medium inline-flex items-center"
          >
            <FaArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>

        {/* Help Text */}
        <div className="mt-12 p-4 bg-secondary-100 rounded-lg">
          <p className="text-sm text-secondary-600">
            Need help? Contact our support team at{' '}
            <a href="mailto:support@campusgigs.com" className="text-primary-600 hover:text-primary-700">
              support@campusgigs.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 