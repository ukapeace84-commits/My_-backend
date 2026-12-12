const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        (await mongoose.connect(process.env.MONGO_URL),
    console.log("MonogoDB connected to peace's sever"));
    }catch (error) {
        console.log("error connecting to MongoDB:", error);
        process.exit(1);
        
    }
};
module.exports = connectDB;
