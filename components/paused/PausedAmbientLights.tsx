export function PausedAmbientLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="animate-ambient-spin absolute left-1/2 top-1/2 h-[680px] w-[680px] rounded-full bg-[conic-gradient(from_0deg,rgba(16,185,129,0.22),transparent_32%,rgba(212,175,55,0.20),transparent_68%,rgba(6,78,59,0.26),transparent)] blur-[90px]" />
      <div className="animate-ambient-a absolute -top-28 start-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.34)_0%,rgba(3,35,28,0.18)_48%,transparent_72%)] blur-[110px]" />
      <div className="animate-ambient-b absolute top-1/4 end-[-10%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.26)_0%,rgba(212,175,55,0.08)_50%,transparent_75%)] blur-[100px]" />
      <div className="animate-ambient-c absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.22)_0%,rgba(3,35,28,0.14)_50%,transparent_75%)] blur-[120px]" />
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]" />
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.65)]" />
    </div>
  );
}
