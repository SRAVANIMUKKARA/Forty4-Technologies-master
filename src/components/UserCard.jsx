import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit, Trash2, Mail, Phone, Building, MapPin } from 'lucide-react';

function UserCard({ user, onDelete }) {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      onDelete(user._id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{user.name}</h3>
        <div className="flex space-x-2">
          <Link
            to={`/user/${user._id}`}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
            title="View Details"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <Link
            to={`/edit/${user._id}`}
            className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
            title="Edit User"
          >
            <Edit className="h-4 w-4" />
          </Link>
          <button
            onClick={handleDelete}
            className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
            title="Delete User"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center space-x-2">
          <Mail className="h-4 w-4" />
          <span>{user.email}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Phone className="h-4 w-4" />
          <span>{user.phone}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Building className="h-4 w-4" />
          <span>{user.company}</span>
        </div>
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4" />
          <span>{user.address?.city}, {user.address?.zipcode}</span>
        </div>
      </div>
    </div>
  );
}

export default UserCard;