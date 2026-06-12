"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SubmitButton } from "./SubmitButton";

const STORAGE_KEY = "sgc-popup-closed-at";
const SEVEN_DAYS = 1000 * 60 * 60 * 24 * 7;

const leadSchema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  propertyType: z.enum(["Residential", "Commercial"])
});

type LeadFormData = z.infer<typeof leadSchema>;

export function LeadPopup() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { propertyType: "Residential" }
  });

  useEffect(() => {
    const closedAt = window.localStorage.getItem(STORAGE_KEY);
    const isCoolingDown = closedAt && Date.now() - Number(closedAt) < SEVEN_DAYS;
    if (isCoolingDown) return;
    const timer = window.setTimeout(() => setVisible(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setVisible(false);
  };

  const onSubmit = async (data: LeadFormData) => {
    setFormError("");
    try {
      await new Promise((resolve) => setTimeout(resolve, 850));
      console.info("Lead quote request", data);
      setSubmitted(true);
    } catch {
      setFormError("Something went wrong. Please email us and we will help right away.");
    }
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/35 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-popup-title"
        >
          <motion.div
            className="glass relative w-full max-w-lg overflow-hidden rounded-[2rem] p-6 md:p-8"
            initial={{ y: 28, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.98, opacity: 0 }}
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blossom-100 via-white to-blossom-200" />
            <button
              type="button"
              onClick={close}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/80 text-ink shadow-soft"
              aria-label="Close quote popup"
            >
              <X className="h-5 w-5" />
            </button>
            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-success" />
                <h2 className="font-display text-3xl font-bold text-ink">
                  Thank you!
                </h2>
                <p className="mt-3 text-ink/70">
                  Our team will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-7 rounded-full bg-blossom-400 px-7 py-3 text-sm font-bold text-white shadow-glow"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blossom-500">
                  Limited availability
                </p>
                <h2 id="lead-popup-title" className="font-display text-3xl font-bold text-ink">
                  Get Your Free Cleaning Quote
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink/70">
                  Enter your details and our team will contact you with a customized cleaning quote.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4">
                  <Field label="Full Name" error={errors.fullName?.message}>
                    <input {...register("fullName")} className="input" placeholder="Your name" />
                  </Field>
                  <Field label="Phone Number" error={errors.phone?.message}>
                    <input {...register("phone")} className="input" placeholder="0400 000 000" />
                  </Field>
                  <Field label="Email Address" error={errors.email?.message}>
                    <input {...register("email")} className="input" placeholder="you@email.com" />
                  </Field>
                  <Field label="Property Type" error={errors.propertyType?.message}>
                    <select {...register("propertyType")} className="input">
                      <option>Residential</option>
                      <option>Commercial</option>
                    </select>
                  </Field>
                  {formError ? <p className="text-sm font-semibold text-red-600">{formError}</p> : null}
                  <SubmitButton isSubmitting={isSubmitting} className="w-full bg-blossom-400 hover:bg-blossom-500">
                    Get My Free Quote
                  </SubmitButton>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      {children}
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
