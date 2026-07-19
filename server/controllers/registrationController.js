const Registration = require('../models/Registration');
const Event = require('../models/Event');

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);

    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.availableSeats <= 0) return res.status(400).json({ message: 'No available seats' });

    const existing = await Registration.findOne({ userId: req.user._id, eventId, status: 'confirmed' });
    if (existing) return res.status(400).json({ message: 'Already registered' });

    const registration = await Registration.create({ userId: req.user._id, eventId, status: 'confirmed' });
    event.registeredCount += 1;
    event.availableSeats = event.capacity - event.registeredCount;
    await event.save();

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ userId: req.user._id })
      .populate('eventId', 'title category date time venue city state bannerImage organizer organizerEmail organizerPhone description')
      .sort({ registrationDate: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) return res.status(404).json({ message: 'Registration not found' });
    if (registration.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (registration.status === 'cancelled') return res.status(400).json({ message: 'Registration is already cancelled' });
    registration.status = 'cancelled';
    await registration.save();

    const event = await Event.findById(registration.eventId);
    if (event) {
      event.registeredCount = Math.max(0, event.registeredCount - 1);
      event.availableSeats = event.capacity - event.registeredCount;
      await event.save();
    }

    res.json({ message: 'Registration cancelled' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
