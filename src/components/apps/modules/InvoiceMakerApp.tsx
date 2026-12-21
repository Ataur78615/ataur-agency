"use client";

import { useEffect, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Plus, Trash2, Download, MessageCircle, Save } from "lucide-react";

interface InvoiceMakerAppProps {
  isLicensed: boolean;
}

interface InvoiceItem {
  id: string;
  description: string;
  hsn: string;
  qty: number;
  rate: number;
  gstRate: number;
}

export default function InvoiceMakerApp({ isLicensed }: InvoiceMakerAppProps) {
  const [isGst, setIsGst] = useState(true);
  const [taxType, setTaxType] = useState<"cgst_sgst" | "igst">("cgst_sgst");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2026-001");
  const [invoiceDate, setInvoiceDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [businessName, setBusinessName] = useState("Ataur Agency Demo Studio");
  const [businessGstin, setBusinessGstin] = useState("20AAACA1234A1Z5");
  const [businessAddress, setBusinessAddress] = useState(
    "Ranchi & Jamshedpur, Jharkhand"
  );
  const [customerName, setCustomerName] = useState("Acme Retail Pvt Ltd");
  const [customerPhone, setCustomerPhone] = useState("917250570798");
  const [customerAddress, setCustomerAddress] = useState("New Delhi, India");
  const [discountAmount, setDiscountAmount] = useState(0);
  const [notes, setNotes] = useState("Thank you for your business!");
  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: "1",
      description: "Website Performance Optimization",
      hsn: "998314",
      qty: 1,
      rate: 4500,
      gstRate: 18,
    },
    {
      id: "2",
      description: "WhatsApp Lead Funnel Setup",
      hsn: "998313",
      qty: 1,
      rate: 2500,
      gstRate: 18,
    },
  ]);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    if (!isLicensed) return;
    fetch("/api/apps/invoice-maker/data")
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.data?.businessName) {
          setBusinessName(res.data.businessName);
          if (res.data.businessGstin) setBusinessGstin(res.data.businessGstin);
          if (res.data.businessAddress) setBusinessAddress(res.data.businessAddress);
        }
      })
      .catch(() => {});
  }, [isLicensed]);

  const subtotal = items.reduce((sum, i) => sum + i.qty * i.rate, 0);
  const totalTax = isGst
    ? items.reduce((sum, i) => sum + (i.qty * i.rate * i.gstRate) / 100, 0)
    : 0;
  const grandTotal = Math.max(0, subtotal + totalTax - discountAmount);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(36),
        description: "Consulting Service",
        hsn: "9983",
        qty: 1,
        rate: 1000,
        gstRate: 18,
      },
    ]);
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map((it) => (it.id === id ? { ...it, [field]: value } : it)));
  };

  const removeItem = (id: string) => {
    if (items.length <= 1) return;
    setItems(items.filter((it) => it.id !== id));
  };

  const handleSaveProfile = async () => {
    if (!isLicensed) return;
    await fetch("/api/apps/invoice-maker/data", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: { businessName, businessGstin, businessAddress },
      }),
    });
    setSavedMsg("Business profile saved!");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleDownloadPdf = async () => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    let y = 790;
    page.drawText(isGst ? "TAX INVOICE" : "INVOICE / BILL", {
      x: 45,
      y,
      size: 20,
      font: fontBold,
      color: rgb(0.15, 0.35, 0.85),
    });
    page.drawText(`#${invoiceNumber}   Date: ${invoiceDate}`, {
      x: 360,
      y: y + 2,
      size: 10,
      font: fontReg,
      color: rgb(0.3, 0.3, 0.3),
    });

    y -= 28;
    page.drawText(businessName, { x: 45, y, size: 13, font: fontBold });
    y -= 15;
    page.drawText(businessAddress, { x: 45, y, size: 10, font: fontReg });
    if (isGst && businessGstin) {
      y -= 14;
      page.drawText(`GSTIN: ${businessGstin}`, { x: 45, y, size: 10, font: fontBold });
    }

    y -= 28;
    page.drawText("BILL TO:", {
      x: 45,
      y,
      size: 9,
      font: fontBold,
      color: rgb(0.4, 0.4, 0.4),
    });
    y -= 14;
    page.drawText(customerName, { x: 45, y, size: 12, font: fontBold });
    y -= 14;
    page.drawText(`${customerAddress} | Ph: ${customerPhone}`, {
      x: 45,
      y,
      size: 10,
      font: fontReg,
    });

    y -= 28;
    page.drawRectangle({
      x: 45,
      y: y - 6,
      width: 505,
      height: 22,
      color: rgb(0.94, 0.96, 1),
    });
    page.drawText("Item", { x: 52, y, size: 9, font: fontBold });
    page.drawText("Qty", { x: 315, y, size: 9, font: fontBold });
    page.drawText("Rate", { x: 365, y, size: 9, font: fontBold });
    if (isGst) page.drawText("GST", { x: 430, y, size: 9, font: fontBold });
    page.drawText("Total", { x: 485, y, size: 9, font: fontBold });

    y -= 22;
    for (const item of items) {
      const lineBase = item.qty * item.rate;
      const lineTax = isGst ? (lineBase * item.gstRate) / 100 : 0;
      const lineTotal = lineBase + lineTax;
      page.drawText(item.description.slice(0, 42), { x: 52, y, size: 9.5, font: fontReg });
      page.drawText(String(item.qty), { x: 318, y, size: 9.5, font: fontReg });
      page.drawText(`INR ${item.rate.toFixed(0)}`, { x: 365, y, size: 9.5, font: fontReg });
      if (isGst) page.drawText(`${item.gstRate}%`, { x: 430, y, size: 9.5, font: fontReg });
      page.drawText(`INR ${lineTotal.toFixed(2)}`, { x: 480, y, size: 9.5, font: fontBold });
      y -= 20;
    }

    y -= 16;
    page.drawText(`Subtotal: INR ${subtotal.toFixed(2)}`, { x: 380, y, size: 10, font: fontReg });
    if (isGst) {
      y -= 15;
      if (taxType === "cgst_sgst") {
        page.drawText(`CGST + SGST: INR ${totalTax.toFixed(2)}`, {
          x: 380,
          y,
          size: 10,
          font: fontReg,
        });
      } else {
        page.drawText(`IGST: INR ${totalTax.toFixed(2)}`, {
          x: 380,
          y,
          size: 10,
          font: fontReg,
        });
      }
    }
    if (discountAmount > 0) {
      y -= 15;
      page.drawText(`Discount: -INR ${discountAmount.toFixed(2)}`, {
        x: 380,
        y,
        size: 10,
        font: fontReg,
      });
    }
    y -= 20;
    page.drawText(`GRAND TOTAL: INR ${grandTotal.toFixed(2)}`, {
      x: 350,
      y,
      size: 13,
      font: fontBold,
      color: rgb(0.1, 0.3, 0.8),
    });

    y -= 35;
    page.drawText(`Notes: ${notes.slice(0, 85)}`, {
      x: 45,
      y,
      size: 9,
      font: fontReg,
      color: rgb(0.4, 0.4, 0.4),
    });

    if (!isLicensed) {
      page.drawText("DEMO PREVIEW — Purchase License for Clean PDFs", {
        x: 110,
        y: 420,
        size: 16,
        font: fontBold,
        color: rgb(0.85, 0.3, 0.3),
      });
    }

    const bytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${invoiceNumber}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareWhatsAppUrl = () => {
    const cleanPhone = customerPhone.replace(/\D/g, "");
    const lines = items
      .map((i) => `• ${i.description} × ${i.qty} = ₹${(i.qty * i.rate).toFixed(0)}`)
      .join("\n");
    const msg = `Invoice #${invoiceNumber} from ${businessName}\nDate: ${invoiceDate}\n\n${lines}\n\nSubtotal: ₹${subtotal.toFixed(2)}\n${
      isGst ? `GST: ₹${totalTax.toFixed(2)}\n` : ""
    }Grand Total: ₹${grandTotal.toFixed(2)}\n\n${notes}`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsGst(true)}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              isGst ? "bg-indigo-600 text-white" : "bg-white dark:bg-gray-900 text-gray-500"
            }`}
          >
            GST Invoice
          </button>
          <button
            type="button"
            onClick={() => setIsGst(false)}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              !isGst ? "bg-indigo-600 text-white" : "bg-white dark:bg-gray-900 text-gray-500"
            }`}
          >
            Non-GST Bill
          </button>
          {isGst && (
            <select
              value={taxType}
              onChange={(e) => setTaxType(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
            >
              <option value="cgst_sgst">CGST + SGST (Intra-State)</option>
              <option value="igst">IGST (Inter-State)</option>
            </select>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isLicensed && (
            <button
              type="button"
              onClick={handleSaveProfile}
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Save size={14} /> Save Business Info
            </button>
          )}
          {savedMsg && <span className="text-xs text-emerald-600 font-bold">{savedMsg}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <p className="text-xs font-black uppercase text-gray-500">Your Business</p>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Business Name"
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-semibold"
          />
          {isGst && (
            <input
              type="text"
              value={businessGstin}
              onChange={(e) => setBusinessGstin(e.target.value)}
              placeholder="GSTIN"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-mono"
            />
          )}
          <input
            type="text"
            value={businessAddress}
            onChange={(e) => setBusinessAddress(e.target.value)}
            placeholder="Business Address"
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
          />
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
          <p className="text-xs font-black uppercase text-gray-500">Customer & Meta</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs font-bold"
            />
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-sm font-semibold"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="WhatsApp No."
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
            <input
              type="text"
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
              placeholder="City / Address"
              className="px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase text-gray-500">Products / Services</p>
          <button
            type="button"
            onClick={addItem}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Plus size={14} /> Add Line Item
          </button>
        </div>

        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-2 items-center bg-white dark:bg-gray-900 p-2.5 rounded-xl border border-gray-200 dark:border-white/10"
            >
              <input
                type="text"
                value={item.description}
                onChange={(e) => updateItem(item.id, "description", e.target.value)}
                placeholder="Item description"
                className="col-span-12 sm:col-span-5 px-2.5 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-xs font-medium"
              />
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateItem(item.id, "qty", Number(e.target.value) || 0)}
                className="col-span-3 sm:col-span-2 px-2 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-xs text-center"
                title="Quantity"
              />
              <input
                type="number"
                min="0"
                value={item.rate}
                onChange={(e) => updateItem(item.id, "rate", Number(e.target.value) || 0)}
                className="col-span-4 sm:col-span-2 px-2 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-xs text-right"
                title="Rate"
              />
              {isGst && (
                <select
                  value={item.gstRate}
                  onChange={(e) => updateItem(item.id, "gstRate", Number(e.target.value))}
                  className="col-span-3 sm:col-span-2 px-1 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 text-xs font-bold"
                >
                  <option value={0}>0%</option>
                  <option value={5}>5%</option>
                  <option value={12}>12%</option>
                  <option value={18}>18%</option>
                  <option value={28}>28%</option>
                </select>
              )}
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                className="col-span-2 sm:col-span-1 flex justify-center text-red-500 p-1.5 hover:bg-red-500/10 rounded-lg"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Summary & Export Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
        <div className="space-y-2">
          <label className="block text-xs font-bold text-gray-500">Discount (₹)</label>
          <input
            type="number"
            min="0"
            value={discountAmount}
            onChange={(e) => setDiscountAmount(Number(e.target.value) || 0)}
            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm"
          />
          <label className="block text-xs font-bold text-gray-500">Invoice Notes</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-xs"
          />
        </div>

        <div className="p-5 rounded-2xl bg-indigo-600 text-white space-y-2 shadow-xl">
          <div className="flex justify-between text-xs opacity-85">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          {isGst && (
            <div className="flex justify-between text-xs opacity-85">
              <span>{taxType === "cgst_sgst" ? "CGST + SGST" : "IGST"}</span>
              <span>₹{totalTax.toFixed(2)}</span>
            </div>
          )}
          {discountAmount > 0 && (
            <div className="flex justify-between text-xs opacity-85">
              <span>Discount</span>
              <span>-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xl font-black pt-2 border-t border-white/20">
            <span>Grand Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="py-2.5 px-3 rounded-xl bg-white text-indigo-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer hover:bg-indigo-50"
            >
              <Download size={14} />
              {isLicensed ? "Download PDF" : "Demo PDF"}
            </button>
            <a
              href={shareWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#25D366] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
