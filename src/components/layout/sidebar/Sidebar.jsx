"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import sidebarLinks from "./SidebarLinks";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-16 left-0 h-[calc(100vh-64px)] w-20 border-r border-slate-200 bg-white">
      {/* Logo */}

      {/* Navigation */}

      <TooltipProvider delayDuration={100}>
        <nav className="mt-3 flex flex-col items-center gap-2 px-2">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all ${
                      active
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-slate-500 hover:bg-slate-100 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={18} strokeWidth={2} />
                  </Link>
                </TooltipTrigger>

                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </nav>
      </TooltipProvider>
    </aside>
  );
}
