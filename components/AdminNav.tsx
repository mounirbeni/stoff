"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, CalendarDays, FileText, Hammer, Images, Inbox, LayoutDashboard, ReceiptText, Users } from "lucide-react";

const ICONS = { LayoutDashboard, Hammer, CalendarDays, Building2, FileText, ReceiptText, Users, Inbox, Images } as const;
export type NavItem = { href: string; label: string; icon: keyof typeof ICONS; badge?: number };

export default function AdminNav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  return (
    <nav className="grid grid-cols-5 gap-1 px-2 pb-3 lg:flex lg:flex-col lg:pb-0">
      {items.map(({ href, label, icon, badge }) => {
        const Icon = ICONS[icon];
        const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
        return (
          <Link key={href} href={href}
            className={`relative flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[11px] font-medium leading-tight transition lg:flex-row lg:gap-2 lg:rounded-lg lg:px-3 lg:text-start lg:text-sm ${
              active ? "bg-white text-cedar" : "text-white/85 hover:bg-white/10"}`}>
            <Icon className="size-5 opacity-90 lg:size-4" />
            <span className="line-clamp-1">{label}</span>
            {!!badge && (
              <span className={`absolute end-2 top-1 min-w-5 rounded-full px-1.5 text-[11px] font-bold lg:static lg:ms-auto ${active ? "bg-terra text-white" : "bg-white text-terra"}`}>{badge}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
