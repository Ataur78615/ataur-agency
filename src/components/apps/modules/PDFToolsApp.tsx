"use client";

import { useState } from "react";
import { PDFDocument } from "pdf-lib";
import { ShieldCheck, FileUp, Download, Layers, Scissors, Minimize2, Image as ImageIcon } from "lucide-react";

interface PDFToolsAppProps {
  isLicensed: boolean;
}

type ToolTab = "img2pdf" | "merge" | "split" | "compress";

function downloadBytes(bytes: Uint8Array, filename: string) {
  const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function PDFToolsApp({ isLicensed }: PDFToolsAppProps) {
  const [tab, setTab] = useState<ToolTab>("img2pdf");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  // Image to PDF
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  // Merge PDF
  const [mergeFiles, setMergeFiles] = useState<File[]>([]);
  // Split PDF
  const [splitFile, setSplitFile] = useState<File | null>(null);
  const [splitPagesCount, setSplitPagesCount] = useState<number>(0);
  const [splitRange, setSplitRange] = useState("1");
  // Compress PDF
  const [compressFile, setCompressFile] = useState<File | null>(null);

  const handleImagesToPdf = async () => {
    if (imageFiles.length === 0) return;
    const filesToProcess = isLicensed ? imageFiles : imageFiles.slice(0, 2);
    setBusy(true);
    setStatus("Building PDF locally in browser...");
    try {
      const pdfDoc = await PDFDocument.create();
      for (const file of filesToProcess) {
        const buffer = await file.arrayBuffer();
        let img;
        if (file.type === "image/png") {
          img = await pdfDoc.embedPng(buffer);
        } else if (file.type === "image/jpeg" || file.type === "image/jpg") {
          img = await pdfDoc.embedJpg(buffer);
        } else {
          // Convert WebP/other image to JPEG via canvas
          const bmp = await createImageBitmap(file);
          const canvas = document.createElement("canvas");
          canvas.width = bmp.width;
          canvas.height = bmp.height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(bmp, 0, 0);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
          const jpgBytes = await fetch(dataUrl).then((r) => r.arrayBuffer());
          img = await pdfDoc.embedJpg(jpgBytes);
        }
        const page = pdfDoc.addPage([img.width, img.height]);
        page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      }
      const out = await pdfDoc.save({ useObjectStreams: true });
      downloadBytes(out, "ataur-images.pdf");
      setStatus(
        !isLicensed && imageFiles.length > 2
          ? "Demo converted first 2 images. Unlock license for unlimited batch conversion."
          : `Converted ${filesToProcess.length} image(s) to PDF (${(out.byteLength / 1024).toFixed(1)} KB).`
      );
    } catch (err: any) {
      setStatus("Failed to convert images: " + (err?.message || "Invalid file"));
    } finally {
      setBusy(false);
    }
  };

  const handleMergePdfs = async () => {
    if (mergeFiles.length < 2) {
      setStatus("Select at least 2 PDF files to merge.");
      return;
    }
    const list = isLicensed ? mergeFiles : mergeFiles.slice(0, 2);
    setBusy(true);
    setStatus("Merging PDFs locally...");
    try {
      const merged = await PDFDocument.create();
      for (const f of list) {
        const bytes = await f.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach((p) => merged.addPage(p));
      }
      const out = await merged.save({ useObjectStreams: true });
      downloadBytes(out, "ataur-merged.pdf");
      setStatus(`Merged ${list.length} PDFs (${(out.byteLength / 1024).toFixed(1)} KB).`);
    } catch (err: any) {
      setStatus("Merge failed: " + (err?.message || "Invalid PDF"));
    } finally {
      setBusy(false);
    }
  };

  const handleSelectSplitFile = async (file: File | null) => {
    setSplitFile(file);
    setSplitPagesCount(0);
    if (!file) return;
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const count = doc.getPageCount();
      setSplitPagesCount(count);
      setSplitRange(count > 1 ? `1-${Math.min(2, count)}` : "1");
    } catch {
      setStatus("Could not read PDF page count.");
    }
  };

  const parsePageSelection = (rangeStr: string, maxPages: number): number[] => {
    const indices = new Set<number>();
    const parts = rangeStr.split(",");
    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      if (trimmed.includes("-")) {
        const [startStr, endStr] = trimmed.split("-");
        const start = Math.max(1, Number(startStr) || 1);
        const end = Math.min(maxPages, Number(endStr) || start);
        for (let i = start; i <= end; i++) indices.add(i - 1);
      } else {
        const p = Number(trimmed);
        if (p >= 1 && p <= maxPages) indices.add(p - 1);
      }
    }
    return Array.from(indices).sort((a, b) => a - b);
  };

  const handleSplitPdf = async () => {
    if (!splitFile) return;
    setBusy(true);
    try {
      const src = await PDFDocument.load(await splitFile.arrayBuffer());
      const indices = parsePageSelection(splitRange, src.getPageCount());
      if (indices.length === 0) {
        setStatus("Enter valid page numbers (e.g. 1-2 or 1,3).");
        setBusy(false);
        return;
      }
      const outDoc = await PDFDocument.create();
      const pages = await outDoc.copyPages(src, indices);
      pages.forEach((p) => outDoc.addPage(p));
      const out = await outDoc.save({ useObjectStreams: true });
      downloadBytes(out, "ataur-split.pdf");
      setStatus(`Extracted ${indices.length} page(s) securely.`);
    } catch (err: any) {
      setStatus("Split failed: " + (err?.message || "Invalid PDF"));
    } finally {
      setBusy(false);
    }
  };

  const handleCompressPdf = async () => {
    if (!compressFile) return;
    setBusy(true);
    try {
      const origBytes = await compressFile.arrayBuffer();
      const src = await PDFDocument.load(origBytes);
      // Rebuild cleanly with object streams & stripped metadata
      const cleanDoc = await PDFDocument.create();
      const pages = await cleanDoc.copyPages(src, src.getPageIndices());
      pages.forEach((p) => cleanDoc.addPage(p));
      const out = await cleanDoc.save({ useObjectStreams: true });
      downloadBytes(out, `optimized-${compressFile.name}`);
      const savedPct = Math.max(
        0,
        Math.round(((origBytes.byteLength - out.byteLength) / origBytes.byteLength) * 100)
      );
      setStatus(
        `Original: ${(origBytes.byteLength / 1024).toFixed(1)} KB → Optimized: ${(
          out.byteLength / 1024
        ).toFixed(1)} KB (${savedPct}% smaller)`
      );
    } catch (err: any) {
      setStatus("Optimization failed: " + (err?.message || "Invalid PDF"));
    } finally {
      setBusy(false);
    }
  };

  const tabs: { id: ToolTab; label: string; icon: any }[] = [
    { id: "img2pdf", label: "Image to PDF", icon: ImageIcon },
    { id: "merge", label: "Merge PDF", icon: Layers },
    { id: "split", label: "Split PDF", icon: Scissors },
    { id: "compress", label: "Compress PDF", icon: Minimize2 },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
        <ShieldCheck size={16} className="shrink-0" />
        100% Client-Side Processing: Your documents are processed locally in browser memory and never uploaded to any server.
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setStatus("");
              }}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                tab === t.id
                  ? "bg-rose-600 text-white border-rose-600 shadow-md"
                  : "bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300"
              }`}
            >
              <Icon size={14} />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-4">
        {tab === "img2pdf" && (
          <>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-white/20 rounded-2xl p-6 cursor-pointer hover:border-rose-500">
              <FileUp size={24} className="text-rose-500 mb-2" />
              <span className="text-sm font-bold">Select JPG / PNG / WebP Images</span>
              <span className="text-xs text-gray-500 mt-1">
                {imageFiles.length > 0
                  ? `${imageFiles.length} image(s) selected`
                  : isLicensed
                    ? "Unlimited images supported"
                    : "Demo supports up to 2 images"}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setImageFiles(Array.from(e.target.files || []))}
                className="hidden"
              />
            </label>
            <button
              type="button"
              disabled={busy || imageFiles.length === 0}
              onClick={handleImagesToPdf}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download size={16} /> Convert & Download PDF
            </button>
          </>
        )}

        {tab === "merge" && (
          <>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-white/20 rounded-2xl p-6 cursor-pointer hover:border-rose-500">
              <FileUp size={24} className="text-rose-500 mb-2" />
              <span className="text-sm font-bold">Select 2 or more PDF files</span>
              <span className="text-xs text-gray-500 mt-1">
                {mergeFiles.length > 0
                  ? mergeFiles.map((f) => f.name).join(", ")
                  : "Merged in selection order"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                multiple
                onChange={(e) => setMergeFiles(Array.from(e.target.files || []))}
                className="hidden"
              />
            </label>
            <button
              type="button"
              disabled={busy || mergeFiles.length < 2}
              onClick={handleMergePdfs}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download size={16} /> Merge & Download PDF
            </button>
          </>
        )}

        {tab === "split" && (
          <>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-white/20 rounded-2xl p-6 cursor-pointer hover:border-rose-500">
              <FileUp size={24} className="text-rose-500 mb-2" />
              <span className="text-sm font-bold">
                {splitFile ? `${splitFile.name} (${splitPagesCount} pages)` : "Choose a PDF to Split"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => handleSelectSplitFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            {splitPagesCount > 0 && (
              <div>
                <label className="block text-xs font-bold mb-1">
                  Pages to extract (e.g. 1-3, 5)
                </label>
                <input
                  type="text"
                  value={splitRange}
                  onChange={(e) => setSplitRange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-mono"
                />
              </div>
            )}
            <button
              type="button"
              disabled={busy || !splitFile}
              onClick={handleSplitPdf}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download size={16} /> Extract Pages & Download
            </button>
          </>
        )}

        {tab === "compress" && (
          <>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 dark:border-white/20 rounded-2xl p-6 cursor-pointer hover:border-rose-500">
              <FileUp size={24} className="text-rose-500 mb-2" />
              <span className="text-sm font-bold">
                {compressFile
                  ? `${compressFile.name} (${(compressFile.size / 1024).toFixed(1)} KB)`
                  : "Select PDF to Optimize & Compress"}
              </span>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setCompressFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            <button
              type="button"
              disabled={busy || !compressFile}
              onClick={handleCompressPdf}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download size={16} /> Optimize & Download PDF
            </button>
          </>
        )}

        {status && (
          <p className="text-xs font-bold text-center text-blue-600 dark:text-blue-400">
            {status}
          </p>
        )}
      </div>
    </div>
  );
}
