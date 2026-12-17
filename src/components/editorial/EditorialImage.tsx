type EditorialImageProps = {
  src?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
};

export default function EditorialImage({ src, alt, aspectClass = "aspect-[4/3]", className = "", priority = false }: EditorialImageProps) {
  if (!src) {
    return (
      <div className={`${aspectClass} flex w-full items-center justify-center rounded-sm border border-black-lighter-5 bg-white-dark-1 p-6 text-center ${className}`} role="img" aria-label={alt}>
        <p className="max-w-[24ch] text-xs font-medium text-black-lighter-2">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden rounded-sm bg-white-dark-2 ${className}`}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]" />
    </div>
  );
}
