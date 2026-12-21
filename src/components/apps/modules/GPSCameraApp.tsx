"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Video, MapPin, Download, Share2, Square, ShieldCheck } from "lucide-react";

interface GPSCameraAppProps {
  isLicensed: boolean;
}

interface CapturedMedia {
  id: string;
  type: "photo" | "video";
  url: string;
  timestamp: string;
  coordsLabel: string;
}

export default function GPSCameraApp({ isLicensed }: GPSCameraAppProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const [recording, setRecording] = useState(false);
  const [note, setNote] = useState("Site Inspection — Ataur Field Log");
  const [coords, setCoords] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState("Demo coordinates active until GPS permission is granted.");
  const [cameraError, setCameraError] = useState("");
  const [captures, setCaptures] = useState<CapturedMedia[]>([]);

  const displayLat = coords?.lat ?? 23.3441;
  const displayLng = coords?.lng ?? 85.3096;
  const displayAccuracy = coords?.accuracy ?? 12;

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const requestGPS = () => {
    if (!("geolocation" in navigator)) {
      setLocationStatus("Geolocation is not supported in this browser.");
      return;
    }
    setLocationStatus("Requesting GPS lock...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
        });
        setLocationStatus("Live GPS lock acquired.");
      },
      (err) => {
        setLocationStatus(`Location permission unavailable (${err.message}). Using preview coordinates.`);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const startCamera = async (mode: "environment" | "user" = facingMode) => {
    setCameraError("");
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      requestGPS();
    } catch (err: any) {
      setCameraError(
        `Camera permission required: ${err?.message || "Access denied"}. You can still test the GPS stamp preview below.`
      );
    }
  };

  const captureStampedPhoto = () => {
    const canvas = document.createElement("canvas");
    const width = 960;
    const height = 540;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (cameraActive && videoRef.current && videoRef.current.readyState >= 2) {
      ctx.drawImage(videoRef.current, 0, 0, width, height);
    } else {
      // Sample field preview frame if no camera attached
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#0f172a");
      grad.addColorStop(1, "#1e3a8a");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.font = "bold 28px sans-serif";
      ctx.fillText("Sample Field Viewfinder (Grant Camera for Live Capture)", 70, 240);
    }

    const ts = new Date().toLocaleString("en-IN");
    const coordsLabel = `Lat ${displayLat.toFixed(6)}, Lng ${displayLng.toFixed(6)} (±${displayAccuracy}m)`;

    // GPS Stamp Overlay Box
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fillRect(24, height - 124, width - 48, 100);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(`ATAUR GPS CAMERA ${isLicensed ? "" : "[DEMO]"}`, 42, height - 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px monospace";
    ctx.fillText(coordsLabel, 42, height - 64);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "14px sans-serif";
    ctx.fillText(`${ts}  |  ${note}`, 42, height - 38);

    const url = canvas.toDataURL("image/png");
    setCaptures((prev) => [
      { id: Date.now().toString(36), type: "photo", url, timestamp: ts, coordsLabel },
      ...prev,
    ]);
  };

  const toggleRecording = () => {
    if (!cameraActive || !streamRef.current) {
      setCameraError("Start camera first to record field video.");
      return;
    }
    if (recording && recorderRef.current) {
      recorderRef.current.stop();
      setRecording(false);
      return;
    }

    chunksRef.current = [];
    const rec = new MediaRecorder(streamRef.current);
    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    rec.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setCaptures((prev) => [
        {
          id: Date.now().toString(36),
          type: "video",
          url,
          timestamp: new Date().toLocaleString("en-IN"),
          coordsLabel: `Lat ${displayLat.toFixed(6)}, Lng ${displayLng.toFixed(6)}`,
        },
        ...prev,
      ]);
    };
    rec.start();
    recorderRef.current = rec;
    setRecording(true);
  };

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    displayLng - 0.01
  }%2C${displayLat - 0.01}%2C${displayLng + 0.01}%2C${displayLat + 0.01}&layer=mapnik&marker=${displayLat}%2C${displayLng}`;

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck size={16} className="text-sky-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-gray-900 dark:text-white">
              Permissions Notice: Camera & GPS Location
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              {locationStatus} Camera is used only for live capture; GPS embeds verified coordinates on your photo/video.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={requestGPS}
          className="px-3.5 py-2 rounded-xl bg-sky-600 text-white font-bold shrink-0 cursor-pointer"
        >
          Lock Live GPS
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Camera Viewfinder */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video border border-gray-200 dark:border-white/10">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover ${cameraActive ? "block" : "hidden"}`}
            />
            {!cameraActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                <Camera size={40} className="text-sky-400 mb-3" />
                <p className="font-bold text-sm">Camera Standby</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  Click “Start Camera” to enable live viewfinder or click “Capture GPS Stamp” to test sample photo stamping.
                </p>
              </div>
            )}

            {/* Live Overlay Preview */}
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/75 backdrop-blur text-white text-xs border border-white/15">
              <div className="flex items-center justify-between text-sky-400 font-bold text-[10px]">
                <span>ATAUR GPS CAMERA {isLicensed ? "PRO" : "DEMO"}</span>
                <span>±{displayAccuracy}m accuracy</span>
              </div>
              <p className="font-mono font-bold mt-0.5">
                {displayLat.toFixed(6)}, {displayLng.toFixed(6)}
              </p>
              <p className="text-[11px] text-slate-300 truncate">{note}</p>
            </div>
          </div>

          {cameraError && (
            <p className="text-xs font-semibold text-amber-600">{cameraError}</p>
          )}

          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Location / Inspection Note"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => startCamera(facingMode)}
              className="px-4 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Camera size={14} /> {cameraActive ? "Restart Camera" : "Start Camera"}
            </button>
            <button
              type="button"
              onClick={() => {
                const next = facingMode === "environment" ? "user" : "environment";
                setFacingMode(next);
                if (cameraActive) startCamera(next);
              }}
              className="px-3 py-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-xs font-bold cursor-pointer"
            >
              Flip Camera
            </button>
            <button
              type="button"
              onClick={captureStampedPhoto}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Camera size={14} /> Capture GPS Stamp Photo
            </button>
            <button
              type="button"
              onClick={toggleRecording}
              className={`px-4 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                recording ? "bg-red-600 animate-pulse" : "bg-indigo-600"
              }`}
            >
              {recording ? <Square size={14} /> : <Video size={14} />}
              {recording ? "Stop Video" : "Record Video"}
            </button>
          </div>
        </div>

        {/* Map Preview */}
        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5">
            <div className="p-3 border-b border-gray-200 dark:border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <MapPin size={14} className="text-sky-600" /> Map Preview
              </span>
              <a
                href={`https://maps.google.com/?q=${displayLat},${displayLng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
            <iframe
              title="GPS Location Map Preview"
              src={osmEmbedUrl}
              className="w-full h-56 border-0"
              loading="lazy"
            />
          </div>

          {captures.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-black uppercase text-gray-500">
                Captured Media ({captures.length})
              </p>
              <div className="space-y-2 max-h-52 overflow-y-auto">
                {captures.map((c) => (
                  <div
                    key={c.id}
                    className="p-2.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase">{c.type}</p>
                      <p className="text-[10px] text-gray-500 truncate">{c.coordsLabel}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={c.url}
                        download={`gps-${c.type}-${c.id}.${c.type === "photo" ? "png" : "webm"}`}
                        className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Download size={12} /> Export
                      </a>
                      {typeof navigator !== "undefined" && "share" in navigator && (
                        <button
                          type="button"
                          onClick={() =>
                            navigator.share?.({
                              title: "Ataur GPS Camera Capture",
                              text: `${c.coordsLabel} (${c.timestamp})`,
                            }).catch(() => {})
                          }
                          className="p-1.5 rounded-lg bg-gray-200 dark:bg-white/10"
                        >
                          <Share2 size={12} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
