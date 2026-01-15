const router = require('express').Router();
const { getAllUsers } = require('../controllers/authController');

router.get('/users', getAllUsers);

module.exports = router;