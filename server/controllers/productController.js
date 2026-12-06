const mongoose = require("mongoose");
const Product = require("../models/product");

const allowedSorts = {
  newest: { createdAt: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  name_asc: { name: 1 },
  popular: { salesCount: -1, createdAt: -1 },
};

const listProducts = async (req, res) => {
  const requestedPage = req.query.page === undefined ? 1 : Number(req.query.page);
  const requestedLimit = req.query.limit === undefined ? 12 : Number(req.query.limit);
  if (
    !Number.isInteger(requestedPage) ||
    !Number.isInteger(requestedLimit) ||
    requestedPage < 1 ||
    requestedLimit < 1
  ) {
    return res.status(400).json({ message: "Page and limit must be positive integers" });
  }
  const page = requestedPage;
  const limit = Math.min(requestedLimit, 100);

  const filter = { isActive: true };
  if (typeof req.query.category === "string" && req.query.category.trim()) {
    filter.category = req.query.category.trim();
  }
  if (typeof req.query.search === "string" && req.query.search.trim()) {
    const escapedSearch = req.query.search.trim().slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { name: { $regex: escapedSearch, $options: "i" } },
      { description: { $regex: escapedSearch, $options: "i" } },
      { category: { $regex: escapedSearch, $options: "i" } },
    ];
  }
  if (req.query.minPrice !== undefined || req.query.maxPrice !== undefined) {
    const minPrice = req.query.minPrice === undefined ? 0 : Number(req.query.minPrice);
    const maxPrice = req.query.maxPrice === undefined ? Number.MAX_VALUE : Number(req.query.maxPrice);
    if (!Number.isFinite(minPrice) || !Number.isFinite(maxPrice) || minPrice < 0 || maxPrice < minPrice) {
      return res.status(400).json({ message: "Price range is invalid" });
    }
    filter.price = { $gte: minPrice, $lte: maxPrice };
  }

  const sort = allowedSorts[req.query.sort] || allowedSorts.newest;
  const [products, total] = await Promise.all([
    Product.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter),
  ]);
  return res.json({
    products,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
};

const getProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  const product = await Product.findOne({ _id: req.params.id, isActive: true });
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  return res.json({ product });
};

const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  return res.status(201).json({ message: "Product created", product });
};

const updateProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  const allowedFields = ["name", "description", "price", "category", "images", "stock", "isActive"];
  const updates = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) updates[field] = req.body[field];
  }
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one product field to update" });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, { $set: updates }, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  return res.json({ message: "Product updated", product });
};

const deleteProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { $set: { isActive: false } },
    { new: true },
  );
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  return res.json({ message: "Product archived", product });
};

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };