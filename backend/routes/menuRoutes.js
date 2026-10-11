const express = require("express");
const router = express.Router();

const controller = require("../controllers/menuController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// Create Menu Item (Admin Only)
router.post("/", protect, admin, controller.createMenuItem);

// Get All Menu Items (Public)
router.get("/", controller.getAllMenuItems);

// Get Menu Item By ID (Public)
router.get("/:id", controller.getMenuItemById);

// Update Menu Item (Admin Only)
router.put("/:id", protect, admin, controller.updateMenuItem);

// Delete Menu Item (Admin Only)
router.delete("/:id", protect, admin, controller.deleteMenuItem);

module.exports = router;
