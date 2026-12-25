import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-md transition-all duration-200 hover:scale-105",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-primary text-primary-foreground hover:opacity-90":
            variant === "primary",
          "bg-card text-foreground border border-border hover:bg-accent rounded-md":
            variant === "secondary",
          "bg-transparent text-foreground border border-border hover:bg-accent hover:text-accent-foreground rounded-md":
            variant === "outline",
          "px-3 py-1.5 text-sm": size === "sm",
          "px-6 py-3": size === "md",
          "px-8 py-4 text-sm": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
