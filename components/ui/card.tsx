import { type HTMLAttributes } from "react";

export function Card({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
