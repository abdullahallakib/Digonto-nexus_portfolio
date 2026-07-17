import type { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Lead } from "@/lib/db/models/lead.model";
import { newsletterSchema } from "@/lib/validations/newsletter.schema";
import { ok, fail } from "@/lib/api-response";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/resend";
import NewsletterWelcomeEmail from "@/lib/emails/newsletter-welcome";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const { success: withinLimit } = rateLimit(`newsletter:${ip}`);
  if (!withinLimit) return fail("RATE_LIMITED", "Too many requests. Please try again in a minute.", 429);

  const body = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return fail("VALIDATION_ERROR", "Please enter a valid email address.", 422);
  }
  if (parsed.data.honeypot) return ok({ received: true });

  try {
    await connectDB();
    await Lead.findOneAndUpdate(
      { type: "newsletter", email: parsed.data.email },
      { type: "newsletter", email: parsed.data.email },
      { upsert: true, new: true }
    );

    await sendEmail({
      to: parsed.data.email,
      subject: "Welcome to the Digonto Nexus newsletter",
      react: NewsletterWelcomeEmail(),
    });

    return ok({ subscribed: true }, 201);
  } catch (err) {
    console.error("Newsletter signup failed", err);
    return fail("SERVER_ERROR", "Something went wrong. Please try again shortly.", 500);
  }
}
