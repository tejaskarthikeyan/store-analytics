const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    orderNumber: { type: Number, required: true, unique: true },
    sales: { type: Number, required: true },
    shipping: { type: Number, required: true, default: 0 },
    productLineItems: [
      {
        productId: { type: String, required: true },
        Quantity: { type: Number, required: true, min: 1 },
        discounts: { type: Number, required: true, default: 0 },
        taxes: { type: Number, required: true, default: 0 }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
