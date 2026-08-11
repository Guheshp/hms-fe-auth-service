import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import PageHeader from "@/components/common/PageHeader/PageHeader";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import OrganizationForm from "./OrganizationForm";

export default function CreateOrganizationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <PageHeader
        title="Create Organization"
        description="Register a new hospital or healthcare organization to start using the HMS platform."
        breadcrumbs={[
          {
            label: "Dashboard",
            href: "/dashboard",
          },
          {
            label: "Organizations",
            href: "/dashboard/organizations",
          },
          {
            label: "Create Organization",
          },
        ]}
        actions={
          <Link href="/dashboard/organizations">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
          </Link>
        }
      />
      <OrganizationForm />
    </div>
  );
}
