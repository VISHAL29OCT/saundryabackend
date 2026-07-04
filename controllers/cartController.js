const User = require("../models/User");



const addToCart = async (req, res) => {
    try {
        const { productId, qty } = req.body;

        const user = await User.findById(
            req.user.id
        );

        const existingItem =
            user.cart.find(
                (item) =>
                    item.product.toString() ===
                    productId
            );

        if (existingItem) {
            existingItem.qty += qty;
        } else {
            user.cart.push({
                product: productId,
                qty,
            });
        }

        await user.save();

        res.status(200).json({
            message: "Added to cart",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getCart = async (req, res) => {
    try {
        const user =
            await User.findById(
                req.user.id
            ).populate(
                "cart.product"
            );

        res.status(200).json(
            user.cart
        );
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const removeFromCart = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.user.id
      );

    user.cart =
      user.cart.filter(
        (item) =>
          item.product.toString() !==
          req.params.productId
      );

    await user.save();

    res.status(200).json({
      message:
        "Item removed",
    });
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
      });
  }
};

const updateCartQty = async (
  req,
  res
) => {
  try {
    const { qty } = req.body;

    const user =
      await User.findById(
        req.user.id
      );

    const cartItem =
      user.cart.find(
        (item) =>
          item.product.toString() ===
          req.params.productId
      );

    if (!cartItem) {
      return res.status(404).json({
        message:
          "Item not found in cart",
      });
    }

    cartItem.qty = qty;

    await user.save();

    res.status(200).json({
      message:
        "Cart updated",
    });
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

module.exports = {
    addToCart,
    getCart,
    removeFromCart,
    updateCartQty
};