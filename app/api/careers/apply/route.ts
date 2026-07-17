import type { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Application } from "@/lib/db/models/career.model";
import { Job } from "@/lib/db/models/career.model";
import { jobApplicationSchema } from "@/lib/validations/job-application.schema";
import { ok, fail } from "@/lib/api-response";
import { rateLimit } from "@/lib/rate-limit";
import { sendEmail } from "@/lib/resend";
import JobApplicationReceivedEmail from "@/lib/emails/job-application-received";
import { jobs as seedJobs } from "@/lib/data/careers";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  const { success: withinLimit } = rateLimit(`careers-apply:${ip}`);
  if (!withinLimit) return fail("RATE_LIMITED", "Too many requests. Please try again in a minute.", 429);

  const body = await request.json().catch(() => null);
  const parsed = jobApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return fail("VALIDATION_ERROR", "Please check the application form for errors.", 422, parsed.error.flatten().fieldErrors as Record<string, string>);
  }
  if (parsed.data.honeypot) return ok({ received: true });

  const jobMeta = seedJobs.find((j) => j.id === parsed.data.jobId);
  if (!jobMeta) return fail("NOT_FOUND", "This job posting could not be found.", 404);

  try {
    await connectDB();
    let jobDoc = await Job.findOne({ slug: jobMeta.slug });
    if (!jobDoc) jobDoc = await Job.create({ ...jobMeta, _id: undefined });

    const application = await Application.create({
      job: jobDoc._id,
      applicantName: parsed.data.applicantName,
      applicantEmail: parsed.data.applicantEmail,
      applicantPhone: parsed.data.applicantPhone || undefined,
      resumeUrl: parsed.data.resumeUrl,
      coverLetter: parsed.data.coverLetter || undefined,
      portfolioLinks: parsed.data.portfolioLinks ?? [],
    });

    const hiringInbox = process.env.HIRING_INBOX ?? "careers@digontonexus.com";
    await sendEmail({
      to: hiringInbox,
      subject: `New application — ${jobMeta.title}`,
      react: JobApplicationReceivedEmail({ applicantName: parsed.data.applicantName, jobTitle: jobMeta.title }),
    });

    return ok({ id: String(application._id) }, 201);
  } catch (err) {
    console.error("Job application submission failed", err);
    return fail("SERVER_ERROR", "Something went wrong. Please try again shortly.", 500);
  }
}
