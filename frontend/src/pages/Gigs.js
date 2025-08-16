import React from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaMapMarkerAlt, FaClock, FaDollarSign } from 'react-icons/fa';

const Gigs = () => {
  // Mock data - in real app this would come from API
  const gigs = [
    {
      id: 1,
      title: 'Help with Math Assignment',
      description: 'Need help with calculus homework. Looking for someone who can explain concepts clearly.',
      category: 'academic',
      budget: 25,
      deadline: '2024-01-15',
      location: 'UC Berkeley Campus',
      postedBy: 'Sarah M.',
      rating: 4.8,
      urgent: true
    },
    {
      id: 2,
      title: 'Campus Food Delivery',
      description: 'Pick up lunch from the dining hall and deliver to the library. Will pay extra for quick service.',
      category: 'delivery',
      budget: 15,
      deadline: '2024-01-20',
      location: 'UC Berkeley Campus',
      postedBy: 'Mike R.',
      rating: 4.5,
      urgent: false
    },
    {
      id: 3,
      title: 'Notes Typing Service',
      description: 'Need handwritten notes typed up in Word format. About 20 pages of handwritten content.',
      category: 'academic',
      budget: 30,
      deadline: '2024-01-25',
      location: 'UC Berkeley Campus',
      postedBy: 'Emily T.',
      rating: 4.9,
      urgent: false
    }
  ];

  const categories = ['All', 'academic', 'delivery', 'errands', 'tutoring', 'creative', 'technical'];

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            Browse Available Gigs
          </h1>
          <p className="text-secondary-600">
            Find gigs that match your skills and schedule
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="h-5 w-5 text-secondary-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search gigs by title, description, or skills..."
                    className="input pl-10 w-full"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      category === 'All' 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                    }`}
                  >
                    {category === 'All' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gigs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gigs.map((gig) => (
            <div key={gig.id} className="card hover:shadow-strong transition-shadow duration-300">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                      {gig.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge ${
                        gig.category === 'academic' ? 'badge-primary' :
                        gig.category === 'delivery' ? 'badge-success' :
                        'badge-secondary'
                      } capitalize`}>
                        {gig.category}
                      </span>
                      {gig.urgent && (
                        <span className="badge-error">Urgent</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
                  {gig.description}
                </p>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-secondary-600">
                    <FaMapMarkerAlt className="w-4 h-4 mr-2" />
                    {gig.location}
                  </div>
                  <div className="flex items-center text-sm text-secondary-600">
                    <FaClock className="w-4 h-4 mr-2" />
                    Due: {new Date(gig.deadline).toLocaleDateString()}
                  </div>
                  <div className="flex items-center text-sm text-secondary-600">
                    <FaDollarSign className="w-4 h-4 mr-2" />
                    Budget: ${gig.budget}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center mr-2">
                      <span className="text-white text-sm font-medium">
                        {gig.postedBy.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-secondary-900">{gig.postedBy}</p>
                      <div className="flex items-center text-xs text-secondary-500">
                        <span className="text-warning-500 mr-1">★</span>
                        {gig.rating}
                      </div>
                    </div>
                  </div>
                  
                  <Link
                    to={`/gigs/${gig.id}`}
                    className="btn-primary px-4 py-2 text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn-outline px-8 py-3">
            Load More Gigs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Gigs; 