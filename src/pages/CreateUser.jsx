import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import UserForm from '../components/UserForm';
import { useUserContext } from '../context/UserContext';
import { userAPI } from '../services/api';

function CreateUser() {
  const navigate = useNavigate();
  const { dispatch } = useUserContext();

  const handleSubmit = async (userData) => {
    try {
      const response = await userAPI.createUser(userData);
      dispatch({ type: 'ADD_USER', payload: response.data });
      alert('User created successfully!');
      navigate('/');
    } catch (err) {
      alert('Failed to create user: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <div className="flex items-center space-x-3 mb-8">
        <UserPlus className="h-8 w-8 text-green-600" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Add New User</h1>
          <p className="text-gray-600">Create a new user account</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <UserForm onSubmit={handleSubmit} submitText="Create User" />
      </div>
    </div>
  );
}

export default CreateUser;