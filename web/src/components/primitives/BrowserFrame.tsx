import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export function BrowserFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
}: BrowserFrameProps) {
  return (
    <div className={cn(
      "relative mx-auto rounded-lg shadow-2xl overflow-hidden border border-neutral-200 bg-white flex flex-col",
      className
    )}>
      {/* Browser Chrome */}
      <div className="flex items-center gap-1.5 px-4 h-8 border-b border-neutral-100 bg-neutral-50">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400" aria-hidden="true" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" aria-hidden="true" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" aria-hidden="true" />
      </div>
      <div className="relative">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}
