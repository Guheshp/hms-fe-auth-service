import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputField({
  label,
  name,
  type = "text",
  placeholder = "",
  value = "",
  onChange,
  onBlur,
  required = false,
  disabled = false,
  maxLength,
  error,
  className = "",
}) {
  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={name}>
          {label}

          {required && <span className=" text-red-500">*</span>}
        </Label>
      )}

      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        autoComplete="off"
        className={`h-11 ${
          error ? "border-red-500 focus-visible:ring-red-500" : ""
        } ${className}`}
      />

      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
