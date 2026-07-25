import type { ReactNode } from "react";

export function CtaBand({
  kicker,
  title,
  children,
  action,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <section className="border-t border-border py-16">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-8 md:grid-cols-2">
        <div>
          <p className="mb-2.5 font-mono text-xs uppercase tracking-widest text-signal">{kicker}</p>
          <h2 className="font-display text-[22px] font-semibold">{title}</h2>
        </div>
        <div>
          <p className="mb-4.5 text-sm text-text-dim">{children}</p>
          {action}
        </div>
      </div>
    </section>
  );
}
