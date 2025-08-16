import React from 'react';

const Profile = () => {
  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card p-8 text-center">
          <h1 className="text-3xl font-bold text-secondary-900 mb-4">
            User Profile
          </h1>
          <p className="text-secondary-600 mb-6">
            This page will show and allow editing of user profile information
          </p>
          <p className="text-sm text-secondary-500">
            Coming soon - Profile editing, avatar upload, and account settings
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile; 