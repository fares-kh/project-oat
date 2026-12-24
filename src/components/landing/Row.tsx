import type { ReactNode } from "react";

type RowProps = {
  children: ReactNode;
  className?: string;
};

export default function Row({ children, className }: RowProps) {
  const classes = ["p-6", className].filter(Boolean).join(" ");
  return <section className={classes}>{children}</section>;
}
