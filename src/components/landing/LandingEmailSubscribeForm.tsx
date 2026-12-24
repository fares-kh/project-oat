"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";

export type LandingSubscribeApi = "events" | "subscription";

const API_PATH: Record<LandingSubscribeApi, string> = {
  events: "/api/subscribe-events",
  subscription: "/api/subscribe-subscription",
};

type LandingEmailSubscribeFormProps = {
  subscribeApi: LandingSubscribeApi;
  inputId: string;
  submitLabel?: string;
  className?: string;
  /** Shown on the admin notification email */
  adminSource?: string;
  /** Success message colour on brown (onDark) vs coral (onLight) panels */
  messageTone?: "onDark" | "onLight";
};

export default function LandingEmailSubscribeForm({
  subscribeApi,
  inputId,
  submitLabel = "Subscribe",
  className = "",
  adminSource,
  messageTone = "onLight",
}: LandingEmailSubscribeFormProps) {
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
      const response = await fetch(API_PATH[subscribeApi], {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          ...(adminSource ? { source: adminSource } : {}),
        }),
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
    <form
      onSubmit={handleSubmit}
      className={`w-full max-w-md space-y-4 ${className}`.trim()}
      noValidate
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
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
              ? messageTone === "onDark"
                ? "text-brand-primary-oat-light"
                : "text-brand-primary-brown"
              : "text-brand-error"
          }`}
          role="status"
        >
          {message.text}
        </p>
      ) : null}
    </form>
  );
}