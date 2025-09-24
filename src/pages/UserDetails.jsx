import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Edit, Trash2, ArrowLeft, User, Mail, Phone, Building, MapPin, Globe } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useUserContext } from '../context/UserContext';
import { userAPI } from '../services/api';

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useUserContext();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await userAPI.getUser(id);
      setUser(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userAPI.deleteUser(id);
        dispatch({ type: 'DELETE_USER', payload: id });
        alert('User deleted successfully!');
        navigate('/');
      } catch (err) {
        alert('Failed to delete user: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchUser} />;
  }

  if (!user) {
    return <ErrorMessage message="User not found" />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <Link
            to="/"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div className="flex items-center space-x-3">
            <User className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
              <p className="text-gray-600">User Details</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <Link
            to={`/edit/${user._id}`}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
          >
            <Edit className="h-4 w-4" />
            <span>Edit</span>
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Contact Information</h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Full Name</p>
                <p className="font-medium text-gray-900">{user.name}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Email Address</p>
                <a
                  href={`mailto:${user.email}`}
                  className="font-medium text-blue-600 hover:text-blue-800"
                >
                  {user.email}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Phone Number</p>
                <a
                  href={`tel:${user.phone}`}
                  className="font-medium text-blue-600 hover:text-blue-800"
                >
                  {user.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Building className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Company</p>
                <p className="font-medium text-gray-900">{user.company}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Address Information</h2>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Street Address</p>
                <p className="font-medium text-gray-900">{user.address?.street}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="h-5 w-5" /> {/* Spacer */}
              <div>
                <p className="text-sm text-gray-600">City</p>
                <p className="font-medium text-gray-900">{user.address?.city}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="h-5 w-5" /> {/* Spacer */}
              <div>
                <p className="text-sm text-gray-600">Zipcode</p>
                <p className="font-medium text-gray-900">{user.address?.zipcode}</p>
              </div>
            </div>

            {(user.address?.geo?.lat || user.address?.geo?.lng) && (
              <div className="flex items-start space-x-3">
                <Globe className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-600">Coordinates</p>
                  <p className="font-medium text-gray-900">
                    {user.address.geo.lat && `Lat: ${user.address.geo.lat}`}
                    {user.address.geo.lat && user.address.geo.lng && ', '}
                    {user.address.geo.lng && `Lng: ${user.address.geo.lng}`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;