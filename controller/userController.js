const User = require("../model/userModel.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password, address, phonenumber } = req.body;

    // Check required fields
    if (!name || !email || !password || !address || !phonenumber) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    // Check if email exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Check if phone number exists
    const existphonenumber = await User.findOne({ phonenumber });

    if (existphonenumber) {
      return res.status(400).json({
        message: "Phone number already exists",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      address,
      phonenumber,
    });
    await user.save();
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
      phonenumber: user.phonenumber,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// login user
const loginUser = async (req, res) => {
  try {
    const {email, password} = req.body; 
  
// check required fields
if (!email || !password) {
  return res.status(400).json({
    massage: "please fill all fields",
  });
}
// check if user exists
const user = await User.findOne({email}).select("+password");
if (!user) {
  return res.status(400).json({
    massage: "Invalid credentials",
  });
}
// check password
const isMatch = await
bcrypt.compare(password,user.password);

if (!isMatch) {
  return res.status(400).json({
    massage: "invalid credentials",

  });
}
res.status(200) .json({
  _id: user._id,
  name: user.name,
  email: user.email,
  phonenumber: user.phonenumber,
  token: generateToken (user._id),
});
} catch (error) {
  res.status(500) .json({
    massage: error.massage,
  });
}
};
// get all users
const getAllUsers = async (req, res) => {
try {
  const users = await User.find();
  res.status(200).json(users);
} catch (error) {
  res.status(500).json({
    massage: error.massage,
  });
}

}
// get user by id
const getUserById = async (req, res) =>{
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    }); 
  }
}


// Export controller
module.exports = { registerUser, loginUser,getAllUsers, getUserById }