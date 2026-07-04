const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: Number,
    img: String,
    hoverimg: String,
    name: String,
    price: Number,
    latestCategory: String,
    type: String,
    bestseller: Boolean,
    necklace: Boolean,
    earring: Boolean,
    bags: Boolean,
  },
  {
    timestamps: true,
    strict: false
  }
);

module.exports = mongoose.model(
  "Product",
  productSchema
);