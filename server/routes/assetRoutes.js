const router = require('express').Router();
const {
  getAssets,
  createAsset,
  updateAsset,
  deleteAsset
} = require('../controllers/assetController');

router.get('/', getAssets);
router.post('/', createAsset);
router.put('/:id', updateAsset);
router.delete('/:id', deleteAsset);

module.exports = router;