// routes/blockchain.js
const express = require('express');
const blockchainService = require('../services/blockchainService');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Public endpoints
router.get('/info', async (req, res) => {
  try {
    const info = await blockchainService.getBlockchainInfo();
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/product/:productId/history', async (req, res) => {
  try {
    const history = await blockchainService.getProductBlockchainHistory(req.params.productId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/shipment/:shipmentId/history', async (req, res) => {
  try {
    const history = await blockchainService.getShipmentBlockchainHistory(req.params.shipmentId);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Protected endpoints
router.get('/user/activity', protect, async (req, res) => {
  try {
    const activity = await blockchainService.getUserBlockchainActivity(req.user.id);
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/product/:productId/verify', protect, async (req, res) => {
  try {
    const verification = await blockchainService.verifyProductOnBlockchain(req.params.productId);
    res.json(verification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/shipment/:shipmentId/verify', protect, async (req, res) => {
  try {
    const verification = await blockchainService.verifyShipmentOnBlockchain(req.params.shipmentId);
    res.json(verification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin endpoints (for maintenance)
router.post('/mine', protect, async (req, res) => {
  try {
    // In production, you'd add proper admin authorization
    const result = await blockchainService.minePendingTransactions();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;