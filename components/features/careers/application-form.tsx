"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { jobApplicationSchema, type JobApplicationValues } from "@/lib/validations/job-application.schema";
import { useToast } from "@/hooks/use-toast";

export function ApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JobApplicationValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: { jobId, resumeUrl: "https://example.com/placeholder-resume.pdf" },
  });

  const onSubmit = async (values: JobApplicationValues) => {
    try {
      const res = await fetch("/api/careers/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Something went wrong");
      toast.success({ title: "Application received", description: `Thanks for applying to ${jobTitle}. We'll be in touch.` });
      reset();
    } catch (err) {
      toast.error({ title: "Couldn't submit application", description: err instanceof Error ? err.message : "Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:p-8">
      <input type="hidden" {...register("jobId")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="applicantName">Full name</Label>
          <Input id="applicantName" className="mt-1.5" placeholder="Jordan Rivera" {...register("applicantName")} />
          {errors.applicantName && <p className="mt-1 text-xs text-destructive">{errors.applicantName.message}</p>}
        </div>
        <div>
          <Label htmlFor="applicantEmail">Email</Label>
          <Input id="applicantEmail" type="email" className="mt-1.5" placeholder="jordan@email.com" {...register("applicantEmail")} />
          {errors.applicantEmail && <p className="mt-1 text-xs text-destructive">{errors.applicantEmail.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="applicantPhone">Phone (optional)</Label>
        <Input id="applicantPhone" className="mt-1.5" placeholder="+1 (555) 000-0000" {...register("applicantPhone")} />
      </div>
      <div>
        <Label htmlFor="coverLetter">Why are you a great fit for this role?</Label>
        <Textarea id="coverLetter" className="mt-1.5" rows={5} placeholder="Tell us a bit about relevant experience..." {...register("coverLetter")} />
      </div>
      <p className="text-xs text-muted-foreground">
        Resume upload is handled via a signed Cloudinary upload widget in production; this demo submits a placeholder resume URL.
      </p>
      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-fit">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : `Apply for ${jobTitle}`}
      </Button>
    </form>
  );
}
