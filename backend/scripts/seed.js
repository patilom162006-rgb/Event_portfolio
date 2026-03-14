const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const User = require('../models/User');
const Booking = require('../models/Booking');
const Contact = require('../models/Contact');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/eventdb';

const seed = async () => {
  await mongoose.connect(MONGODB_URI);

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@dewi.local';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Admin123!';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      phone: '0000000000',
      dateOfBirth: new Date('1990-01-01'),
      password: adminPassword,
      role: 'admin'
    });
  }

  const existingBooking = await Booking.findOne({ user: admin._id });
  if (!existingBooking) {
    await Booking.create({
      user: admin._id,
      eventType: 'corporate',
      facilities: 'Stage, Lighting',
      guests: 150,
      eventDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      budget: '50k-100k',
      message: 'Sample booking created by seed script',
      contactName: 'Admin',
      contactEmail: adminEmail,
      contactPhone: '0000000000'
    });
  }

  const existingContact = await Contact.findOne({ email: adminEmail });
  if (!existingContact) {
    await Contact.create({
      name: 'Admin',
      email: adminEmail,
      phone: '0000000000',
      subject: 'Sample contact',
      message: 'Sample contact created by seed script',
      eventType: 'corporate'
    });
  }

  await mongoose.disconnect();
};

seed()
  .then(() => {
    console.log('Database seeded');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
