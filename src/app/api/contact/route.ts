import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";

const TO = "james@sentrysolutions.ai";
// Must be on a domain verified in Resend. jamesoldham.dev is not.
const FROM = "James Oldham website <info@sentrysolutions.ai>";

/** Emails a contact form message to James through Resend. */
export async function POST(req: Request) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false }, { status: 400 });
  }

  const { name, email, message, company } = parsed.data;
  // A bot filled in the hidden field: say yes, send nothing.
  if (company) return NextResponse.json({ success: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact: RESEND_API_KEY is not set");
    return NextResponse.json({ success: false }, { status: 500 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `jamesoldham.dev message from ${name.replace(/\s+/g, " ")}`,
        text: `From: ${name} <${email}>\n\n${message}\n\nReply to this email to answer them.`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("contact: Resend returned", res.status);
      return NextResponse.json({ success: false }, { status: 502 });
    }
  } catch (error) {
    console.error("contact: could not reach Resend", error);
    return NextResponse.json({ success: false }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
