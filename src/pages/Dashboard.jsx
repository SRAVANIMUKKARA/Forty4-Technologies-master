import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users } from 'lucide-react';
import UserCard from '../components/UserCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useUserContext } from '../context/UserContext';
import { userAPI } from '../services/api';

function Dashboard() {
  const { state, dispatch } = useUserContext();
  const { users, loading, error } = state;

  const fetchUsers = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await userAPI.getUsers();
      dispatch({ type: 'SET_USERS', payload: response.data });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.response?.data?.message || 'Failed to fetch users' });
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await userAPI.deleteUser(userId);
      dispatch({ type: 'DELETE_USER', payload: userId });
    } catch (err) {
      alert('Failed to delete user: ' + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchUsers} />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-3">
          <Users className="h-8 w-8 text-blue-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
            <p className="text-gray-600">Manage all users in your system</p>
          </div>
        </div>
        <Link
          to="/create"
          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-md"
        >
          <Plus className="h-5 w-5" />
          <span>Add New User</span>
        </Link>
      </div>

      {users.length === 0 ? (
        <div className="text-center py-12">
          <Users className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No users found</h3>
          <p className="text-gray-600 mb-6">Get started by adding your first user.</p>
          <Link
            to="/create"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add User</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              onDelete={handleDeleteUser}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;