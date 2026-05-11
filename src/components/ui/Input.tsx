import { TextInput, TextInputProps, View } from "react-native";
import { Typography } from "./Typography";
import { forwardRef } from "react";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, containerClassName = "", className = "", ...props }, ref) => {
    return (
      <View className={`w-full gap-2 ${containerClassName}`}>
        {label && (
          <Typography variant="h3" className="text-sm text-gray-700">
            {label}
          </Typography>
        )}
        <TextInput
          ref={ref}
          className={`w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900 focus:border-blue-600 ${
            error ? "border-red-500" : ""
          } ${className}`}
          placeholderTextColor="#9ca3af"
          {...props}
        />
        {error && (
          <Typography variant="error">
            {error}
          </Typography>
        )}
      </View>
    );
  }
);
