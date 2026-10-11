const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

// CUSTOMER ROUTES

router.post("/place-order", protect, orderController.placeOrder);

router.get("/my-orders", protect, orderController.getMyOrders);

// ADMIN ROUTES

router.get("/", protect, admin, orderController.getAllOrders);

router.get("/:id", protect, admin, orderController.getOrderById);

router.put("/:id/status", protect, admin, orderController.updateOrderStatus);

module.exports = router;
