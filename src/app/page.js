"use client";
import { useState } from "react";

import Image from "next/image";
import { Mail, ShieldCheck } from "lucide-react";

import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

import { yupResolver } from "@hookform/resolvers/yup";

import {
  showSuccess,
  showError,
  showLoading,
  hideLoading,
} from "@/components/common/alert/alert";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import InputField from "@/components/common/form/InputField";
import OTPInputField from "@/components/common/form/OTPInputField";

import { dummyAuth } from "@/constants/dummyAuth";

import { useRouter } from "next/navigation";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const loginValidation = yup.object({
    email: yup
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .required("Email address is required."),

    otp: yup
      .string()
      .required("OTP is required.")
      .length(6, "OTP must be exactly 6 digits.")
      .matches(/^[0-9]+$/, "OTP must contain only numbers."),
  });

  const { control, handleSubmit, setError, reset } = useForm({
    resolver: yupResolver(loginValidation),

    defaultValues: {
      email: "",
      otp: "",
    },
  });
  const onSubmit = async (data) => {
    const toastId = showLoading("Verifying credentials...");

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (data.email !== dummyAuth.email) {
        setError("email", {
          type: "manual",
          message: "Email address not found.",
        });

        hideLoading(toastId);

        showError("Email address not found.");

        return;
      }

      if (data.otp !== dummyAuth.otp) {
        setError("otp", {
          type: "manual",
          message: "Invalid OTP.",
        });

        hideLoading(toastId);

        showError("Invalid OTP.");

        return;
      }

      hideLoading(toastId);

      showSuccess("Login successful.");

      console.log(data);

      reset();

      router.push("/dashboard");
    } catch (error) {
      hideLoading(toastId);

      showError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left */}

        <div className="hidden bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-16 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold">HMS Auth Service</h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-blue-100">
              Secure authentication platform for hospitals, doctors,
              administrators and healthcare staff.
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src="https://i0.wp.com/iihmrdelhi.edu.in/blog/wp-content/uploads/2020/01/hospital-management-course-overview.jpg?w=1920&ssl=1"
              alt="Authentication"
              className="w-full h-auto"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5" />
              Enterprise Grade Security
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5" />
              JWT Authentication
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5" />
              Role Based Access Control
            </div>
          </div>
        </div>

        {/* Right */}

        <div className="flex items-center justify-center p-6">
          <Card className="w-full max-w-md">
            <CardContent className="p-8">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold">Welcome Back</h2>

                <p className="mt-2 text-slate-500">Login to continue</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputField
                      label="Email Address"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter your email"
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={fieldState.error}
                    />
                  )}
                />

                <Controller
                  name="otp"
                  control={control}
                  render={({ field, fieldState }) => (
                    <OTPInputField
                      label="OTP"
                      value={field.value}
                      onChange={field.onChange}
                      error={fieldState.error}
                    />
                  )}
                />

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  disabled={loading}
                >
                  Send OTP
                </Button>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Verifying..." : "Verify & Login"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
