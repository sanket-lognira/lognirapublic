import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  as?: "div" | "article";
  intensity?: number;
};

export function TiltCard({
  children,
  className,
  contentClassName,
  as = "div",
  intensity = 10,
}: TiltCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)",
  });

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * intensity;
    const rotateX = (0.5 - y) * intensity;
    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`,
      ["--glare-x" as string]: `${x * 100}%`,
      ["--glare-y" as string]: `${y * 100}%`,
    });
  };

  const onLeave = () => {
    setStyle({
      transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)",
      ["--glare-x" as string]: "50%",
      ["--glare-y" as string]: "0%",
    });
  };

  const Comp = as;

  return (
    <Comp
      ref={ref as never}
      className={cn("card-3d", className)}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="card-3d-shine" aria-hidden="true" />
      <div className={cn("card-3d-body relative z-[1] h-full", contentClassName)}>{children}</div>
    </Comp>
  );
}
