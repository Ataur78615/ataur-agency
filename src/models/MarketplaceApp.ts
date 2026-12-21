import mongoose from "mongoose";

const ScreenshotSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    caption: { type: String, required: true },
    previewType: { type: String, required: true },
    imageUrl: { type: String, default: "" },
  },
  { _id: false }
);

const PermissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    reason: { type: String, required: true },
  },
  { _id: false }
);

const FaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
  },
  { _id: false }
);

const MarketplaceAppSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Productivity",
        "Finance & Billing",
        "Utilities",
        "Marketing & Identity",
        "Health & Field",
      ],
    },
    price: { type: Number, required: true, min: 1 },
    originalPrice: { type: Number, required: true, min: 1 },
    iconName: { type: String, required: true },
    accentGradient: { type: String, required: true },
    accentColor: { type: String, required: true },
    badge: { type: String, default: "" },
    features: { type: [String], default: [] },
    demoHighlights: { type: [String], default: [] },
    screenshots: { type: [ScreenshotSchema], default: [] },
    requiresPermissions: { type: [PermissionSchema], default: [] },
    thirdPartyDisclosure: { type: String, required: true },
    faqs: { type: [FaqSchema], default: [] },
    sortOrder: { type: Number, default: 10 },
    isEnabled: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.MarketplaceApp ||
  mongoose.model("MarketplaceApp", MarketplaceAppSchema);
