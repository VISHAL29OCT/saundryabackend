const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Product = require("./models/Product");
const products = require("./data/products");

dotenv.config();

mongoose.connect(
    process.env.MONGO_URI
);

const syncData = async () => {
    try {

        for (const item of products) {

            const updatedItem = {
                ...item,
                price:
                    typeof item.price ===
                        "string"
                        ? Number(
                            item.price
                                .replace("₹", "")
                                .replace(",", "")
                                .replace(".00", "")
                                .trim()
                        )
                        : item.price,
            };

            await Product.updateOne(
                { id: item.id },
                {
                    $set: updatedItem,
                }
            );



        }
        console.log(
            "Products Synced Successfully"
        );

        process.exit();
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

syncData();