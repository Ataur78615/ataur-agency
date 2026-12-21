import { notFound } from "next/navigation";
import connectToDatabase from "@/lib/mongodb";
import DigitalCard from "@/models/DigitalCard";
import { Phone, MessageCircle, Mail, Globe, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PublicDigitalCardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connectToDatabase();
  const card: any = await DigitalCard.findOne({ slug, isPublished: true }).lean();

  if (!card) {
    notFound();
  }

  const cleanWa = String(card.whatsapp || "").replace(/\D/g, "");

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[2.5rem] overflow-hidden bg-white dark:bg-gray-900 shadow-2xl border border-white/10">
        <div
          className="p-8 text-white text-center"
          style={{ backgroundColor: card.accentColor || "#7c3aed" }}
        >
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur mx-auto mb-4 flex items-center justify-center overflow-hidden border-2 border-white/40">
            {card.logoDataUrl ? (
              <img
                src={card.logoDataUrl}
                alt={card.businessName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl font-black">
                {String(card.businessName).slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-black">{card.businessName}</h1>
          <p className="text-base font-bold opacity-95 mt-1">{card.personName}</p>
          {card.role && <p className="text-xs opacity-85 mt-0.5">{card.role}</p>}
        </div>

        <div className="p-6 space-y-5 text-gray-900 dark:text-white">
          {card.tagline && (
            <p className="text-sm text-center text-gray-600 dark:text-gray-300">
              {card.tagline}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            {card.phone && (
              <a
                href={`tel:${card.phone}`}
                className="py-3 rounded-2xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Phone size={15} /> Call
              </a>
            )}
            {cleanWa && (
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-2xl bg-[#25D366] text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            )}
            {card.email && (
              <a
                href={`mailto:${card.email}`}
                className="py-3 rounded-2xl bg-gray-100 dark:bg-white/10 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Mail size={15} /> Email
              </a>
            )}
            {card.website && (
              <a
                href={card.website}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-2xl bg-gray-100 dark:bg-white/10 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Globe size={15} /> Website
              </a>
            )}
          </div>

          {card.address && (
            <div className="p-3 rounded-2xl bg-gray-50 dark:bg-white/5 text-xs text-gray-600 dark:text-gray-300 flex items-center gap-2">
              <MapPin size={14} className="shrink-0 text-purple-600" />
              <span>{card.address}</span>
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 dark:border-white/10 text-center">
            <a
              href="/apps/digital-card"
              className="text-[11px] font-bold text-gray-400 hover:text-purple-600"
            >
              Powered by Ataur Agency Digital Card
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
