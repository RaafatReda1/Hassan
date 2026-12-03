interface Props {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function SmartImage({ src, alt, className = "h-40 w-full", imgClassName = "" }: Props) {
  return (
    <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-xl"
      />
      <img
        src={src}
        alt={alt}
        className={`relative z-10 h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
