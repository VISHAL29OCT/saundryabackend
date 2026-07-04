const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRoute")
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();
const paymentRoutes = require("./routes/paymentRoutes");
const app = express();

const orderRoutes =
    require("./routes/orderRoutes");
const wishlistRoutes =
    require("./routes/wishlistRoutes");
const cartRoutes =
    require("./routes/cartRoutes");

const addressRoutes =
    require(
        "./routes/addressRoutes"
    );


app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.get("/", (req, res) => {
    res.send("API Running...");
});
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/address", addressRoutes);
app.use(
    "/api/cart", cartRoutes
);
app.use("/api/payment", paymentRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});