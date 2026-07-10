import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-24 text-center text-white">
      <div className="max-w-xl space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-blue-300/80">404</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page is missing.</h1>
        <p className="text-white/68">
          The route you were looking for does not exist, but the portfolio home page is ready and waiting.
        </p>
        <Button asChild size="lg" className="rounded-full">
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}
