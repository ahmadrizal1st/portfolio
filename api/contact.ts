import nodemailer from "nodemailer";
import { z } from "zod";

const GMAIL_USER = "ahmadrizal1st@gmail.com";

const messageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(254).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  subject: z.string().trim().min(5).max(200),
  message: z.string().trim().min(10).max(5000),
});

/** Vercel function; vite.config.ts serves the same file in dev. */
export async function POST(request: Request) {
  const parsed = messageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return Response.json({ error: "Invalid message" }, { status: 400 });

  // Google shows app passwords in groups of four, so drop pasted spaces
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!password) {
    console.error("GMAIL_APP_PASSWORD is not set");
    return Response.json({ error: "Email is not configured" }, { status: 500 });
  }

  const { name, email, subject, message } = parsed.data;
  try {
    await nodemailer
      .createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user: GMAIL_USER, pass: password },
        connectionTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        // Gmail only sends as the account itself; replies go to the visitor
        from: { name: `${name} (portfolio)`, address: GMAIL_USER },
        to: GMAIL_USER,
        replyTo: { name, address: email },
        subject: subject.replace(/\s+/g, " "),
        // plain text, so visitors cannot inject HTML into the email
        text: `From: ${name} <${email}>\n\n${message}`,
      });
  } catch (error) {
    console.error("Failed to send contact email", error);
    return Response.json({ error: "Email could not be sent" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
