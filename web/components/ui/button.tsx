"use client";

import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "secondary", size = "md", className = "", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-transform duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none select-none";

    const variants = {
      primary: "bg-black text-white hover:bg-neutral-800",
      secondary:
        "bg-white text-black border-2 border-black hover:bg-neutral-50",
      ghost: "text-black hover:bg-neutral-100",
    };

    const sizes = {
      sm: "h-10 px-4 text-base rounded-lg gap-2",
      md: "h-12 px-5 text-lg rounded-lg gap-2",
      lg: "h-14 px-6 text-lg rounded-xl gap-3",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
