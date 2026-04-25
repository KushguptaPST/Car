import mongoose from "mongoose";
import dotenv from "dotenv";
import { insertDummyData } from "./controllers/adminControllers/masterCollectionController.js";
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to DB for seeding...");
    return insertDummyData();
  })
  .catch(err => console.error(err));
