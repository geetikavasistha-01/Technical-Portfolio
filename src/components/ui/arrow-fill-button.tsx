"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ArrowFillButtonProps {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  title?: string;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
  icon?: React.ReactNode;
  variant?: "primary" | "surface";
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

export function ArrowFillButton({
  children,
  href,
  target,
  rel,
  download,
  onClick,
  type = "button",
  disabled = false,
  title,
  "aria-label": ariaLabel,
  "aria-expanded": ariaExpanded,
  "aria-controls": ariaControls,
  icon,
  variant = "primary",
  size = "sm",
  className,
}: ArrowFillButtonProps) {
  const isPrimary = variant === "primary";

  const containerClasses = cn(
    "group relative inline-flex items-center justify-between overflow-hidden rounded-full font-medium transition-colors duration-300 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap",
    size === "xs" && "h-8 gap-2 pl-3 pr-1 text-xs",
    size === "sm" && "h-9 gap-3 pl-4 pr-1.5 text-xs sm:text-sm",
    size === "md" && "h-11 gap-3 pl-5 pr-2 text-sm",
    size === "lg" && "h-14 gap-3 w-full pl-5 pr-2.5 text-sm",
    isPrimary
      ? "bg-primary text-white hover:text-primary border border-primary"
      : "bg-background/95 text-foreground hover:text-primary-foreground border border-border/80",
    disabled ? "opacity-55 cursor-not-allowed" : "cursor-pointer",
    className
  );

  const circleSize =
    size === "lg"
      ? "size-9"
      : size === "md"
        ? "size-8"
        : size === "xs"
          ? "size-5"
          : "size-6";

  const content = (
    <>
      {/* Expanding fill backdrop anchored to the arrow circle */}
      {!disabled && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 ease-out group-hover:scale-[32]",
            size === "lg"
              ? "right-2.5 size-9"
              : size === "md"
                ? "right-2 size-8"
                : size === "xs"
                  ? "right-1 size-5"
                  : "size-6",
            isPrimary ? "bg-white" : "bg-foreground"
          )}
        />
      )}

      <span className="relative z-10 flex min-w-0 items-center gap-1.5 truncate">
        {icon && <span className="shrink-0">{icon}</span>}
        <span className="truncate">{children}</span>
      </span>

      <span
        aria-hidden="true"
        className={cn(
          "relative z-10 flex shrink-0 items-center justify-center rounded-full transition-colors duration-300",
          circleSize,
          isPrimary
            ? "bg-white text-primary"
            : "bg-primary/15 text-primary group-hover:bg-primary group-hover:text-white"
        )}
      >
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </>
  );

  if (href && !disabled) {
    const isInternal = href.startsWith("/") && !download;
    if (isInternal) {
      return (
        <Link
          href={href}
          aria-label={ariaLabel}
          title={title}
          className={containerClasses}
        >
          {content}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        aria-label={ariaLabel}
        title={title}
        className={containerClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      title={title}
      className={containerClasses}
    >
      {content}
    </button>
  );
}
