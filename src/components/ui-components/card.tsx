import type { ReactNode } from "react";

type CardProps = {
  label: string;
  value: string;
  children?: ReactNode;
};

const Card = ({ label, value, children }: CardProps) => (
  <article className="min-w-0 border border-[#CDD5CF] bg-white p-[clamp(1rem,1.25vw,2rem)]">
    <h2 className="font-mono text-[clamp(0.75rem,0.9375vw,1.5rem)] leading-normal tracking-wide text-[#526057] uppercase">
      {label}
    </h2>
    <div className="mt-[clamp(0.375rem,0.46875vw,0.75rem)] flex items-end justify-between gap-3">
      <p className="whitespace-nowrap font-mono text-[clamp(1.5rem,2.03125vw,3.25rem)] leading-tight tracking-tight tabular-nums">
        {value}
      </p>
      {children}
    </div>
  </article>
);

export default Card;
