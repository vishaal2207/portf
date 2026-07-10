"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useActiveSection } from "@/lib/use-active-section";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(navigation.map((item) => item.href.slice(1)));

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="#home" className="group flex items-center gap-3 font-semibold tracking-tight text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-sm shadow-glow transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            VS
          </span>
          <span className="hidden sm:block">Vishaal S</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl lg:flex">
          {navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                  isActive ? "bg-accent text-white shadow-glow" : "text-white/68 hover:bg-white/8 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button asChild variant="glass" className="rounded-full px-5">
            <a href="#contact">Let&apos;s Talk</a>
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <Button
            variant="glass"
            size="icon"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle mobile navigation"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-white/10 bg-[#050816]/95 px-4 pb-4 pt-2 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "max-h-[34rem] opacity-100" : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <div className="section-shell flex flex-col gap-2">
          {navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300",
                  isActive ? "bg-accent text-white" : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
