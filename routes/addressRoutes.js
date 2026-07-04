const express =
    require("express");

const router =
    express.Router();

const protect =
    require(
        "../middleware/authMiddleware"
    );

const {
    addAddress,
    getAddresses,
    setDefaultAddress,
    deleteAddress,
    updateAddress
} = require(
    "../controllers/addressController"
);

router.post(
    "/",
    protect,
    addAddress
);

router.get(
    "/",
    protect,
    getAddresses
);

router.put(
    "/default/:addressId",
    protect,
    setDefaultAddress
);

router.delete(
    "/:addressId",
    protect,
    deleteAddress
);

router.put(
    "/:addressId",
    protect,
    updateAddress
);

module.exports = router;