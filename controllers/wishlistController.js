const User = require("../models/User");

const addToWishlist = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(req.user.id);

    const productId =
      req.params.productId;

    if (
      !user.wishlist.includes(
        productId
      )
    ) {
      user.wishlist.push(
        productId
      );

      await user.save();
    }

    res.status(200).json({
      message:
        "Added to wishlist",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getWishlist = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user.id
      ).populate("wishlist");

    res.status(200).json(
      user.wishlist
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const removeFromWishlist =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.user.id
        );

      user.wishlist =
        user.wishlist.filter(
          (id) =>
            id.toString() !==
            req.params.productId
        );

      await user.save();

      res.status(200).json({
        message:
          "Removed from wishlist",
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

module.exports = {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
};