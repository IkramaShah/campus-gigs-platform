import React from 'react';
import { useParams } from 'react-router-dom';

const GigDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card p-8 text-center">
          <h1 className="text-3xl font-bold text-secondary-900 mb-4">
            Gig Details
          </h1>
          <p className="text-secondary-600 mb-6">
            This page will show detailed information about gig ID: {id}
          </p>
          <p className="text-sm text-secondary-500">
            Coming soon - Full gig details, application form, and user interactions
          </p>
        </div>
      </div>
    </div>
  );
};

export default GigDetail; 