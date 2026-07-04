const User = require("../models/User");

const addAddress = async (
    req,
    res
) => {
    try {
        const user =
            await User.findById(
                req.user.id
            );

        if (user.addresses.length === 0) {
            req.body.isDefault = true;
        }
        user.addresses.push(req.body);
        await user.save();

        res.status(201).json({
            message:
                "Address added",
        });
    } catch (error) {
        res.status(500).json({
            message:
                error.message,
        });
    }
};

const getAddresses =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user.id
                );

            res.status(200).json(
                user.addresses
            );
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };


const setDefaultAddress =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user.id
                );

            user.addresses.forEach(
                (address) => {
                    address.isDefault =
                        false;
                }
            );

            const address =
                user.addresses.id(
                    req.params.addressId
                );

            if (!address) {
                return res.status(404).json({
                    message:
                        "Address not found",
                });
            }

            address.isDefault = true;

            await user.save();

            res.status(200).json({
                message:
                    "Default address updated",
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

const deleteAddress =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user.id
                );

            user.addresses =
                user.addresses.filter(
                    (address) =>
                        address._id.toString() !==
                        req.params.addressId
                );

            await user.save();

            res.json({
                message:
                    "Address deleted",
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

const updateAddress =
    async (req, res) => {
        try {
            const user =
                await User.findById(
                    req.user.id
                );

            const address =
                user.addresses.id(
                    req.params.addressId
                );

            if (!address) {
                return res.status(404).json({
                    message:
                        "Address not found",
                });
            }

            Object.assign(
                address,
                req.body
            );

            await user.save();

            res.json({
                message:
                    "Address updated",
            });
        } catch (error) {
            res.status(500).json({
                message:
                    error.message,
            });
        }
    };

module.exports = {
    addAddress,
    getAddresses,
    setDefaultAddress,
    deleteAddress,
    updateAddress
};