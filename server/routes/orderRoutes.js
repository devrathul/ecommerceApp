const express = require("express");
const {
  listOrders,
  getOrder,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");
const { requireAuth, requireAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.route("/").get(listOrders).post(createOrder);
router.get("/:id", getOrder);
router.patch("/:id/status", requireAdmin, updateOrderStatus);
router.delete("/:id", deleteOrder);

module.exports = router;