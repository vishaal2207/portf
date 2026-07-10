import { cn } from "@/lib/utils";

export function AnimatedBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-aurora-radial opacity-90" />
      <div className="absolute left-[-12%] top-[-8%] h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-blob" />
      <div className="absolute right-[-10%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/10 blur-3xl animate-blob [animation-delay:4s]" />
      <div className="absolute bottom-[-14%] left-[30%] h-[24rem] w-[24rem] rounded-full bg-sky-500/10 blur-3xl animate-blob [animation-delay:8s]" />
      <div className="absolute inset-0 bg-grid-fine bg-[size:64px_64px] opacity-[0.08] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
}
