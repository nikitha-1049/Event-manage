const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const events = [];
const registrations = [];
const users = [];


function seedData() {
  if (users.length > 0 || events.length > 0) return;

  users.push({
    _id: 'user-admin',
    name: 'Demo Admin',
    email: 'admin@example.com',
    password: '$2b$10$NVDIY4IYNGSkz1lM9RJ/EeGf1Yv5oMIXpAZm3QeEkfV1iDYf5QBzC',
    role: 'admin',
    profileImage: '',
    createdAt: new Date(),
  });

  events.push({
    _id: 'event-1',
    title: 'Future Forward Summit',
    description: 'A curated gathering of founders and product leaders.',
    category: 'Technology',
    date: '2026-09-20',
    time: '18:30',
    venue: 'Skyline Hall',
    city: 'Austin',
    state: 'TX',
    bannerImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
    capacity: 250,
    registeredCount: 48,
    availableSeats: 202,
    organizer: 'Northstar Labs',
    createdBy: 'user-admin',
    status: 'approved',
    createdAt: new Date(),
  });

  events.push({
    _id: 'event-2',
    title: 'Design Systems Meetup',
    description: 'A practical workshop on scalable design systems.',
    category: 'Design',
    date: '2026-08-15',
    time: '19:00',
    venue: 'Studio 9',
    city: 'Seattle',
    state: 'WA',
    bannerImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    capacity: 120,
    registeredCount: 31,
    availableSeats: 89,
    organizer: 'Studio North',
    createdBy: 'user-admin',
    status: 'approved',
    createdAt: new Date(),
  });

  registrations.push({
    _id: 'reg-1',
    userId: 'user-admin',
    eventId: 'event-1',
    registrationDate: new Date(),
    status: 'confirmed',
  });
}

function getUsers() { return users; }
function getEvents() { return events; }
function getRegistrations() { return registrations; }
function saveEvent(event) { events.push(event); }
function saveRegistration(reg) { registrations.push(reg); }
function deleteRegistration(id) {
  const index = registrations.findIndex((item) => item._id === id);
  if (index > -1) registrations.splice(index, 1);
}

module.exports = {
  seedData,
  getUsers,
  getEvents,
  getRegistrations,
  saveEvent,
  saveRegistration,
  deleteRegistration,
};
