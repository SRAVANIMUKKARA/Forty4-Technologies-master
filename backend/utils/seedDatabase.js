const User = require('../models/User');
const seedUsers = require('../data/seedData');

const seedDatabase = async () => {
  try {
    // Delete all existing users
    const deleted = await User.deleteMany({});
    console.log(`🗑️ Deleted ${deleted.deletedCount} existing users`);

    // Insert seed data
    console.log('🌱 Seeding database with mock users...');
    const createdUsers = await User.insertMany(seedUsers);
    console.log(`✅ Successfully seeded ${createdUsers.length} users to the database`);

    // Log the created users
    createdUsers.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email})`);
    });

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);

    // Handle duplicate key errors specifically
    if (error.code === 11000) {
      console.log('Some users already exist in the database. Seeding skipped.');
    }
  }
};

module.exports = seedDatabase;

// Call the seeding function immediately if run directly
if (require.main === module) {
  const mongoose = require('mongoose');
  const dotenv = require('dotenv');
  dotenv.config();

  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/usermanagement';

  mongoose
    .connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(async () => {
      console.log('✅ MongoDB connected');
      await seedDatabase();
      await mongoose.disconnect();
      console.log('🔌 MongoDB disconnected');
      process.exit(0);
    })
    .catch((err) => {
      console.error('❌ MongoDB connection error:', err);
      process.exit(1);
    });
}
