import { useState } from "react";
import { cn } from "@/lib/cn";

type SafeImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function SafeImage({ src, alt, className, priority = false }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn("flex items-center justify-center bg-navy-2 px-4 text-center text-sm text-slate-300", className)}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
    />
  );
}
