import type { ReactNode } from "react";

export type BadgeProps = {
  children: ReactNode;
  color: string;
  className?: string;
};

export function Badge({ children, color, className }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${color}${className ? ` ${className}` : ""}`}
    >
      {children}
    </span>
  );
}
