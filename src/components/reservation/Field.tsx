import type { ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string | null;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-ink-soft"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-sm text-rust-dark" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClasses =
  "w-full rounded-md border border-ink-soft/20 bg-cream px-3 py-2.5 text-ink outline-none transition focus:border-rust focus:ring-2 focus:ring-rust/20";
