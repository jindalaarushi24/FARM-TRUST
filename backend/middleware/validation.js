// middleware/validation.js
const Joi = require('joi');

// User validation schemas
const registerValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('farmer', 'distributor', 'retailer', 'consumer').required(),
    businessName: Joi.when('role', {
      is: Joi.valid('farmer', 'distributor', 'retailer'),
      then: Joi.string().min(2).max(100).required(),
      otherwise: Joi.string().allow('').optional()
    }),
    address: Joi.object({
      street: Joi.string().allow(''),
      city: Joi.string().allow(''),
      state: Joi.string().allow(''),
      zipCode: Joi.string().allow(''),
      country: Joi.string().allow('')
    }).optional(),
    phone: Joi.string().pattern(/^\+?[\d\s-()]{10,}$/).optional()
  });

  return schema.validate(data);
};

const loginValidation = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });

  return schema.validate(data);
};

// Product validation schemas
const productValidation = (data) => {
  const schema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    category: Joi.string().valid('vegetables', 'fruits', 'dairy', 'grains', 'meat', 'poultry').required(),
    batchNumber: Joi.string().min(2).max(50).required(),
    harvestDate: Joi.date().required(),
    expiryDate: Joi.date().optional(),
    qualityGrade: Joi.string().min(1).max(50).required(),
    description: Joi.string().max(500).allow('')
  });

  return schema.validate(data);
};

// Shipment validation schemas
const shipmentValidation = (data) => {
  const schema = Joi.object({
    products: Joi.array().items(
      Joi.object({
        product: Joi.string().hex().length(24).required(),
        quantity: Joi.number().integer().min(1).required()
      })
    ).min(1).required(),
    farmer: Joi.string().hex().length(24).required(),
    retailer: Joi.string().hex().length(24).required(),
    route: Joi.array().items(
      Joi.object({
        location: Joi.string().min(2).max(100).required(),
        address: Joi.string().allow(''),
        contact: Joi.string().allow(''),
        scheduledTime: Joi.date().optional()
      })
    ).min(2).required(),
    estimatedDelivery: Joi.date().required(),
    notes: Joi.string().max(500).allow('')
  });

  return schema.validate(data);
};

const shipmentStatusValidation = (data) => {
  const schema = Joi.object({
    status: Joi.string().valid('scheduled', 'picked_up', 'in_transit', 'delivered', 'cancelled').optional(),
    currentLocation: Joi.object({
      latitude: Joi.number().min(-90).max(90).optional(),
      longitude: Joi.number().min(-180).max(180).optional(),
      address: Joi.string().optional()
    }).optional(),
    temperature: Joi.number().min(-50).max(50).optional()
  });

  return schema.validate(data);
};

// Scan validation schemas
const scanValidation = (data) => {
  const schema = Joi.object({
    qrCode: Joi.string().optional(),
    manualEntry: Joi.string().optional(),
    location: Joi.object({
      latitude: Joi.number().min(-90).max(90).optional(),
      longitude: Joi.number().min(-180).max(180).optional(),
      address: Joi.string().optional()
    }).optional(),
    notes: Joi.string().max(500).allow('')
  }).or('qrCode', 'manualEntry'); // At least one of qrCode or manualEntry is required

  return schema.validate(data);
};

const distributorScanValidation = (data) => {
  const schema = Joi.object({
    qrCode: Joi.string().required(),
    shipmentId: Joi.string().hex().length(24).required(),
    notes: Joi.string().max(500).allow(''),
    location: Joi.object({
      latitude: Joi.number().min(-90).max(90).optional(),
      longitude: Joi.number().min(-180).max(180).optional(),
      address: Joi.string().optional()
    }).optional()
  });

  return schema.validate(data);
};

// Quality check validation
const qualityCheckValidation = (data) => {
  const schema = Joi.object({
    productId: Joi.string().hex().length(24).required(),
    qualityRating: Joi.number().min(1).max(5).required(),
    qualityNotes: Joi.string().max(500).allow(''),
    approve: Joi.boolean().required()
  });

  return schema.validate(data);
};

// Inventory validation
const inventoryUpdateValidation = (data) => {
  const schema = Joi.object({
    quantity: Joi.number().integer().min(0).optional(),
    lowStockAlert: Joi.number().integer().min(1).optional()
  });

  return schema.validate(data);
};

// Consumer validation
const consumerScanValidation = (data) => {
  const schema = Joi.object({
    qrCode: Joi.string().required(),
    location: Joi.object({
      latitude: Joi.number().min(-90).max(90).optional(),
      longitude: Joi.number().min(-180).max(180).optional(),
      address: Joi.string().optional()
    }).optional()
  });

  return schema.validate(data);
};

const searchValidation = (data) => {
  const schema = Joi.object({
    query: Joi.string().min(1).max(100).required()
  });

  return schema.validate(data);
};

// Validation middleware functions
const validateRegister = (req, res, next) => {
  const { error } = registerValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { error } = loginValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateProduct = (req, res, next) => {
  const { error } = productValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateShipment = (req, res, next) => {
  const { error } = shipmentValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateShipmentStatus = (req, res, next) => {
  const { error } = shipmentStatusValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateScan = (req, res, next) => {
  const { error } = scanValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateDistributorScan = (req, res, next) => {
  const { error } = distributorScanValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateQualityCheck = (req, res, next) => {
  const { error } = qualityCheckValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateInventoryUpdate = (req, res, next) => {
  const { error } = inventoryUpdateValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateConsumerScan = (req, res, next) => {
  const { error } = consumerScanValidation(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

const validateSearch = (req, res, next) => {
  const { error } = searchValidation(req.query);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

// ObjectId validation middleware
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  if (!id.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: 'Invalid ID format' });
  }
  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateProduct,
  validateShipment,
  validateShipmentStatus,
  validateScan,
  validateDistributorScan,
  validateQualityCheck,
  validateInventoryUpdate,
  validateConsumerScan,
  validateSearch,
  validateObjectId
};