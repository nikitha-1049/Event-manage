const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.getDashboard = async (req, res) => {
  try {
    const ownedEvents = await Event.find({ createdBy: req.user._id }).sort({ date: 1 });
    const eventIds = ownedEvents.map((event) => event._id);
    const registrations = await Registration.find({ eventId: { $in: eventIds }, status: 'confirmed' })
      .populate('eventId', 'title date city bannerImage');
    const today = new Date().toISOString().slice(0, 10);
    res.json({
      metrics: {
        totalEvents: ownedEvents.length,
        upcomingEvents: ownedEvents.filter((event) => event.date >= today).length,
        totalRegistrations: registrations.length,
        registeredParticipants: registrations.length,
      },
      events: ownedEvents.slice(0, 5),
      registrations: registrations.slice(-5).reverse(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
