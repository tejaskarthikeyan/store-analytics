const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^P\d+$/, 'Product ID must start with P (e.g., P1001)'],
      index: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    unitPrice: {
      type: Number,
      required: true,
      min: [0.01, 'Price must be > 0']
    },
    cogs: {
      type: Number,
      required: true,
      min: [0.01, 'COGS must be > 0']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Product', productSchema);
