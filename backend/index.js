import e from "express";
import { configDotenv } from "dotenv";
import mongoose from "mongoose";

import noteRoutes from "./routes/note.route.js";
import cors from "cors";

configDotenv();
const app = e();
const port = process.env.PORT || 4002;

// //database connection code
// try {
//    mongoose.connect(process.env.MONGO_URL)
//    console.log("connected to mongodb")
// } catch (error) {
//     console.log("there is an error",error)
// }

const connectDB = async () => {
  try {
    console.log("Mongo URL configured:", !!process.env.MONGO_URL);
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:");
    console.error(error.message);
  }
};

connectDB();

//routing middleware
app.use(e.json());
app.use(
  cors({
    origin: "*",
  }),
);
app.use("/api/v1/noteapp", noteRoutes);

app.listen(port, () => {
  console.log(`app is listening ${port}`);
});
