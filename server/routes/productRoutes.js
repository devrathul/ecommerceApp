const express = require("express");
const {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { requireAuth, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/").get(listProducts).post(requireAuth, requireAdmin, createProduct);
router
  .route("/:id")
  .get(getProduct)
  .patch(requireAuth, requireAdmin, updateProduct)
  .delete(requireAuth, requireAdmin, deleteProduct);

module.exports = router;