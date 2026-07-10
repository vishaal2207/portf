"use client";

import { motion } from "framer-motion";
import { Code2, Sparkles, TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const codeLines = [
  "public class Portfolio {",
  "  private final String focus = \"Scalable systems\";",
  "  private final String stack = \"Java, React, AI\";",
  "  void build() {",
  "    shipCleanArchitecture();",
  "    solveRealProblems();",
  "  }",
  "}",
];

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="relative mx-auto w-full max-w-[520px]"
    >
      <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-transparent blur-3xl" />
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card relative overflow-hidden rounded-[2rem] p-5 shadow-glass"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2 text-white/70">
            <TerminalSquare className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium">Developer Workspace</span>
          </div>
          <Sparkles className="h-4 w-4 text-cyan-300" />
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-white/10 bg-[#030712]/70 p-5 shadow-inner shadow-black/20">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <pre className="overflow-hidden text-[0.78rem] leading-6 text-white/78 sm:text-sm">
              {codeLines.map((line, index) => (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 * index, duration: 0.45 }}
                  className={cn("font-mono", line.includes("build") ? "text-blue-300" : "text-white/72")}
                >
                  {line}
                </motion.div>
              ))}
            </pre>
          </div>

          <div className="relative flex min-h-[20rem] items-end overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_50%)]" />
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-4 top-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl"
            >
              <Code2 className="h-6 w-6 text-blue-300" />
            </motion.div>
            <div className="relative z-10 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#060d22]/80 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Focus</p>
                <p className="mt-2 text-lg font-semibold text-white">Backend, AI, and polished frontends</p>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
                Production-ready engineering
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["Latency", "Low, optimized"],
            ["UX", "Recruiter-friendly"],
            ["Motion", "Premium and fluid"],
          ].map(([label, value], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + index * 0.1, duration: 0.45 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-white/40">{label}</p>
              <p className="mt-2 text-sm font-medium text-white/80">{value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
