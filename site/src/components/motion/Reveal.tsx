"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Distância da subida, em px. */
  y?: number;
  as?: "div" | "li" | "figure" | "article";
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Entrada suave quando o bloco chega à tela. Acontece uma vez. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Tag>
  );
}
