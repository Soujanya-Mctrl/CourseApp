import { Text, TextProps } from "react-native";
import { forwardRef } from "react";

interface TypographyProps extends TextProps {
  variant?: "h1" | "h2" | "h3" | "body" | "caption" | "error";
}

export const Typography = forwardRef<Text, TypographyProps>(
  ({ variant = "body", className = "", ...props }, ref) => {
    const variants = {
      h1: "text-3xl font-bold text-gray-900",
      h2: "text-2xl font-semibold text-gray-800",
      h3: "text-xl font-medium text-gray-800",
      body: "text-base text-gray-600",
      caption: "text-sm text-gray-400",
      error: "text-sm text-red-500",
    };

    return (
      <Text
        ref={ref}
        className={`${variants[variant]} ${className}`}
        {...props}
      />
    );
  }
);
