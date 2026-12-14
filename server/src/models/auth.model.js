import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
        type: String,
        enum: ["employee", "agent", "admin"],
        default: "employee",
    },
    password: {
      type: String,
      required: true,
      select: false, // Exclude password from query results by default
    },
  },
  { timestamps: true },
);

export default mongoose.model('User', userSchema);