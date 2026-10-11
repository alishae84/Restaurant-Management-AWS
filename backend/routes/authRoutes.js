const express = require("express");
const router = express.Router();

const controller = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Public Routes
router.post("/register", controller.registerUser);

router.post("/login", controller.loginUser);

// Admin Only
router.get("/users", protect, admin, controller.getAllUsers);

module.exports = router;
