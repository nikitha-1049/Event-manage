const express = require('express');
const {
  getEvents,
  getEventById,
  getMyEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, '..', 'uploads'),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/')),
});

const router = express.Router();

router.get('/', getEvents);
router.get('/mine', authMiddleware, getMyEvents);
router.get('/:id', getEventById);
router.post('/', authMiddleware, upload.single('banner'), createEvent);
router.put('/:id', authMiddleware, upload.single('banner'), updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

module.exports = router;
