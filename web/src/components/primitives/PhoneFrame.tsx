import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export function PhoneFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
}: PhoneFrameProps) {
  if (!alt) {
    console.error("PhoneFrame: 'alt' prop is required for accessibility.");
  }

  return (
    <div className={cn(
      "relative mx-auto border-[8px] border-neutral-900 rounded-[2.5rem] shadow-2xl overflow-hidden bg-neutral-900",
      "aspect-[9/19.5] w-full max-w-[300px]",
      className
    )}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
