"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

interface AnimatedThemeTogglerProps {
  className?: string;
}

export function AnimatedThemeToggler({
  className,
}: AnimatedThemeTogglerProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  const toggleTheme = useCallback(() => {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.style.colorScheme = nextTheme;
    setTheme(nextTheme);
  }, [isDark, setTheme]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "relative inline-flex items-center justify-center rounded-full cursor-pointer transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
    >
      {isDark ? (
        <Sun className="size-full text-[#E5E7EB]" stroke="currentColor" aria-hidden="true" />
      ) : (
        <Moon className="size-full text-[#111827]" stroke="currentColor" aria-hidden="true" />
      )}
    </button>
  );
}
