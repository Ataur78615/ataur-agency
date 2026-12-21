import mongoose from "mongoose";

const UserAppDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    appSlug: {
      type: String,
      required: true,
      index: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

UserAppDataSchema.index({ userId: 1, appSlug: 1 }, { unique: true });

export default mongoose.models.UserAppData ||
  mongoose.model("UserAppData", UserAppDataSchema);
