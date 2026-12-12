const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require('dotenv').config();

const express = require('express');
const cors = require("cors");
const connectDB = require("./config/db.js");
const userRoute = require("./route/userRoute.js");
const blogRoute = require("./route/blogRoute.js");
const productRoute = require("./route/productRoute.js");

const index = express();
index.use(cors());
index.use(express.json());
index.use("/api/users", userRoute);
index.use("/api/products", productRoute);
//home route
index.get('/', (req, res) => {
    res.send("welcome to my the weekend backend API" )
});
index.listen(process.env.PORT, () => {
    console.log(`server is running on port ${process.env.PORT}`);
});
// Routes
index.use("/api/products", productRoute);
index.use("/api/blogs", blogRoute);

//connect to mongodb
connectDB();

