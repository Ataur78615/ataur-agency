import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Contact from "@/models/Contact";
import nodemailer from "nodemailer";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rl = checkRateLimit(`contact:${ip}`, 8, 60 * 1000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many enquiries submitted. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam protection
    if (body.website_url && String(body.website_url).trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const whatsapp = String(body.whatsapp || "").trim();
    const country = String(body.country || "India").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service || "General Enquiry").trim();
    const budget = String(body.budget || "Not specified").trim();
    const timeline = String(body.timeline || "Flexible").trim();
    const message = String(body.message || "").trim();
    const consent = Boolean(body.consent);

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter your full name (2–100 characters)." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }
    if (whatsapp && !/^[0-9+\-\s()]{7,25}$/.test(whatsapp)) {
      return NextResponse.json(
        { error: "Please enter a valid WhatsApp number." },
        { status: 400 }
      );
    }
    if (message.length < 10 || message.length > 2500) {
      return NextResponse.json(
        { error: "Please describe your project (10–2500 characters)." },
        { status: 400 }
      );
    }
    if (body.consent !== undefined && !consent) {
      return NextResponse.json(
        { error: "Please accept the Privacy Policy consent to submit your enquiry." },
        { status: 400 }
      );
    }

    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        {
          error:
            "Enquiry database is not configured (MONGODB_URI missing). Please contact us directly via WhatsApp or email.",
        },
        { status: 503 }
      );
    }

    await connectToDatabase();

    const formattedMessage = whatsapp
      ? `[${service} | ${country} | Budget: ${budget} | Timeline: ${timeline}${
          company ? ` | Company: ${company}` : ""
        } | WA: ${whatsapp}]\n${message}`
      : message;

    await Contact.create({
      name,
      email,
      whatsapp,
      country,
      company,
      service,
      budget,
      timeline,
      message: formattedMessage,
      consent: true,
    });

    let emailSent = false;
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: emailUser, pass: emailPass },
        });
        await transporter.sendMail({
          from: emailUser,
          to: "atauragency@gmail.com",
          replyTo: email,
          subject: `New Project Enquiry: ${service} (${country}) — ${name}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #0f172a;">
              <h2 style="color: #2563eb;">New Ataur Agency Project Enquiry</h2>
              <p><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>WhatsApp:</strong> ${escapeHtml(whatsapp || "N/A")}</p>
              <p><strong>Country:</strong> ${escapeHtml(country)}</p>
              <p><strong>Company:</strong> ${escapeHtml(company || "N/A")}</p>
              <p><strong>Required Service:</strong> ${escapeHtml(service)}</p>
              <p><strong>Budget:</strong> ${escapeHtml(budget)}</p>
              <p><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>
              <p><strong>Project Description:</strong></p>
              <div style="background:#f8fafc;padding:14px;border-left:4px solid #2563eb;border-radius:6px;">
                ${escapeHtml(message).replace(/\n/g, "<br>")}
              </div>
            </div>
          `,
        });
        emailSent = true;
      } catch (emailErr) {
        console.error("Contact email notification failed:", emailErr);
      }
    }

    const waSummary = `Hello Ataur Agency!%0A%0AI submitted a project enquiry:%0AName: ${encodeURIComponent(
      name
    )}%0ACountry: ${encodeURIComponent(country)}%0AService: ${encodeURIComponent(
      service
    )}%0ABudget: ${encodeURIComponent(budget)}%0ATimeline: ${encodeURIComponent(
      timeline
    )}`;

    return NextResponse.json({
      message: emailSent
        ? "Thank you! Your project enquiry has been saved and emailed to our team."
        : "Thank you! Your project enquiry has been saved in our system. For fastest response, you may also message us on WhatsApp below.",
      emailSent,
      whatsappUrl: `https://wa.me/917250570798?text=${waSummary}`,
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try WhatsApp or email directly." },
      { status: 500 }
    );
  }
}
