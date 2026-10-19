import { m } from "motion/react";
import type { ReactNode } from "react";

export const EASE_ENTER = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className, as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" }) {
  const C = m[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: EASE_ENTER, delay }}
    >
      {children}
    </C>
  );
}
