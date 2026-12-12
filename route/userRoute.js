const express = require("express");
const router = express.Router();
const { registerUser,getAllUsers, getUserById, loginUser } = require("../controller/userController.js");

//register user
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/", getAllUsers);
router.get("/user/:id", getUserById);

module.exports = router;
 