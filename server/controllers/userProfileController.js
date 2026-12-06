const bcrypt = require("bcryptjs");
const User = require("../models/user");
const { publicUser } = require("./authenticationController");

const getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json({ user: publicUser(user) });
};

const updateProfile = async (req, res) => {
  const allowedFields = ["name", "phone", "address"];
  const updates = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one profile field to update" });
  }
  if (updates.name !== undefined && (typeof updates.name !== "string" || !updates.name.trim())) {
    return res.status(400).json({ message: "Name must be a non-empty string" });
  }
  if (updates.phone !== undefined && typeof updates.phone !== "string") {
    return res.status(400).json({ message: "Phone must be a string" });
  }
  if (updates.address !== undefined) {
    if (!updates.address || typeof updates.address !== "object" || Array.isArray(updates.address)) {
      return res.status(400).json({ message: "Address must be an object" });
    }
    const addressFields = ["street", "city", "state", "postalCode", "country"];
    for (const field of addressFields) {
      if (Object.prototype.hasOwnProperty.call(updates.address, field)) {
        updates[`address.${field}`] = updates.address[field];
      }
    }
    delete updates.address;
  }
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "Provide at least one supported profile field to update" });
  }

  if (updates.name) updates.name = updates.name.trim();
  const user = await User.findByIdAndUpdate(req.user.id, { $set: updates }, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json({ message: "Profile updated", user: publicUser(user) });
};

const deleteProfile = async (req, res) => {
  const { password } = req.body;
  if (typeof password !== "string" || !password) {
    return res.status(400).json({ message: "Password is required to delete your account" });
  }

  const user = await User.findById(req.user.id).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid password" });
  }

  await user.deleteOne();
  return res.status(204).end();
};

module.exports = { getProfile, updateProfile, deleteProfile };