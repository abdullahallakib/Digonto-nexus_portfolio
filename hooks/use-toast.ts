"use client";
import { toast as sonnerToast } from "@/components/ui/sonner";

interface ToastOptions {
  title: string;
  description?: string;
}

/** Standardized success/error toast helpers on top of the sonner toaster. */
export function useToast() {
  return {
    success: ({ title, description }: ToastOptions) => sonnerToast.success(title, { description }),
    error: ({ title, description }: ToastOptions) => sonnerToast.error(title, { description }),
    info: ({ title, description }: ToastOptions) => sonnerToast(title, { description }),
  };
}
