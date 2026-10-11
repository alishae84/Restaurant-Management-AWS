const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Get all users
router.get("/", protect, admin, userController.getAllUsers);

// Update user role
router.put("/:id", protect, admin, userController.updateUserRole);

// Delete user
router.delete("/:id", protect, admin, userController.deleteUser);

module.exports = router;
