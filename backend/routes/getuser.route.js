const express = require('express');
const { getMe } = require('../controller/anth.controller'); // Adjust path if needed
// const { userAuth } = require('../middlewares/auth.middleware'); // Uncomment if middleware is used

const router = express.Router();

// Protected route to get logged-in user info
router.get('/me', getMe);

module.exports = router;
