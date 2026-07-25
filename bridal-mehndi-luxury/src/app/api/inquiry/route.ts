import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2).max(100),
  email: z.email(),
  phone: z.string().min(8).max(20),
  date: z.string().min(1),
  occasion: z.string().min(1).max(100),
  guests: z.string().min(1).max(50),
  location: z.string().min(2).max(200),
  budget: z.string().min(1).max(50),
  time: z.string().min(1).max(50),
  message: z.string().max(800).optional(),
});

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email service is not configured." },
      { status: 503 },
    );
  }

  try {
    const inquiry = inquirySchema.parse(await request.json());
    const resend = new Resend(process.env.RESEND_API_KEY);
    const safe = Object.fromEntries(
      Object.entries(inquiry).map(([key, value]) => [key, escapeHtml(value ?? "")]),
    ) as Record<keyof typeof inquiry, string>;

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "Anjali Artist Website <onboarding@resend.dev>",
      to: process.env.ENQUIRY_EMAIL ?? "anjalirai2229@gmail.com",
      replyTo: inquiry.email,
      subject: `New Mehndi Enquiry — ${inquiry.name} · ${inquiry.date}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#2d1a14">
          <div style="background:#6e3b2a;color:#fff;padding:28px 32px">
            <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px">ANJALI ARTIST · HOWRAH</p>
            <h1 style="margin:0;font-size:28px">New Mehndi Enquiry</h1>
          </div>
          <div style="background:#fff9f4;padding:28px 32px">
            <table style="width:100%;border-collapse:collapse">
              ${[
                ["Name", safe.name],
                ["Email", safe.email],
                ["Phone / WhatsApp", safe.phone],
                ["Preferred Date", safe.date],
                ["Occasion", safe.occasion],
                ["Guest Count", safe.guests],
                ["Location", safe.location],
                ["Budget", safe.budget],
                ["Preferred Time", safe.time],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #eadbd0;color:#80695f">${label}</td>
                  <td style="padding:10px 0;border-bottom:1px solid #eadbd0;font-weight:600">${value}</td>
                </tr>
              `).join("")}
            </table>
            <h2 style="font-size:16px;margin:28px 0 8px">Customer message</h2>
            <p style="margin:0;line-height:1.7">${safe.message || "No additional message"}</p>
          </div>
        </div>
      `,
      text: [
        "New Mehndi Enquiry",
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Phone: ${inquiry.phone}`,
        `Date: ${inquiry.date}`,
        `Occasion: ${inquiry.occasion}`,
        `Guests: ${inquiry.guests}`,
        `Location: ${inquiry.location}`,
        `Budget: ${inquiry.budget}`,
        `Preferred Time: ${inquiry.time}`,
        `Message: ${inquiry.message || "No additional message"}`,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }

    return NextResponse.json({
      reference: data?.id ?? crypto.randomUUID(),
      receivedAt: new Date().toISOString(),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid enquiry details." }, { status: 400 });
    }
    return NextResponse.json({ error: "Unable to send enquiry." }, { status: 500 });
  }
}
