import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { navigation, site } from "@/lib/site";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816]/95">
      <div className="section-shell py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <Link href="#home" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/8 shadow-glow">
                VS
              </span>
              Vishaal S
            </Link>
            <p className="max-w-xl text-sm leading-7 text-white/64">
              Software Engineer focused on Java backend development, full stack product engineering, and AI-driven solutions.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="glass" size="sm" className="rounded-full">
                <a href={`mailto:${site.email}`}>
                  <Mail className="h-4 w-4" />
                  {site.email}
                </a>
              </Button>
              <ThemeToggle />
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">Quick Navigation</p>
            <div className="flex flex-wrap gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/72 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="default" size="sm" className="rounded-full">
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="glass" size="sm" className="rounded-full">
                <a href="#home">Back to Top</a>
              </Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-4 text-sm text-white/52 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Vishaal S. All Rights Reserved.</p>
          <p>Built using Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
