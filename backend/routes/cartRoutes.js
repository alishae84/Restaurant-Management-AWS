const express = require("express");
const router = express.Router();

const controller = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

router.post("/add", protect, controller.addToCart);

router.get("/", protect, controller.getCart);

router.put("/update", protect, controller.updateQuantity);

router.delete("/remove", protect, controller.removeItem);

router.delete("/clear", protect, controller.clearCart);

module.exports = router;
