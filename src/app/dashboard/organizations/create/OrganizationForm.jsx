"use client";

import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import * as yup from "yup";

import InputField from "@/components/common/form/InputField";
import fetchData from "@/services/fetch";
import {
  hideLoading,
  showError,
  showLoading,
  showSuccess,
} from "@/components/common/alert/alert";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createOrganization } from "@/services/organization.service";
// import SelectField from "@/components/common/form/SelectField";
import { getCountries, getStates } from "@/services/master.service";
import SearchableSelect from "@/components/common/form/dropdown/Dropdown";
import Dropdown from "@/components/common/form/dropdown/Dropdown";
import useCountryState from "@/hooks/useCountryState";
import { Loader2 } from "lucide-react";

export default function OrganizationForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const organizationValidation = yup.object({
    organizationname: yup.string().required(),
    email: yup.string().email().required(),
    phone: yup
      .string()
      .required("Phone number is required")
      .matches(/^\d{10}$/, "Phone number must be exactly 10 digits"),
    website: yup.string().url().nullable(),
    address: yup.string().required(),
    city: yup.string().required(),
    pincode: yup.string().required(),
    countryid: yup.string().required(),
    stateid: yup.string().required(),
    gstnumber: yup.string(),
    pannumber: yup.string(),
    tannumber: yup.string(),
    cinnumber: yup.string(),
    registrationnumber: yup.string(),
    licensenumber: yup.string(),
    logourl: yup.string().url(),
  });

  const defaultValues = {
    organizationname: "",
    email: "",
    phone: "",
    website: "",
    address: "",
    city: "",
    pincode: "",
    countryid: "",
    stateid: "",
    gstnumber: "",
    pannumber: "",
    tannumber: "",
    cinnumber: "",
    registrationnumber: "",
    licensenumber: "",
    logourl: "",
  };

  const { control, handleSubmit, reset, watch, setValue } = useForm({
    resolver: yupResolver(organizationValidation),
    defaultValues,
  });

  const countryId = watch("countryid");

  const {
    countries,
    states,
    //   loading,
  } = useCountryState(countryId, setValue);

  const onSubmit = async (data) => {
    const toastId = showLoading("Creating organization...");

    setLoading(true);

    try {
      const response = await createOrganization(data);

      if (response?.success) {
        showSuccess("Organization created successfully.");

        reset();

        // Optional
        router.replace("/dashboard/organizations");

        return;
      }

      showError(response?.message || "Failed to create organization.");
    } catch (error) {
      console.error(error);

      showError(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      hideLoading(toastId);

      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            Basic details about the healthcare organization.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Controller
            name="organizationname"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Organization Name"
                name="organizationname"
                required
                placeholder="Enter organization name"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Email Address"
                name="email"
                type="email"
                required
                placeholder="Enter email address"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Phone Number"
                name="phone"
                required
                placeholder="Enter phone number"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="website"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Website"
                name="website"
                placeholder="https://example.com"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
        </CardContent>
      </Card>

      {/* Address Information */}

      <Card>
        <CardHeader>
          <CardTitle>Address Information</CardTitle>
          <CardDescription>
            Enter the organization's address details.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 overflow-visible">
          <Controller
            name="address"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Address"
                name="address"
                required
                placeholder="Enter address"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
          <Controller
            name="city"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="City"
                name="city"
                required
                placeholder="Enter city"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
          <Controller
            name="pincode"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Pincode"
                name="pincode"
                required
                placeholder="Enter pincode"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
          <Controller
            name="countryid"
            control={control}
            render={({ field, fieldState }) => (
              <Dropdown
                label="Country"
                options={countries}
                value={field.value}
                onChange={field.onChange}
                valueKey="id"
                required
                labelKey="name"
                loading={loading}
                error={fieldState.error?.message}
              />
            )}
          />

          <Controller
            name="stateid"
            control={control}
            render={({ field, fieldState }) => (
              <Dropdown
                label="State"
                options={states}
                value={field.value}
                onChange={field.onChange}
                valueKey="id"
                required
                labelKey="name"
                disabled={!countryId}
                error={fieldState.error?.message}
              />
            )}
          />
        </CardContent>
      </Card>

      {/* Legal Information */}

      <Card>
        <CardHeader>
          <CardTitle>Legal Information</CardTitle>
          <CardDescription>
            Government registration and tax information.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Controller
            name="gstnumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="GST Number"
                name="gstnumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="pannumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="PAN Number"
                name="pannumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="tannumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="TAN Number"
                name="tannumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="cinnumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="CIN Number"
                name="cinnumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="registrationnumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Registration Number"
                name="registrationnumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />

          <Controller
            name="licensenumber"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="License Number"
                name="licensenumber"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
        </CardContent>
      </Card>

      {/* Branding */}

      <Card>
        <CardHeader>
          <CardTitle>Branding</CardTitle>
          <CardDescription>
            Upload or provide the organization logo.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Controller
            name="logourl"
            control={control}
            render={({ field, fieldState }) => (
              <InputField
                label="Logo URL"
                name="logourl"
                placeholder="https://example.com/logo.png"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                error={fieldState.error}
              />
            )}
          />
        </CardContent>
      </Card>

      {/* Actions */}

      <div className="flex justify-end gap-3 border-t pt-6">
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={() => router.back()}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={loading} className="min-w-44">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating...
            </>
          ) : (
            "Create Organization"
          )}
        </Button>
      </div>
    </form>
  );
}
