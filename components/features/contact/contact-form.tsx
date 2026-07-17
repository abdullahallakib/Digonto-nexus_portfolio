"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact-form.schema";
import { useToast } from "@/hooks/use-toast";

export function ContactForm() {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema) });

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message ?? "Something went wrong");
      toast.success({ title: "Message sent", description: "We'll get back to you within one business day." });
      reset();
    } catch (err) {
      toast.error({ title: "Couldn't send message", description: err instanceof Error ? err.message : "Please try again." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:p-8">
      {/* honeypot field — hidden from real users, catches basic bots */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("honeypot")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" className="mt-1.5" placeholder="Jordan Rivera" {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="email">Work email</Label>
          <Input id="email" type="email" className="mt-1.5" placeholder="jordan@company.com" {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company (optional)</Label>
          <Input id="company" className="mt-1.5" placeholder="Acme Inc." {...register("company")} />
        </div>
        <div>
          <Label htmlFor="budgetRange">Budget range (optional)</Label>
          <Input id="budgetRange" className="mt-1.5" placeholder="$25k – $75k" {...register("budgetRange")} />
        </div>
      </div>

      <div>
        <Label htmlFor="message">Tell us about your project</Label>
        <Textarea id="message" className="mt-1.5" rows={6} placeholder="What are you looking to build?" {...register("message")} />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-fit">
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send Message"}
      </Button>
    </form>
  );
}
