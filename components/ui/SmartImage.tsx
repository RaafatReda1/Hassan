interface Props {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function SmartImage({ src, alt, className = "h-40 w-full", imgClassName = "" }: Props) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-100 to-slate-200/70 ring-1 ring-inset ring-black/[0.04] dark:from-[#0f172a] dark:to-[#080e1a] dark:ring-white/[0.05] ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`relative z-10 h-full w-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)] ${imgClassName}`}
      />
    </div>
  );
}
