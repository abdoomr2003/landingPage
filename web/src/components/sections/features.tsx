"use client";

import dynamic from "next/dynamic";
import { FeaturesScrollerStatic } from "@/components/animations/FeaturesScrollerStatic";

const FeaturesScroller = dynamic(
  () => import("@/components/animations/FeaturesScroller"),
  { ssr: false, loading: () => <FeaturesScrollerStatic /> }
);

export default function Features() {
  return (
    <FeaturesScroller>
      <FeaturesScrollerStatic />
    </FeaturesScroller>
  );
}
