"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";

type ConfigurableEmailInputProps = {
  title: string;
  subtitle?: string;
  submitLabel?: string;
  className?: string;
};

export default function ConfigurableEmailInput({
  title,
  subtitle,
  submitLabel = "Subscribe",
  className,
}: ConfigurableEmailInputProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address" });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/subscribe-events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Thank you! We'll be in touch soon.",
        });
        setEmail("");
      } else {
        setMessage({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setMessage({
        type: "error",
        text: "Failed to submit. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="events-subscribe"
      className={`w-full overflow-hidden bg-brand-secondary-coral text-text-black lg:max-h-[432px] ${className ?? ""}`.trim()}
    >
      <div className="flex min-h-0 flex-col gap-16 p-[50px] lg:max-h-[432px] lg:flex-row lg:items-stretch">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-6 lg:overflow-y-auto">
          <h1 className="!text-left font-serif text-4xl font-normal leading-tight text-text-black md:text-5xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="max-w-prose text-left font-sans text-base font-normal leading-relaxed text-text-black">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="flex w-full min-h-0 shrink-0 items-center justify-center lg:w-1/2 lg:flex-none">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4"
            noValidate
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <label htmlFor="events-subscribe-email" className="sr-only">
                Email address
              </label>
              <input
                id="events-subscribe-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                disabled={isSubmitting}
                autoComplete="email"
                className="min-w-0 flex-1 rounded-none border border-brand-primary-brown bg-background px-4 py-4.5 font-sans text-base text-text-dark placeholder:text-brand-grey focus:outline-none focus:ring-2 focus:ring-brand-primary-brown/30 disabled:opacity-60"
              />
              <Button
                type="submit"
                variant="secondary"
                className="shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : submitLabel}
              </Button>
            </div>

            {message ? (
              <p
                className={`font-sans text-sm font-medium ${
                  message.type === "success"
                    ? "text-brand-primary-brown"
                    : "text-brand-error"
                }`}
                role="status"
              >
                {message.text}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}