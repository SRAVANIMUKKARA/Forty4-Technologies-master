import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Edit, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import UserForm from '../components/UserForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useUserContext } from '../context/UserContext';
import { userAPI } from '../services/api';

function EditUser() {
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

  const handleSubmit = async (userData) => {
    try {
      const response = await userAPI.updateUser(id, userData);
      dispatch({ type: 'UPDATE_USER', payload: response.data });
      alert('User updated successfully!');
      navigate(`/user/${id}`);
    } catch (err) {
      alert('Failed to update user: ' + (err.response?.data?.message || err.message));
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
      <div className="flex items-center space-x-4 mb-8">
        <Link
          to={`/user/${id}`}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </Link>
        <div className="flex items-center space-x-3">
          <Edit className="h-8 w-8 text-green-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Edit User</h1>
            <p className="text-gray-600">Update user information</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <UserForm
          initialData={user}
          onSubmit={handleSubmit}
          submitText="Update User"
        />
      </div>
    </div>
  );
}

export default EditUser;