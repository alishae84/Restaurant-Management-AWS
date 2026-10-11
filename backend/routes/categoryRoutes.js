const express = require("express");
const router = express.Router();

const controller = require("../controllers/categoryController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Create Category (Admin Only)
router.post("/", protect, admin, controller.createCategory);

// Get All Categories (Public)
router.get("/", controller.getAllCategories);

// Get Category By ID (Public)
router.get("/:id", controller.getCategoryById);

// Update Category (Admin Only)
router.put("/:id", protect, admin, controller.updateCategory);

// Delete Category (Admin Only)
router.delete("/:id", protect, admin, controller.deleteCategory);

module.exports = router;
