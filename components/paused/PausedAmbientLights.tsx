export function PausedAmbientLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-ambient-spin absolute left-1/2 top-1/2 h-[680px] w-[680px] rounded-full bg-[conic-gradient(from_0deg,rgba(255,255,255,0.10),transparent_32%,rgba(226,232,240,0.08),transparent_68%,rgba(148,163,184,0.07),transparent)] blur-[95px]" />
      <div className="animate-ambient-a absolute -top-28 start-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(226,232,240,0.04)_50%,transparent_75%)] blur-[110px]" />
      <div className="animate-ambient-b absolute top-1/4 end-[-10%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.10)_0%,rgba(148,163,184,0.03)_50%,transparent_75%)] blur-[105px]" />
      <div className="animate-ambient-c absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.10)_0%,rgba(255,255,255,0.03)_50%,transparent_75%)] blur-[120px]" />
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]" />
      <div className="absolute inset-0 shadow-[inset_0_0_130px_rgba(0,0,0,0.9)]" />
    </div>
  );
}
