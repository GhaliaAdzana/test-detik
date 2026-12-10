"use client";

import { useEffect, useRef, useState } from "react";

type CardImageProps = {
  src: string;
  className?: string;
};

export default function CardImage({ src, className = "" }: CardImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) setReady(true);
  }, [src]);

  const position = className.includes("absolute") ? "" : "relative";

  return (
    <span className={`${position} block overflow-hidden bg-white-dark-2 ${className}`}>
      {ready ? null : <span className="absolute inset-0 animate-pulse bg-black-lighter-5" aria-hidden="true" />}
      <img
        ref={imageRef}
        src={src}
        alt=""
        onLoad={() => setReady(true)}
        className="absolute inset-0 size-full object-cover transition duration-300 ease-out group-hover:scale-105"
      />
    </span>
  );
}
