import { NextResponse } from "next/server";
import * as z from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .min(2)
    .max(50)
    .regex(/^[a-zA-Z\s]*$/),
  email: z.string().email(),
  subject: z.string().min(3).max(100),
  message: z.string().min(10).max(1000),
});

const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const LIMIT_WINDOW_MS = 60 * 1000; 
const LIMIT_MAX_REQUESTS = 3; 

export async function POST(request: Request) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-real-ip") ||
    "anonymous_ip";

  const currentTime = Date.now();
  const rateData = rateLimitMap.get(clientIp);

  if (rateData) {
    if (currentTime - rateData.lastReset < LIMIT_WINDOW_MS) {
      if (rateData.count >= LIMIT_MAX_REQUESTS) {
        return NextResponse.json(
          { error: "Too many requests. Please wait a minute before trying again." },
          { status: 429 }
        );
      }
      rateData.count += 1;
    } else {
      rateLimitMap.set(clientIp, { count: 1, lastReset: currentTime });
    }
  } else {
    rateLimitMap.set(clientIp, { count: 1, lastReset: currentTime });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const validationResult = contactSchema.safeParse(body);

  if (!validationResult.success) {
    return NextResponse.json(
      { error: "Validation failed. Please verify your inputs are correct." },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = validationResult.data;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    console.error("Contact email is missing required environment configuration.");
    return NextResponse.json(
      { error: "The contact form is not configured yet. Please try again later." },
      { status: 503 }
    );
  }

  let emailResponse: Response;
  try {
    emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: recipient,
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });
  } catch (error) {
    console.error("Contact email provider request failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 }
    );
  }

  if (!emailResponse.ok) {
    console.error(
      `Contact email provider rejected the message with status ${emailResponse.status}.`
    );
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json(
    { message: "Your message has been sent successfully." },
    { status: 200 }
  );
}
