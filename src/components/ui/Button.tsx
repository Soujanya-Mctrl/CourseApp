import { TouchableOpacity, TouchableOpacityProps, ActivityIndicator } from "react-native";
import { Typography } from "./Typography";
import { forwardRef } from "react";

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  isLoading?: boolean;
  labelClassName?: string;
}

export const Button = forwardRef<TouchableOpacity, ButtonProps>(
  ({ label, variant = "primary", isLoading, className = "", labelClassName = "", disabled, ...props }, ref) => {
    const variants = {
      primary: "bg-blue-600",
      secondary: "bg-gray-800",
      outline: "border border-blue-600 bg-transparent",
      ghost: "bg-transparent",
    };

    const labelVariants = {
      primary: "text-white",
      secondary: "text-white",
      outline: "text-blue-600",
      ghost: "text-blue-600",
    };

    return (
      <TouchableOpacity
        ref={ref}
        activeOpacity={0.7}
        disabled={disabled || isLoading}
        className={`flex-row items-center justify-center rounded-xl px-6 py-4 ${variants[variant]} ${
          disabled ? "opacity-50" : ""
        } ${className}`}
        {...props}
      >
        {isLoading ? (
          <ActivityIndicator color={variant === "outline" || variant === "ghost" ? "#2563eb" : "white"} />
        ) : (
          <Typography
            variant="h3"
            className={`font-semibold ${labelVariants[variant]} ${labelClassName}`}
          >
            {label}
          </Typography>
        )}
      </TouchableOpacity>
    );
  }
);
