// Test MongoDB connection
require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB Connection...');
console.log('Using URI:', process.env.MONGODB_URI ? 'URI is set' : 'URI is NOT set');
console.log('URI format:', process.env.MONGODB_URI?.substring(0, 30) + '...');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB connected successfully!');
  console.log('Connected to:', mongoose.connection.name);
  process.exit(0);
})
.catch(err => {
  console.error('❌ MongoDB connection failed:');
  console.error('Error:', err.message);
  console.error('Code:', err.code);
  console.error('\nPlease check:');
  console.error('1. Your MongoDB Atlas connection string is correct');
  console.error('2. Your IP address is whitelisted in MongoDB Atlas Network Access');
  console.error('3. Your database user credentials are correct');
  console.error('4. Your cluster is active and running');
  process.exit(1);
});