import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from 'url';
import path from 'path';
import User from "./models/userModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    try {
      await User.deleteOne({ email: "vender12@gmail.com" });
    } catch (error) {}
    mongoose.disconnect();
  });
