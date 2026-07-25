import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-11 max-w-[62ch]">
      <p className="mb-3.5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-signal">
        <span aria-hidden="true" className="inline-block h-px w-[18px] bg-signal" />
        {kicker}
      </p>
      <h2 className="mb-3.5 font-display text-[28px] font-semibold">{title}</h2>
      {children ? <p className="text-[15px] text-text-dim">{children}</p> : null}
    </Reveal>
  );
}
