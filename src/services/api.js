import axios from 'axios';

const API_BASE_URL = 'https://forty4-technologies.onrender.com/api';

// Mock data for development when backend is not available
const mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0123',
    company: 'Tech Solutions Inc.',
    address: {
      street: '123 Main St',
      city: 'New York',
      zipcode: '10001',
      geo: {
        lat: '40.7128',
        lng: '-74.0060'
      }
    }
  },
  {
    _id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '+1-555-0456',
    company: 'Digital Marketing Pro',
    address: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      zipcode: '90210',
      geo: {
        lat: '34.0522',
        lng: '-118.2437'
      }
    }
  },
  {
    _id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    phone: '+1-555-0789',
    company: 'Creative Designs LLC',
    address: {
      street: '789 Pine Rd',
      city: 'Chicago',
      zipcode: '60601',
      geo: {
        lat: '41.8781',
        lng: '-87.6298'
      }
    }
  }
];

let userIdCounter = 4;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to check if backend is available
const isBackendAvailable = async () => {
  try {
    await api.get('/health', { timeout: 1000 });
    return true;
  } catch (error) {
    return false;
  }
};

export const userAPI = {
  // Get all users
  getUsers: async () => {
    if (await isBackendAvailable()) {
      return api.get('/users');
    } else {
      await delay(500); // Simulate network delay
      return { data: mockUsers };
    }
  },
  
  // Get single user by ID
  getUser: async (id) => {
    if (await isBackendAvailable()) {
      return api.get(`/users/${id}`);
    } else {
      await delay(300);
      const user = mockUsers.find(u => u._id === id);
      if (user) {
        return { data: user };
      } else {
        throw new Error('User not found');
      }
    }
  },
  
  // Create new user
  createUser: async (userData) => {
    if (await isBackendAvailable()) {
      return api.post('/users', userData);
    } else {
      await delay(400);
      const newUser = {
        ...userData,
        _id: userIdCounter.toString()
      };
      userIdCounter++;
      mockUsers.push(newUser);
      return { data: newUser };
    }
  },
  
  // Update user
  updateUser: async (id, userData) => {
    if (await isBackendAvailable()) {
      return api.put(`/users/${id}`, userData);
    } else {
      await delay(400);
      const userIndex = mockUsers.findIndex(u => u._id === id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
        return { data: mockUsers[userIndex] };
      } else {
        throw new Error('User not found');
      }
    }
  },
  
  // Delete user
  deleteUser: async (id) => {
    if (await isBackendAvailable()) {
      return api.delete(`/users/${id}`);
    } else {
      await delay(300);
      const userIndex = mockUsers.findIndex(u => u._id === id);
      if (userIndex !== -1) {
        mockUsers.splice(userIndex, 1);
        return { data: { message: 'User deleted successfully' } };
      } else {
        throw new Error('User not found');
      }
    }
  }
};

export default api;