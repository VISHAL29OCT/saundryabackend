const express = require("express");
const router = express.Router();

const protect = require(
  "../middleware/authMiddleware"
);

const {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQty
} = require(
  "../controllers/cartController"
);

router.get(
  "/",
  protect,
  getCart
);

router.post(
  "/",
  protect,
  addToCart
);

router.delete(
  "/:productId",
  protect,
  removeFromCart
);

router.put(
  "/:productId",
  protect,
  updateCartQty
);
module.exports = router;