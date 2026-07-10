"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingTextProps {
  items: string[];
  className?: string;
}

export function TypingText({ items, className }: TypingTextProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = items[index % items.length];
    const timeout = window.setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) {
            window.setTimeout(() => setDeleting(true), 1200);
          }
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setIndex((value) => (value + 1) % items.length);
          }
        }
      },
      deleting ? 48 : 70,
    );

    return () => window.clearTimeout(timeout);
  }, [deleting, index, items, text]);

  return <span className={cn("inline-flex min-h-[1.5em] items-center", className)}>{text}<span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent align-middle" /></span>;
}
