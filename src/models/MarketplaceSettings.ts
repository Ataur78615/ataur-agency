import mongoose from "mongoose";

const MarketplaceSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: "global",
    },
    supportEmail: {
      type: String,
      default: "atauragency@gmail.com",
    },
    supportWhatsapp: {
      type: String,
      default: "7250570798",
    },
    defaultLicenseDisclosure: {
      type: String,
      default:
        "Suggested one-time lifetime software license price. Any optional hosting, domain, cloud storage, WhatsApp API, or external AI API usage charges are billed separately.",
    },
    bannerNotice: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.models.MarketplaceSettings ||
  mongoose.model("MarketplaceSettings", MarketplaceSettingsSchema);
