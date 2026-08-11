import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TextAreaField({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  rows = 5,
  required = false,
  disabled = false,
  error,
}) {
  return (
    <div className="space-y-2">
      <Label>
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>

      <Textarea
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={rows}
        disabled={disabled}
        className={error ? "border-red-500 focus-visible:ring-red-500" : ""}
      />

      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
