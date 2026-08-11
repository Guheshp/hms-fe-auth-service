import {
  LayoutDashboard,
  Building2,
  Building,
  Users,
  Shield,
  KeyRound,
  UserCog,
  Settings,
} from "lucide-react";

const sidebarLinks = [
  {
    id: 1,
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: 2,
    label: "Organizations",
    href: "/dashboard/organizations",
    icon: Building2,
  },
  {
    id: 3,
    label: "Departments",
    href: "/dashboard/departments",
    icon: Building,
  },
  {
    id: 4,
    label: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    id: 5,
    label: "Roles",
    href: "/dashboard/roles",
    icon: Shield,
  },
  {
    id: 6,
    label: "Permissions",
    href: "/dashboard/permissions",
    icon: KeyRound,
  },
  {
    id: 7,
    label: "User Roles",
    href: "/dashboard/user-roles",
    icon: UserCog,
  },
  {
    id: 8,
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default sidebarLinks;
