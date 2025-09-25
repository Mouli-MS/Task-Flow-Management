const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('MongoDB connected for seeding');
  // Delete all users and recreate admin only
  await User.deleteMany({});
  const adminEmail = 'admin@example.com';
  const adminPassword = 'admin123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  await User.create({
    name: 'Admin',
    email: adminEmail,
    mobile: '+1234567890',
    password: hashedPassword,
    role: 'admin'
  });
  console.log('All users deleted and admin recreated: admin@example.com / admin123');
  process.exit();
})
.catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
