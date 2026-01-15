const router = require('express').Router();
const {
  getTrades,
  createTrade
} = require('../controllers/tradeController');

router.get('/', getTrades);
router.post('/', createTrade);

module.exports = router;