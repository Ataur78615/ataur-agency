import type { Metadata } from "next";
import IndustryDetailTemplate from "@/components/templates/IndustryDetailTemplate";
import { INDUSTRIES_DATA } from "@/lib/agencyData";
import { SITE_URL, buildPageMetadata } from "@/lib/seo-config";

const industry = INDUSTRIES_DATA.find((i) => i.slug === "education")!;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Education Management System Automation (EMS) & Admission Flows",
    description:
      "Automate student admissions, WhatsApp brochure & fee reminders, attendance syncing, and parent notification workflows for schools and coaching institutes.",
    canonicalPath: "/industries/education",
    keywords: [
      "Education Management System Automation",
      "EMS Automation India",
      "School & Coaching Admission Automation",
      "Fee Reminder WhatsApp Automation",
    ],
    ogImage: `${SITE_URL}/og`,
  });
}

export default function EducationIndustryPage() {
  return <IndustryDetailTemplate industry={industry} />;
}
