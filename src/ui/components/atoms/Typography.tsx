import React from "react";

export function Typography({
  children,
  className,
  variant = "body1",
  color = "default",
  align = "left",
  as: Component = "p",
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "body1" | "body2" | "caption";
  color?: "default" | "primary" | "secondary" | "muted" | "error";
  align?: "left" | "center" | "right";
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}) {
  const variantClasses = {
    h1: "text-4xl md:text-5xl lg:text-6xl font-bold leading-tight",
    h2: "text-3xl md:text-4xl font-bold leading-tight",
    h3: "text-2xl md:text-3xl font-semibold leading-snug",
    h4: "text-xl md:text-2xl font-semibold leading-snug",
    h5: "text-lg md:text-xl font-medium leading-relaxed",
    h6: "text-base md:text-lg font-medium leading-relaxed",
    body1: "text-base leading-relaxed",
    body2: "text-sm leading-relaxed",
    caption: "text-xs leading-normal",
  };

  const colorClasses = {
    default: "text-foreground",
    primary: "text-primary",
    secondary: "text-secondary",
    muted: "text-muted-foreground",
    error: "text-red-500",
  };

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return React.createElement(
    Component,
    {
      className: `${variantClasses[variant]} ${colorClasses[color]} ${alignClasses[align]} ${className || ""}`,
    },
    children
  );
}