const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.getEvents = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    const filter = { status: 'approved' };
    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: 'i' };
    const events = await Event.find(filter)
      .populate('createdBy', 'name')
      .sort({ date: 1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(await event.populate('createdBy', 'name email'));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ createdBy: req.user._id }).sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const required = ['title', 'description', 'category', 'date', 'time', 'venue', 'city', 'state', 'capacity', 'organizerEmail', 'organizerPhone'];
    const missing = required.find((field) => !req.body[field]);
    if (missing) return res.status(400).json({ message: `${missing} is required` });
    if (!req.file && !req.body.bannerImage) return res.status(400).json({ message: 'An event banner image is required' });
    if (Number(req.body.capacity) < 1) return res.status(400).json({ message: 'Capacity must be at least 1' });
    const event = await Event.create({
      ...req.body,
      createdBy: req.user._id,
      organizer: req.body.organizer || req.user.name,
      bannerImage: req.file ? `/uploads/${req.file.filename}` : req.body.bannerImage || '',
      availableSeats: req.body.capacity,
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    Object.assign(event, req.body);
    if (req.file) event.bannerImage = `/uploads/${req.file.filename}`;
    if (req.body.capacity !== undefined) {
      if (Number(req.body.capacity) < event.registeredCount) return res.status(400).json({ message: 'Capacity cannot be lower than existing registrations' });
      event.availableSeats = Number(req.body.capacity) - event.registeredCount;
    }
    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await Event.findByIdAndDelete(req.params.id);
    await Registration.deleteMany({ eventId: req.params.id });
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
