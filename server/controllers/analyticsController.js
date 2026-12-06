const mongoose = require("mongoose");
const Product = require("../models/product");

const getRecommendations = async (req, res) => {
  const { category } = req.query;
  const filter = { isActive: true };
  let excludedProductId;
  let recommendedCategory = typeof category === "string" ? category.trim() : "";

  if (req.query.productId !== undefined) {
    if (!mongoose.isValidObjectId(req.query.productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    const product = await Product.findOne({ _id: req.query.productId, isActive: true });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    recommendedCategory = product.category;
    excludedProductId = product._id;
  }

  if (recommendedCategory) filter.category = recommendedCategory;
  if (excludedProductId) filter._id = { $ne: excludedProductId };

  const products = await Product.find(filter)
    .sort({ salesCount: -1, createdAt: -1 })
    .limit(8);
  return res.json({ recommendations: products, source: "catalog" });
};

module.exports = { getRecommendations };