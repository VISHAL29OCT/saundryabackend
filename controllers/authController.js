const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Account created successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(
      req.user.id
    ).select("-password");

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProfile = async (
  req, res
) => {
  try {
    console.log("BODY:", req.body);
    console.log("USER:", req.user);
    const {
      phone, gender, country, birthday
    } = req.body;

    const user = await User.findByIdAndUpdate(req.user.id,
      {
        phone, gender, country, birthday
      }, {
      new: true,
    }
    ).select("-password")
    console.log(
      "UPDATED USER:",
      user
    );


    res.status(200).json({
      message: "updated successfully",
      user,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
};

const addToWishlist = async (
  req,
  res
) => {
  try {
    const { productId } = req.body;

    const user =
      await User.findById(req.user.id);

    if (
      user.wishlist.includes(
        productId
      )
    ) {
      return res.status(400).json({
        message:
          "Already in wishlist",
      });
    }

    user.wishlist.push(productId);

    await user.save();

    res.status(200).json({
      message:
        "Added to wishlist",
      wishlist: user.wishlist,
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
      await User.findById(req.user.id);

    res.status(200).json(
      user.wishlist
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const removeWishlist =
  async (req, res) => {
    try {
      const { productId } =
        req.params;

      const user =
        await User.findById(
          req.user.id
        );

      user.wishlist =
        user.wishlist.filter(
          (id) =>
            id !== productId
        );

      await user.save();

      res.status(200).json({
        message:
          "Removed from wishlist",
        wishlist:
          user.wishlist,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

module.exports = {
  signup,
  login,
  getMe,
  updateProfile,
  addToWishlist,
  removeWishlist,
  getWishlist
};