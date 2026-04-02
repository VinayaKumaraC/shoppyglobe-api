/**
 * Cart Controller (Protected)
 */

const Cart = require("../models/Cart");
const Product = require("../models/Product");

// ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "All fields required" });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = await Cart.create({
      user: req.user,
      product: productId,
      quantity
    });

    res.status(201).json(item);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE CART
exports.updateCart = async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    item.quantity = req.body.quantity || item.quantity;

    const updated = await item.save();

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE CART ITEM
exports.deleteCart = async (req, res) => {
  const item = await Cart.findById(req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Not found" });
  }

  await item.deleteOne();

  res.json({ message: "Item removed" });
};