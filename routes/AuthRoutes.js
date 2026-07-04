const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

router.get("/", (req, res) => {
  res.send("Auth Route Working");
});

router.get("/profile", protect, (req, res) => {
  res.json({
    messsage: "Protected Route",
    user: req.user,
  })
})
const {
  signup, login, getMe, updateProfile ,addToWishlist ,getWishlist ,removeWishlist
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", protect, getMe);
router.put("/me", protect, updateProfile);
router.post("/wishlist", protect,addToWishlist);
router.get("/wishlist", protect,getWishlist);
router.delete("/wishlist/:productId", protect,removeWishlist);

module.exports = router;