import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(2, "Please enter a subject.").max(150),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid input.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "adityapandey01@protonmail.com";
    const fromEmail = process.env.SMTP_FROM || user;

    if (!host || !user || !pass || !fromEmail) {
      return NextResponse.json(
        {
          error:
            "SMTP is not configured on this server yet. Please email adityapandey01@protonmail.com directly.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: {
        user,
        pass,
      },
    });

    const { name, email, subject, message } = parsed.data;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${fromEmail}>`,
      to: toEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json(
      { ok: true, message: "Message sent successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("SMTP contact error:", error);
    return NextResponse.json(
      {
        error:
          "Failed to send message via SMTP. Please email adityapandey01@protonmail.com directly.",
      },
      { status: 500 }
    );
  }
}
