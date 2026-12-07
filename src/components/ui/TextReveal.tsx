"use client";

import React from "react";
import { motion } from "motion/react";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  inViewOnly?: boolean;
}

export function TextReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  inViewOnly = false,
}: TextRevealProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden py-[0.04em]">
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "105%", opacity: 0 }}
              {...(inViewOnly
                ? {
                    whileInView: { y: "0%", opacity: 1 },
                    viewport: { once: true, amount: 0.4 },
                  }
                : {
                    animate: { y: "0%", opacity: 1 },
                  })}
              transition={{
                duration: 0.62,
                delay: delay + index * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
