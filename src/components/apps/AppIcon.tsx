"use client";

import {
  QrCode,
  Calculator,
  FileSpreadsheet,
  Wallet,
  FileText,
  BellRing,
  Contact2,
  MapPin,
  HeartPulse,
  StickyNote,
  Sparkles,
} from "lucide-react";

interface AppIconProps {
  iconName: string;
  gradient?: string;
  size?: "sm" | "md" | "lg";
}

export default function AppIcon({
  iconName,
  gradient = "from-blue-600 to-indigo-600",
  size = "md",
}: AppIconProps) {
  const boxSize =
    size === "sm"
      ? "w-10 h-10 rounded-xl"
      : size === "lg"
        ? "w-16 h-16 rounded-2xl"
        : "w-12 h-12 rounded-2xl";

  const iconSize = size === "sm" ? 20 : size === "lg" ? 30 : 24;

  const renderIcon = () => {
    switch (iconName) {
      case "QrCode":
        return <QrCode size={iconSize} />;
      case "Calculator":
        return <Calculator size={iconSize} />;
      case "FileSpreadsheet":
        return <FileSpreadsheet size={iconSize} />;
      case "Wallet":
        return <Wallet size={iconSize} />;
      case "FileText":
        return <FileText size={iconSize} />;
      case "BellRing":
        return <BellRing size={iconSize} />;
      case "Contact2":
        return <Contact2 size={iconSize} />;
      case "MapPin":
        return <MapPin size={iconSize} />;
      case "HeartPulse":
        return <HeartPulse size={iconSize} />;
      case "StickyNote":
        return <StickyNote size={iconSize} />;
      default:
        return <Sparkles size={iconSize} />;
    }
  };

  return (
    <div
      className={`${boxSize} bg-gradient-to-br ${gradient} text-white flex items-center justify-center shadow-lg shrink-0`}
    >
      {renderIcon()}
    </div>
  );
}
