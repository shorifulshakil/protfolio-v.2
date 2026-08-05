import { NextResponse } from "next/server";
import * as z from "zod";

// Server-side validation schema (matching client validator)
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

// Simple helper to sanitize HTML/Script input characters to prevent XSS injection
function sanitizeString(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function POST(request: Request) {
  try {
    // 1. Rate Limiting Check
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
        // Reset window
        rateLimitMap.set(clientIp, { count: 1, lastReset: currentTime });
      }
    } else {
      // First request
      rateLimitMap.set(clientIp, { count: 1, lastReset: currentTime });
    }

    // 2. Parse & Validate Payload
    const body = await request.json();
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed. Please verify your inputs are correct." },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validationResult.data;

    // 3. Sanitization
    const sanitizedData = {
      name: sanitizeString(name),
      email: sanitizeString(email),
      subject: sanitizeString(subject),
      message: sanitizeString(message),
    };

    // 4. API/Email Simulator
    
    // Log simulation details safely to standard output
    console.log("-----------------------------------------");
    console.log("[Portfolio Message Simulator Log]");
    console.log(`From IP: ${clientIp}`);
    console.log(`Name: ${sanitizedData.name}`);
    console.log(`Email: ${sanitizedData.email}`);
    console.log(`Subject: ${sanitizedData.subject}`);
    console.log(`Message: ${sanitizedData.message}`);
    console.log("-----------------------------------------");

    return NextResponse.json(
      { message: "Your message has been processed successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
