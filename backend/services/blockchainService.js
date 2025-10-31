// services/blockchainService.js

/**
 * Mock Blockchain Service
 * Handles blockchain-related data such as verification, history, and mining.
 * These are placeholders to make sure routes work without crashing.
 */

// ========== INFO ==========
async function getBlockchainInfo() {
  return {
    chainId: "farmtrust-testnet",
    totalBlocks: 42,
    totalTransactions: 128,
    lastBlockHash: "0000abcd1234ef5678ghijkl",
    status: "Blockchain operational ✅"
  };
}

// ========== PRODUCT ==========
async function getProductBlockchainHistory(productId) {
  return {
    productId,
    history: [
      { stage: "Farmer", timestamp: new Date(), action: "Created product batch" },
      { stage: "Distributor", timestamp: new Date(), action: "Shipment dispatched" },
      { stage: "Retailer", timestamp: new Date(), action: "Quality checked and stocked" }
    ]
  };
}

async function verifyProductOnBlockchain(productId) {
  return {
    productId,
    verified: true,
    message: "Product authenticity verified on blockchain ✅",
    timestamp: new Date()
  };
}

// ========== SHIPMENT ==========
async function getShipmentBlockchainHistory(shipmentId) {
  return {
    shipmentId,
    history: [
      { stage: "Distributor", timestamp: new Date(), action: "Shipment created" },
      { stage: "Transport", timestamp: new Date(), action: "In transit" },
      { stage: "Retailer", timestamp: new Date(), action: "Shipment received" }
    ]
  };
}

async function verifyShipmentOnBlockchain(shipmentId) {
  return {
    shipmentId,
    verified: true,
    message: "Shipment integrity verified on blockchain ✅",
    timestamp: new Date()
  };
}

// ========== USER ==========
async function getUserBlockchainActivity(userId) {
  return {
    userId,
    activities: [
      { type: "Transaction", description: "Added new product batch", date: new Date() },
      { type: "Verification", description: "Verified shipment #SH1234", date: new Date() }
    ]
  };
}

// ========== MINING ==========
async function minePendingTransactions() {
  return {
    status: "Success",
    minedBlockNumber: Math.floor(Math.random() * 1000),
    message: "Pending blockchain transactions mined successfully ⛏️"
  };
}

// Export all functions
module.exports = {
  getBlockchainInfo,
  getProductBlockchainHistory,
  getShipmentBlockchainHistory,
  getUserBlockchainActivity,
  verifyProductOnBlockchain,
  verifyShipmentOnBlockchain,
  minePendingTransactions
};





