import React from "react";

interface FlowSectionProps {
  children: React.ReactNode;
  id?: string;
  bgClassName?: string;
  noPadding?: boolean;
}

/**
 * Plain wrapper. The old version ran a framer-motion scroll parallax on
 * every section, which cost a lot on mobile for an effect nobody saw.
 * The inner section components already carry their own ids.
 */
export default function ParallaxFlowSection({ children, bgClassName = "bg-[#F8F7F4]" }: FlowSectionProps) {
  return <div className={`relative w-full ${bgClassName}`}>{children}</div>;
}
