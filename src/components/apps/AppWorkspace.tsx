"use client";

import QRStudioApp from "./modules/QRStudioApp";
import SmartCalculatorApp from "./modules/SmartCalculatorApp";
import InvoiceMakerApp from "./modules/InvoiceMakerApp";
import ExpenseTrackerApp from "./modules/ExpenseTrackerApp";
import PDFToolsApp from "./modules/PDFToolsApp";
import DailyReminderApp from "./modules/DailyReminderApp";
import DigitalCardApp from "./modules/DigitalCardApp";
import GPSCameraApp from "./modules/GPSCameraApp";
import AIHealthTrackerApp from "./modules/AIHealthTrackerApp";
import NotesTodoApp from "./modules/NotesTodoApp";

interface AppWorkspaceProps {
  slug: string;
  isLicensed: boolean;
  onRequestPurchase?: () => void;
}

export default function AppWorkspace({
  slug,
  isLicensed,
  onRequestPurchase,
}: AppWorkspaceProps) {
  switch (slug) {
    case "qr-studio":
      return <QRStudioApp isLicensed={isLicensed} onRequestPurchase={onRequestPurchase} />;
    case "smart-calculator":
      return <SmartCalculatorApp isLicensed={isLicensed} />;
    case "invoice-maker":
      return <InvoiceMakerApp isLicensed={isLicensed} />;
    case "expense-tracker":
      return <ExpenseTrackerApp isLicensed={isLicensed} />;
    case "pdf-tools":
      return <PDFToolsApp isLicensed={isLicensed} />;
    case "daily-reminder":
      return <DailyReminderApp isLicensed={isLicensed} />;
    case "digital-card":
      return <DigitalCardApp isLicensed={isLicensed} onRequestPurchase={onRequestPurchase} />;
    case "gps-camera":
      return <GPSCameraApp isLicensed={isLicensed} />;
    case "ai-health-tracker":
      return <AIHealthTrackerApp isLicensed={isLicensed} />;
    case "notes":
      return <NotesTodoApp isLicensed={isLicensed} />;
    default:
      return (
        <div className="p-8 text-center text-sm text-gray-500">
          App module not found.
        </div>
      );
  }
}
