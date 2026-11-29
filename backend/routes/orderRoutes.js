import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || !items.length || !shippingAddress?.trim())
      return res.status(400).json({ success: false, message: "Cart items and shipping address are required" });

    const orderItems = [];
    let total = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1)
        return res.status(400).json({ success: false, message: "Invalid product or quantity" });
      if (product.stock < quantity)
        return res.status(400).json({ success: false, message: `${product.name} is out of stock for requested quantity` });
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity });
      total += product.price * quantity;
    }
    for (const item of orderItems) await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    const order = await Order.create({ user: req.user._id, items: orderItems, total, shippingAddress });
    res.status(201).json({ success: true, message: "Order placed successfully", order });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
});

router.get("/my-orders", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

router.get("/", protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  const allowed = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ success: false, message: "Invalid status" });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ success: false, message: "Order not found" });
  res.json({ success: true, message: "Order status updated", order });
});

export default router;