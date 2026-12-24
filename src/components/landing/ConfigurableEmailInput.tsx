"use client";

import LandingEmailSubscribeForm from "@/components/landing/LandingEmailSubscribeForm";

type ConfigurableEmailInputProps = {
  title: string;
  subtitle?: string;
  submitLabel?: string;
  adminSource?: string;
  className?: string;
};

export default function ConfigurableEmailInput({
  title,
  subtitle,
  submitLabel = "Subscribe",
  adminSource = "Website events signup",
  className,
}: ConfigurableEmailInputProps) {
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
          <LandingEmailSubscribeForm
            subscribeApi="events"
            inputId="events-subscribe-email"
            submitLabel={submitLabel}
            adminSource={adminSource}
            messageTone="onLight"
          />
        </div>
      </div>
    </section>
  );
}