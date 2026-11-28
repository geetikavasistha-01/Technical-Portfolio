"use client";

import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";

export function ModeToggle({ className }: { className?: string }) {
  return <AnimatedThemeToggler className={className} />;
}
