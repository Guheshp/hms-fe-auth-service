"use client";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { Label } from "@/components/ui/label";

export default function OTPInputField({
  label,
  name,
  length = 6,
  value,
  onChange,
  error,
  disabled = false,
}) {
  return (
    <div className="space-y-2">
      {label && <Label htmlFor={name}>{label}</Label>}

      <InputOTP
        id={name}
        maxLength={length}
        value={value}
        onChange={onChange}
        disabled={disabled}
      >
        <InputOTPGroup className="w-full justify-between">
          {Array.from({ length }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="h-12 w-12 rounded-md border text-lg"
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      {error && <p className="text-sm text-red-500">{error.message}</p>}
    </div>
  );
}
