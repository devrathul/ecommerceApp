const express = require("express");
const {
  getProfile,
  updateProfile,
  deleteProfile,
} = require("../controllers/userProfileController");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(requireAuth);
router.route("/me").get(getProfile).patch(updateProfile).delete(deleteProfile);

module.exports = router;