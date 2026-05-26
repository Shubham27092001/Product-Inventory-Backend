const mongoose = require('mongoose');
const productInventorySchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId, auto: true },
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  category: { type: String, required: true , enum: ['Electronics', 'Clothing', 'Home', 'Books', 'Toys']},
  price: { type: Number, required: true },
  stock_quantity: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ProductInventory = mongoose.model('ProductInventory', productInventorySchema);
module.exports = ProductInventory;