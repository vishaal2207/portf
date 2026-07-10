export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050816] text-white">
      <div className="space-y-4 text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl border border-white/10 bg-white/8 shadow-glow animate-pulse" />
        <p className="text-sm uppercase tracking-[0.3em] text-white/55">Loading portfolio</p>
      </div>
    </div>
  );
}
