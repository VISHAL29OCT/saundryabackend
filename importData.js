const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Product = require("./models/Product");
const products = require("./data/products");

dotenv.config();

mongoose.connect(
  process.env.MONGO_URI
);

const importData = async () => {
  try {
    await Product.deleteMany();

    const updatedProducts =
      products.map((item) => ({
        ...item,
        price: Number(
          item.price
            .replace("₹", "")
            .replace(",", "")
            .trim()
        ),
      }));

    await Product.insertMany(
      updatedProducts
    );

    console.log(
      "Products Imported"
    );

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

importData();