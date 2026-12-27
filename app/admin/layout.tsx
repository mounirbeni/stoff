import { Globe, LogOut } from "lucide-react";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getT } from "@/lib/i18n";
import { logout } from "@/lib/actions";
import { brand } from "@/lib/brand";
import { db } from "@/lib/db";
import LangSwitcher from "@/components/LangSwitcher";
import AdminNav, { type NavItem } from "@/components/AdminNav";

export const dynamic = "force-dynamic";

const NAV = [
  ["/admin", "nav_dashboard", "LayoutDashboard"], ["/admin/requests", "nav_requests", "Inbox"], ["/admin/jobs", "nav_jobs", "Hammer"],
  ["/admin/schedule", "nav_schedule", "CalendarDays"], ["/admin/riads", "nav_riads", "Building2"], ["/admin/quotes", "nav_quotes", "FileText"], ["/admin/invoices", "nav_invoices", "ReceiptText"],
  ["/admin/team", "nav_team", "Users"], ["/admin/settings", "nav_settings", "Images"],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  const { t, locale } = await getT();
  const n = await db()`SELECT COUNT(*)::int AS n FROM requests WHERE status='new'`.catch(() => [{ n: 0 }]);
  return (
    <div className="min-h-screen lg:flex">
      <aside className="no-print zellige text-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0">
        <div className="flex items-center justify-between gap-2 p-4 lg:block">
          <Link href="/admin" className="font-display brand-name block font-bold leading-tight">{brand.name}</Link>
          <div className="flex items-center gap-1 lg:mt-4">
            <LangSwitcher current={locale} light />
            <Link href="/" aria-label={t("nav_site")} className="rounded-full p-2 text-white/70 hover:bg-white/10 lg:hidden"><Globe className="size-5" /></Link>
            <form action={logout} className="lg:hidden"><button aria-label={t("logout")} className="rounded-full p-2 text-white/70 hover:bg-white/10"><LogOut className="size-5" /></button></form>
          </div>
        </div>
        <AdminNav items={NAV.map(([href, key, icon]): NavItem => ({ href, label: t(key), icon, badge: key === "nav_requests" ? n[0].n : 0 }))} />
        <div className="hidden px-2 lg:block">
          <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 hover:bg-white/10"><Globe className="size-4" />{t("nav_site")}</Link>
          <form action={logout}><button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 hover:bg-white/10"><LogOut className="size-4" />{t("logout")}</button></form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
