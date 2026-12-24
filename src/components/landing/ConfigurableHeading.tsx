type ConfigurableHeadingProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export default function ConfigurableHeading({
  title,
  subtitle,
  className,
}: ConfigurableHeadingProps) {
  return (
    <section
      className={`w-full py-16 text-center ${className ?? ""}`.trim()}
    >
      <div className="mx-auto flex w-full max-w-[864px] flex-col items-center gap-6 px-6">
        <h1 className="font-serif text-brand-primary-brown">{title}</h1>
        {subtitle ? (
          <p className="font-sans text-base font-normal leading-relaxed text-brand-primary-brown">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}