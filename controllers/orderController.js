const Order = require("../models/Order");
const User = require("../models/User");

const createOrder = async (
    req,
    res
) => {
    try {
        console.log("BODY:", req.body);
        console.log("USER:", req.user);
        const {
            products,
            address,
            totalPrice,
            shippingCharge,
            paymentMethod,
        } = req.body;

        const order =
            await Order.create({
                user: req.user.id,
                products,
                address,
                totalPrice,
                shippingCharge,
                paymentMethod,
            });

        await User.findByIdAndUpdate(
            req.user.id,
            {
                cart: [],
            }
        )

        res.status(201).json({
            message:
                "Order placed successfully",
            order,
        });
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};


const getMyOrders = async (
    req,
    res
) => {
    try {
        const orders =
            await Order.find({
                user: req.user.id,
            }).sort({
                createdAt: -1,
            });

        res.status(200).json(
            orders
        );
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};


module.exports = {
    createOrder,
    getMyOrders,
};