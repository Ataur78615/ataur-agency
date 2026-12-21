import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      trim: true,
      lowercase: true,
      maxlength: [120, "Email cannot exceed 120 characters"],
    },
    whatsapp: {
      type: String,
      trim: true,
      default: "",
      maxlength: 30,
    },
    country: {
      type: String,
      trim: true,
      default: "India",
      maxlength: 60,
    },
    company: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    service: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    budget: {
      type: String,
      trim: true,
      default: "",
      maxlength: 80,
    },
    timeline: {
      type: String,
      trim: true,
      default: "",
      maxlength: 80,
    },
    message: {
      type: String,
      required: [true, "Please provide a project description"],
      trim: true,
      maxlength: [2500, "Message cannot exceed 2500 characters"],
    },
    consent: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Contact ||
  mongoose.model("Contact", ContactSchema);
