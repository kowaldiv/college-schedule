import React from "react";

export function Button({
  children,
  className,
  variant,
  type,
  value,
  onClick,
  disabled,
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "blue" | "default";
  type?: "submit" | "button";
  value?: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`rounded-md p-2 sm:p-3.5 sm:py-2 sm:text-lg 
        hover:cursor-pointer hover:opacity-80 
        active:opacity-70! active:scale-95 
        transition duration-100 select-none text-nowrap
        disabled:pointer-events-none disabled:opacity-45
        ${
          variant === "blue"
            ? ` bg-primary shadow-[0_4px_14px_rgba(127,231,255,0.4)] 
            text-black font-semibold`
            : variant === "default"
              ? "text-foreground border border-border"
              : ""
        } 
        ${className}`}
      onClick={onClick}
    >
      {children}
      {value}
    </button>
  );
}
