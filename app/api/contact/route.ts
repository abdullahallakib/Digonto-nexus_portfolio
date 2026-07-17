import type { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Lead } from "@/lib/db/models/lead.model";
import { contactFormSchema } from "@/lib/validations/contact-form.schema";
import { ok, fail } from "@/lib/api-response";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/resend";
import ContactReceivedEmail from "@/lib/emails/contact-received";
import ContactConfirmationEmail from "@/lib/emails/contact-confirmation";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const { success: withinLimit } = rateLimit(`contact:${ip}`);
  if (!withinLimit) return fail("RATE_LIMITED", "Too many requests. Please try again in a minute.", 429);

  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return fail("VALIDATION_ERROR", "Please check the form for errors.", 422, parsed.error.flatten().fieldErrors as Record<string, string>);
  }
  if (parsed.data.honeypot) {
    // silently accept to not tip off bots, but do nothing
    return ok({ received: true });
  }

  try {
    await connectDB();
    const lead = await Lead.create({
      type: "contact",
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company || undefined,
      message: parsed.data.message,
      budgetRange: parsed.data.budgetRange || undefined,
    });

    const salesInbox = process.env.SALES_INBOX ?? "sales@digontonexus.com";
    await Promise.allSettled([
      sendEmail({
        to: salesInbox,
        subject: `New contact form submission — ${parsed.data.name}`,
        react: ContactReceivedEmail({
          name: parsed.data.name,
          email: parsed.data.email,
          company: parsed.data.company,
          message: parsed.data.message,
        }),
      }),
      sendEmail({
        to: parsed.data.email,
        subject: "We received your message — Digonto Nexus",
        react: ContactConfirmationEmail({ name: parsed.data.name }),
      }),
    ]);

    return ok({ id: String(lead._id) }, 201);
  } catch (err) {
    console.error("Contact form submission failed", err);
    return fail("SERVER_ERROR", "Something went wrong. Please try again shortly.", 500);
  }
}
