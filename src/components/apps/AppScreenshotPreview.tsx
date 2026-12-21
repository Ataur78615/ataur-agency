"use client";

import AppIcon from "./AppIcon";

interface AppScreenshotPreviewProps {
  appName: string;
  iconName: string;
  gradient: string;
  title: string;
  caption: string;
  previewType: string;
  imageUrl?: string;
}

export default function AppScreenshotPreview({
  appName,
  iconName,
  gradient,
  title,
  caption,
  previewType,
  imageUrl,
}: AppScreenshotPreviewProps) {
  if (imageUrl && imageUrl.trim()) {
    return (
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 shadow-sm">
        <div className="aspect-video w-full bg-gray-100 dark:bg-black/40 overflow-hidden">
          <img
            src={imageUrl}
            alt={`${appName} - ${title}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-4">
          <h4 className="font-bold text-gray-900 dark:text-white text-sm">{title}</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{caption}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900/90 shadow-sm flex flex-col">
      <div className={`p-5 bg-gradient-to-br ${gradient} text-white relative overflow-hidden`}>
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 blur-xl" />
        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur flex items-center justify-center">
              <AppIcon iconName={iconName} gradient="from-white/20 to-white/10" size="sm" />
            </div>
            <span className="text-xs font-black uppercase tracking-wider opacity-90">
              {appName}
            </span>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/25">
            {previewType}
          </span>
        </div>

        {/* Stylized UI wireframe specific to app preview */}
        <div className="bg-white/15 backdrop-blur-md rounded-xl p-3.5 border border-white/20 space-y-2 relative z-10">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-24 rounded-full bg-white/70" />
            <div className="h-2.5 w-10 rounded-full bg-white/40" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="h-10 rounded-lg bg-white/20" />
            <div className="h-10 rounded-lg bg-white/20" />
            <div className="h-10 rounded-lg bg-white/30" />
          </div>
          <div className="h-2 w-3/4 rounded-full bg-white/40 pt-1" />
        </div>
      </div>
      <div className="p-4 flex-1">
        <h4 className="font-bold text-gray-900 dark:text-white text-sm">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
          {caption}
        </p>
      </div>
    </div>
  );
}
