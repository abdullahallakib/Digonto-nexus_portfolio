import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

interface SendEmailInput {
  to: string | string[];
  subject: string;
  react: React.ReactElement;
  replyTo?: string;
}

/** Send a transactional email via Resend */
export async function sendEmail(input: SendEmailInput) {
  if (!resend) {
    console.warn("RESEND_API_KEY is not configured. Email was skipped.");
    return { success: false, message: "Email service is not configured." };
  }

  const from =
    process.env.EMAIL_FROM ?? "Digonto Nexus <hello@digontonexus.com>";

  try {
    return await resend.emails.send({ from, ...input });
  } catch {
    await new Promise((r) => setTimeout(r, 500));
    return resend.emails.send({ from, ...input });
  }
}

export default resend;
