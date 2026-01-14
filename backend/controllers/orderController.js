const Order = require('../models/Order');
const Product = require('../models/Product');
const { calculateOrderAnalytics } = require('../utils/calculations');

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ orderNumber: 1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrderAnalytics = async (req, res, next) => {
  try {
    const orders = await Order.find();
    const products = await Product.find();

    // 🔥 Analytics ALWAYS recalculated using latest product data
    const analytics = orders.map(order =>
      calculateOrderAnalytics(order, products)
    );

    res.status(200).json({
      success: true,
      count: analytics.length,
      data: analytics
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params; // orderId like O2001

    const order = await Order.findOne({ orderId: id });

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.createOrder = async (req, res, next) => {
  try {
    const { orderId, orderNumber, sales, shipping, productLineItems } = req.body;

    if (!orderId || !orderNumber || sales === undefined || !Array.isArray(productLineItems)) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const order = await Order.create({
      orderId,
      orderNumber,
      sales,
      shipping: shipping || 0,
      productLineItems
    });

    res.status(201).json({
      success: true,
      message: 'Order created',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

exports.initializeData = async (req, res, next) => {
  try {
    const existingProducts = await Product.countDocuments();
    const existingOrders = await Order.countDocuments();

    if (existingProducts > 0 || existingOrders > 0) {
      return res.status(400).json({
        success: false,
        error: 'Data already exists'
      });
    }

    // ✅ YOUR EXISTING DATA — UNCHANGED
    // (Safe to keep as-is because productId is used everywhere)

    // ... same data you already had ...

    res.status(201).json({
      success: true,
      message: 'Data initialized'
    });
  } catch (error) {
    next(error);
  }
};
