"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu, X, LayoutDashboard, Users, TrendingUp,
  Kanban, CheckSquare, BarChart2, Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard",          label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/contacts", label: "Contacts",  icon: Users           },
  { href: "/dashboard/leads",    label: "Leads",     icon: TrendingUp      },
  { href: "/dashboard/pipeline", label: "Pipeline",  icon: Kanban          },
  { href: "/dashboard/tasks",    label: "Tasks",     icon: CheckSquare     },
  { href: "/dashboard/reports",  label: "Reports",   icon: BarChart2       },
  { href: "/dashboard/settings", label: "Settings",  icon: Settings        },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between bg-gray-900 text-white px-4 py-3">
        <span className="text-lg font-bold">MyCRM</span>
        <button onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="bg-gray-900 text-white px-3 pb-4 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm",
                pathname === href || (href !== "/dashboard" && pathname.startsWith(href))
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
