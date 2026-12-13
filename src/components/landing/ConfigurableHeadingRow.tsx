import Button from "@/components/Button/Button";
import Row from "@/components/landing/Row";
import { instrumentSerifClassName } from "@/lib/fonts";

type ConfigurableHeadingRowProps = {
  title?: string;
  buttonLabel?: string;
  className?: string;
};

export default function ConfigurableHeadingRow({
  title = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed a ex quis sapien bibendum tincidunt.",
  buttonLabel = "About Ellie's Oats",
  className,
}: ConfigurableHeadingRowProps) {
  return (
    <Row className={className}>
      <div className="mx-auto flex w-full max-w-[864px] flex-col items-center gap-8 text-center">
        <h1 className={`${instrumentSerifClassName} text-brand-primary-brown`}>
          {title}
        </h1>
        <Button variant="secondary">{buttonLabel}</Button>
      </div>
    </Row>
  );
}
