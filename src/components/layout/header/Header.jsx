"use client";

import { Bell, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { APP } from "@/constants/app";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
      {/* Left */}

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
            {APP.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">{APP.name}</h1>

            <p className="text-xs text-slate-500">{APP.serviceName}</p>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <Input placeholder="Search..." className="w-72 pl-10" />
        </div>
      </div>

      {/* Right */}

      <div className="flex items-center gap-5">
        <Bell className="h-5 w-5 cursor-pointer text-slate-600" />

        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>GP</AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-semibold">Guhesh</p>

            <p className="text-xs text-slate-500">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
