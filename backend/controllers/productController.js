const Product = require('../models/Product');

exports.getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 });
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params; // this is P1001

    const product = await Product.findOne({ productId: id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { productId, title, category, unitPrice, cogs } = req.body;

    if (!productId || !title || !category || unitPrice === undefined || cogs === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    if (isNaN(unitPrice) || unitPrice <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Unit price must be > 0'
      });
    }

    if (isNaN(cogs) || cogs <= 0) {
      return res.status(400).json({
        success: false,
        error: 'COGS must be > 0'
      });
    }

    const existingProduct = await Product.findOne({ productId });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        error: 'Product ID already exists'
      });
    }

    const product = await Product.create({
      productId,
      title,
      category,
      unitPrice: parseFloat(unitPrice),
      cogs: parseFloat(cogs)
    });

    res.status(201).json({
      success: true,
      message: 'Product created',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params; // P1001
    const { title, category, unitPrice, cogs } = req.body;

    if (unitPrice !== undefined && (isNaN(unitPrice) || unitPrice <= 0)) {
      return res.status(400).json({
        success: false,
        error: 'Unit price must be > 0'
      });
    }

    if (cogs !== undefined && (isNaN(cogs) || cogs <= 0)) {
      return res.status(400).json({
        success: false,
        error: 'COGS must be > 0'
      });
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (category !== undefined) updateData.category = category;
    if (unitPrice !== undefined) updateData.unitPrice = parseFloat(unitPrice);
    if (cogs !== undefined) updateData.cogs = parseFloat(cogs);

    const product = await Product.findOneAndUpdate(
      { productId: id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params; // P1001

    const product = await Product.findOneAndDelete({ productId: id });

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted'
    });
  } catch (error) {
    next(error);
  }
};
