// Test MongoDB Atlas Connection
require('dotenv').config();
const mongoose = require('mongoose');

console.log('🔌 Testing MongoDB Atlas Connection...');
console.log('Connection String:', process.env.MONGODB_URI?.replace(/:[^:]*@/, ':****@'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB Atlas!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    console.log('🏠 Host:', mongoose.connection.host);
    
    // Test creating a simple document
    const testSchema = new mongoose.Schema({ message: String, timestamp: Date });
    const TestModel = mongoose.model('Test', testSchema);
    
    return TestModel.create({ 
      message: 'Atlas connection test', 
      timestamp: new Date() 
    });
  })
  .then((doc) => {
    console.log('✅ Test document created:', doc._id);
    console.log('🎉 Atlas is ready for login/signup!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  });
