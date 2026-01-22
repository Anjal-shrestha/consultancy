import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
    maxlength: [60, "Name cannot be more than 60 characters"],
  },
  email: {
    type: String,
    required: [true, "Please provide an email"],
    unique: true, // This ensures no duplicate emails
  },
  password: {
    type: String,
    select: false, // Don't return password by default in queries
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  image: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// This check is important for Next.js hot reloading
// If the model already exists, use it. If not, create it.
export default mongoose.models.User || mongoose.model("User", UserSchema);