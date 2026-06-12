import { Loader2 } from "lucide-react";

type SubmitButtonProps = {
  isSubmitting: boolean;
  children: React.ReactNode;
  className?: string;
};

export function SubmitButton({
  isSubmitting,
  children,
  className = ""
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-blossom-500 disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
    >
      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
