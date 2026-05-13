"use client";

import { useState } from "react";
import Image from "next/image";

interface WatchCardProps {
  src: string;
  collection: string;
  model: string;
  watchRef: string;
  alt: string;
}

export default function WatchCard({
  src,
  collection,
  model,
  watchRef,
  alt,
}: WatchCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group cursor-pointer">
      <div className="relative aspect-square bg-[#f4f0ec] p-8">
        {!imgError ? (
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
              className="object-contain transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div className="h-full w-full bg-[#f4f0ec]" role="img" aria-label={alt} />
        )}
      </div>

      <div className="pt-5">
        <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink/60">
          {collection}
        </p>
        <p className="mt-2 font-serif text-[22px] text-ink underline [text-decoration-color:transparent] transition-all duration-[400ms] ease-out group-hover:[text-decoration-color:currentColor]">
          {model}
        </p>
        <p className="mt-1 font-mono text-[12px] text-ink/50">
          {watchRef}
        </p>
      </div>
    </article>
  );
}
