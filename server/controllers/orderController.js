const mongoose = require("mongoose");
const Order = require("../models/order");
const Product = require("../models/product");

const isValidObjectId = (id) => mongoose.isValidObjectId(id);

const listOrders = async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { user: req.user.id };
  if (req.user.role === "admin" && typeof req.query.status === "string") {
    filter.status = req.query.status;
  }
  const orders = await Order.find(filter)
    .populate("user", "name email")
    .sort({ createdAt: -1 });
  return res.json({ orders });
};

const getOrder = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }
  const filter = { _id: req.params.id };
  if (req.user.role !== "admin") filter.user = req.user.id;

  const order = await Order.findOne(filter).populate("user", "name email");
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  return res.json({ order });
};

const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod = "cash_on_delivery" } = req.body;
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return res.status(400).json({ message: "Order must contain between 1 and 50 items" });
  }
  if (paymentMethod !== "cash_on_delivery") {
    return res.status(400).json({ message: "Unsupported payment method" });
  }

  const quantities = new Map();
  for (const item of items) {
    const quantity = Number(item?.quantity);
    if (!isValidObjectId(item?.productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
      return res.status(400).json({ message: "Each item needs a valid productId and quantity from 1 to 100" });
    }
    quantities.set(item.productId, (quantities.get(item.productId) || 0) + quantity);
  }

  const reservations = [];
  try {
    const orderItems = [];
    for (const [productId, quantity] of quantities) {
      const product = await Product.findOneAndUpdate(
        { _id: productId, isActive: true, stock: { $gte: quantity } },
        { $inc: { stock: -quantity, salesCount: quantity } },
        { new: true },
      );
      if (!product) {
        const exists = await Product.exists({ _id: productId, isActive: true });
        const error = new Error(exists ? "Insufficient product stock" : "Product not found");
        error.statusCode = exists ? 409 : 404;
        throw error;
      }

      reservations.push({ productId, quantity });
      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0] || "",
        quantity,
        unitPrice: product.price,
      });
    }

    const totalAmount = Math.round(
      orderItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0) * 100,
    ) / 100;
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount,
    });
    return res.status(201).json({ message: "Order placed", order });
  } catch (error) {
    await Promise.all(
      reservations.map(({ productId, quantity }) =>
        Product.updateOne(
          { _id: productId },
          { $inc: { stock: quantity, salesCount: -quantity } },
        ),
      ),
    );
    throw error;
  }
};

const updateOrderStatus = async (req, res) => {
  const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }
  if (!validStatuses.includes(req.body.status)) {
    return res.status(400).json({ message: "A valid order status is required" });
  }

  const currentOrder = await Order.findById(req.params.id);
  if (!currentOrder) {
    return res.status(404).json({ message: "Order not found" });
  }
  const transitions = {
    pending: ["processing", "cancelled"],
    processing: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
  };
  if (currentOrder.status === req.body.status) {
    return res.json({ message: "Order status unchanged", order: currentOrder });
  }
  if (!transitions[currentOrder.status].includes(req.body.status)) {
    return res.status(409).json({ message: `Cannot change order status from ${currentOrder.status} to ${req.body.status}` });
  }

  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, status: currentOrder.status },
    { $set: { status: req.body.status } },
    { new: true, runValidators: true },
  );
  if (!order) {
    return res.status(409).json({ message: "Order status changed; reload and try again" });
  }
  if (order.status === "cancelled") {
    await Promise.all(
      order.items.map((item) =>
        Product.updateOne(
          { _id: item.product },
          { $inc: { stock: item.quantity, salesCount: -item.quantity } },
        ),
      ),
    );
  }
  return res.json({ message: "Order status updated", order });
};

const deleteOrder = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }

  const filter = { _id: req.params.id };
  if (req.user.role !== "admin") {
    filter.user = req.user.id;
    filter.status = "pending";
  } else {
    filter.status = { $in: ["pending", "cancelled"] };
  }
  const order = await Order.findOneAndDelete(filter);
  if (!order) {
    return res.status(404).json({ message: "Pending or cancelled order not found" });
  }

  if (order.status === "pending") {
    await Promise.all(
      order.items.map((item) =>
        Product.updateOne(
          { _id: item.product },
          { $inc: { stock: item.quantity, salesCount: -item.quantity } },
        ),
      ),
    );
  }
  return res.status(204).end();
};

module.exports = { listOrders, getOrder, createOrder, updateOrderStatus, deleteOrder };