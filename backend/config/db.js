import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("mongodb connected\n");
  } catch (error) {
    console.error(`errorrrr ${error.message}`);
    process.exit(1);
  }
};
