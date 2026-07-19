const express = require('express');
const {
  registerForEvent,
  getMyRegistrations,
  cancelRegistration,
} = require('../controllers/registrationController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', authMiddleware, registerForEvent);
router.get('/my', authMiddleware, getMyRegistrations);
router.delete('/:id', authMiddleware, cancelRegistration);

module.exports = router;
