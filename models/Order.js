const mongoose = require("mongoose");

const orderSchema =
    new mongoose.Schema(
        {
            user: {
                type:
                    mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
            },

            products: [
                {
                    productId: Number,
                    name: String,
                    image: String,
                    price: Number,
                    qty: Number,
                },
            ],

            address: {
                name: String,
                phone: String,
                pincode: String,
                landmark: String,
            },

            totalPrice: Number,
            shippingCharge: Number,
            paymentMethod: String,

        
            status: {
                type: String,
                default: "Placed",
            },
        },
        {
            timestamps: true,
        }
    );

module.exports =
    mongoose.model(
        "Order",
        orderSchema
    );