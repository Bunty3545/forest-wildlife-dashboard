import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const email = "prashant.kumar.9417@gmail.com";

console.log("Connecting to DB...");
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("Connected to DB");
        const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true });
        if (user) {
            console.log(`✅ SUCCESS: User ${email} is now an ADMIN!`);
            console.log("Please Logout and Login again to see the changes.");
        } else {
            console.log(`❌ ERROR: User ${email} not found. Please register first.`);
        }
        process.exit();
    })
    .catch(err => {
        console.error("❌ DB Error:", err);
        process.exit(1);
    });
