import mongoose from "mongoose";

const AppLicenseSchema = new mongoose.Schema(
  {
    licenseKey: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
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
    purchaseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AppPurchase",
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["active", "revoked", "refunded"],
      default: "active",
      index: true,
    },
    activatedAt: {
      type: Date,
      default: Date.now,
    },
    revokedReason: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

AppLicenseSchema.index({ userId: 1, appSlug: 1 });

export default mongoose.models.AppLicense ||
  mongoose.model("AppLicense", AppLicenseSchema);
