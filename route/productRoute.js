const express = require("express");
const { createproduct, getproductById, updateproduct, deleteproduct } = require("../controller/productController.js");
const  protect  = require("../middleware/authmiddleware.js");
const router = express.Router();

router.post("/create", protect, createproduct);
router.get("/:id", getproductById);
router.put("/:id", protect, updateproduct);
router.delete("/:id", protect, deleteproduct);

module.exports = router;
