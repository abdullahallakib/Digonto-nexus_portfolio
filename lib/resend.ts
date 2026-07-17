import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailInput {
  to: string | string[];
  subject: string;
  react: React.ReactElement;
  replyTo?: string;
}

/** Send a transactional email via Resend with a single retry on failure. */
export async function sendEmail(input: SendEmailInput) {
  const from = process.env.EMAIL_FROM ?? "Digonto Nexus <hello@digontonexus.com>";

  try {
    return await resend.emails.send({ from, ...input });
  } catch (err) {
    // one retry — transient network errors are the common failure mode
    await new Promise((r) => setTimeout(r, 500));
    return resend.emails.send({ from, ...input });
  }
}

export default resend;
