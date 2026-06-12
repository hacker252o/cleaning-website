"use client";

import { useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { SubmitButton } from "./SubmitButton";

const required = (label: string) => z.string().min(1, `${label} is required`);

const quoteSchema = z.object({
  propertyType: z.enum(["Commercial", "Residential"]),
  bedrooms: required("Bedrooms"),
  bathrooms: required("Bathrooms"),
  livingSpaces: required("Living spaces"),
  cleanType: required("Type of clean"),
  frequency: required("Frequency"),
  firstName: required("First name"),
  lastName: required("Last name"),
  address: required("Address"),
  postCode: required("Post code"),
  email: z.string().email("Enter a valid email"),
  phone: required("Phone"),
  referral: required("Referral source")
});

type QuoteFormData = z.infer<typeof quoteSchema>;
type FieldName = keyof QuoteFormData;

const numberOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];
const cleanTypes = [
  "Basic Clean (Bathroom OR Kitchen ONLY)",
  "General Clean (all general tasks in the entire property)",
  "Deep Clean (top to bottom)",
  "Bond Clean (move out or selling)",
  "Builders Clean (just renovated or newly built)",
  "Valentine Day Surprise (February ONLY)"
];
const frequencies = ["Weekly", "Fortnightly", "Monthly", "Once Off Bond Clean"];
const referrals = ["Facebook", "TikTok", "Google", "Family/Friend", "Flyer", "Other"];

const stepFields: FieldName[][] = [
  ["propertyType", "bedrooms", "bathrooms", "livingSpaces"],
  ["cleanType", "frequency"],
  ["firstName", "lastName", "address", "postCode", "email", "phone", "referral"]
];

export function QuoteForm() {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
    watch
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      propertyType: "Residential",
      bedrooms: "3",
      bathrooms: "2",
      livingSpaces: "1",
      cleanType: "General Clean (all general tasks in the entire property)",
      frequency: "Fortnightly",
      referral: "Google"
    }
  });

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((value) => Math.min(value + 1, 2));
  };

  const onSubmit = async (data: QuoteFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.info("Detailed quote request", data);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="glass mx-auto max-w-3xl rounded-[2rem] p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-success" />
        <h3 className="font-display text-3xl font-bold text-ink">
          Your quote request is in.
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-ink/70">
          Thank you. Steph&apos;s Glowing Cleans will contact you shortly with a tailored cleaning quote.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass mx-auto max-w-4xl rounded-[2rem] p-5 md:p-8">
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {["Property", "Cleaning", "Contact"].map((label, index) => (
          <div key={label} className="flex items-center gap-3">
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ${
                index <= step ? "bg-blossom-400 text-white" : "bg-blossom-100 text-ink/60"
              }`}
            >
              {index + 1}
            </span>
            <span className="text-sm font-bold text-ink">{label}</span>
          </div>
        ))}
      </div>

      {step === 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          <ChoiceGroup
            label="Property Type"
            value={watch("propertyType")}
            options={["Commercial", "Residential"]}
            register={register("propertyType")}
          />
          <SelectField label="Bedrooms" error={errors.bedrooms?.message} register={register("bedrooms")} options={numberOptions} />
          <SelectField label="Bathrooms" error={errors.bathrooms?.message} register={register("bathrooms")} options={numberOptions} />
          <SelectField label="Living Spaces / Levels / Kitchens" error={errors.livingSpaces?.message} register={register("livingSpaces")} options={numberOptions} />
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-5">
          <SelectField label="Type of Clean" error={errors.cleanType?.message} register={register("cleanType")} options={cleanTypes} />
          <SelectField label="Frequency" error={errors.frequency?.message} register={register("frequency")} options={frequencies} />
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-5 md:grid-cols-2">
          <TextField label="First Name" error={errors.firstName?.message} register={register("firstName")} />
          <TextField label="Last Name" error={errors.lastName?.message} register={register("lastName")} />
          <TextField label="Address" error={errors.address?.message} register={register("address")} className="md:col-span-2" />
          <TextField label="Post Code" error={errors.postCode?.message} register={register("postCode")} />
          <TextField label="Email" error={errors.email?.message} register={register("email")} />
          <TextField label="Phone" error={errors.phone?.message} register={register("phone")} />
          <SelectField label="How Did You Find Us?" error={errors.referral?.message} register={register("referral")} options={referrals} />
        </div>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => setStep((value) => Math.max(value - 1, 0))}
          disabled={step === 0}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-ink shadow-soft transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </button>
        {step < 2 ? (
          <button
            type="button"
            onClick={next}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blossom-400 px-7 py-3 text-sm font-bold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-blossom-500"
          >
            Continue
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <SubmitButton isSubmitting={isSubmitting} className="bg-blossom-400 hover:bg-blossom-500">
            Request My Free Quote
          </SubmitButton>
        )}
      </div>
    </form>
  );
}

function TextField({
  label,
  error,
  register,
  className = ""
}: {
  label: string;
  error?: string;
  register: UseFormRegisterReturn;
  className?: string;
}) {
  return (
    <label className={`grid gap-2 text-sm font-bold text-ink ${className}`}>
      {label}
      <input className="input" {...register} />
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}

function SelectField({
  label,
  error,
  register,
  options
}: {
  label: string;
  error?: string;
  register: UseFormRegisterReturn;
  options: string[];
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      <select className="input" {...register}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}

function ChoiceGroup({
  label,
  value,
  options,
  register
}: {
  label: string;
  value: string;
  options: string[];
  register: UseFormRegisterReturn;
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-bold text-ink">{label}</legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <label
            key={option}
            className={`grid min-h-12 cursor-pointer place-items-center rounded-full border px-4 text-sm font-bold transition ${
              value === option
                ? "border-blossom-400 bg-blossom-400 text-white shadow-glow"
                : "border-blossom-100 bg-white text-ink/70"
            }`}
          >
            <input type="radio" value={option} className="sr-only" {...register} />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
