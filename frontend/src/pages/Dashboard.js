import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FaPlus, 
  FaSearch, 
  FaWallet, 
  FaStar, 
  FaClock, 
  FaCheckCircle,
  FaExclamationTriangle
} from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useAuth();

  // Mock data - in real app this would come from API
  const stats = [
    { label: 'Active Gigs', value: '3', icon: FaClock, color: 'text-primary-600', bgColor: 'bg-primary-100' },
    { label: 'Completed Gigs', value: '12', icon: FaCheckCircle, color: 'text-success-600', bgColor: 'bg-success-100' },
    { label: 'Total Earnings', value: '$245', icon: FaWallet, color: 'text-accent-600', bgColor: 'bg-accent-100' },
    { label: 'Rating', value: '4.8', icon: FaStar, color: 'text-warning-600', bgColor: 'bg-warning-100' }
  ];

  const recentGigs = [
    {
      id: 1,
      title: 'Help with Math Assignment',
      status: 'in-progress',
      budget: 25,
      deadline: '2024-01-15',
      category: 'academic'
    },
    {
      id: 2,
      title: 'Campus Food Delivery',
      status: 'open',
      budget: 15,
      deadline: '2024-01-20',
      category: 'delivery'
    },
    {
      id: 3,
      title: 'Notes Typing Service',
      status: 'completed',
      budget: 30,
      deadline: '2024-01-10',
      category: 'academic'
    }
  ];

  const quickActions = [
    {
      title: 'Post New Gig',
      description: 'Create a new gig to get help with tasks',
      icon: FaPlus,
      link: '/create-gig',
      color: 'bg-primary-600 hover:bg-primary-700'
    },
    {
      title: 'Browse Gigs',
      description: 'Find gigs that match your skills',
      icon: FaSearch,
      link: '/gigs',
      color: 'bg-accent-600 hover:bg-accent-700'
    },
    {
      title: 'View Wallet',
      description: 'Check your balance and transactions',
      icon: FaWallet,
      link: '/wallet',
      color: 'bg-success-600 hover:bg-success-700'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'badge-primary';
      case 'in-progress':
        return 'badge-warning';
      case 'completed':
        return 'badge-success';
      default:
        return 'badge-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'open':
        return <FaClock className="w-4 h-4" />;
      case 'in-progress':
        return <FaExclamationTriangle className="w-4 h-4" />;
      case 'completed':
        return <FaCheckCircle className="w-4 h-4" />;
      default:
        return <FaClock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary-900 mb-2">
            Welcome back, {user?.firstName}! 👋
          </h1>
          <p className="text-secondary-600">
            Here's what's happening with your CampusGigs account today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-secondary-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-secondary-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="card p-6 hover:shadow-strong transition-shadow duration-300"
              >
                <div className="text-center">
                  <div className={`inline-flex p-3 rounded-lg text-white mb-4 ${action.color}`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                    {action.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {action.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Gigs */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-secondary-900">Recent Gigs</h2>
            <Link 
              to="/gigs" 
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View all gigs →
            </Link>
          </div>
          
          <div className="card">
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-secondary-200">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Gig
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Budget
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Deadline
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-secondary-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-secondary-200">
                  {recentGigs.map((gig) => (
                    <tr key={gig.id} className="hover:bg-secondary-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-secondary-900">
                            {gig.title}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="badge-secondary capitalize">
                          {gig.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          ${gig.budget}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-secondary-900">
                          {new Date(gig.deadline).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`badge ${getStatusColor(gig.status)} flex items-center space-x-1`}>
                          {getStatusIcon(gig.status)}
                          <span className="capitalize">{gig.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4">💡 Pro Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-secondary-600">
            <div>
              <p className="mb-2"><strong>Complete your profile</strong> to increase your chances of getting hired</p>
              <p className="mb-2"><strong>Set competitive prices</strong> based on market rates and your experience</p>
            </div>
            <div>
              <p className="mb-2"><strong>Respond quickly</strong> to gig applications to maintain good ratings</p>
              <p className="mb-2"><strong>Build your reputation</strong> by completing gigs on time and with quality</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 