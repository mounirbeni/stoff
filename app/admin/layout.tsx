import { Building2, CalendarDays, Globe, Hammer, Images, Inbox, LayoutDashboard, LogOut, ReceiptText, Users } from "lucide-react";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getT } from "@/lib/i18n";
import { logout } from "@/lib/actions";
import { brand } from "@/lib/brand";
import { db } from "@/lib/db";
import LangSwitcher from "@/components/LangSwitcher";

export const dynamic = "force-dynamic";

const NAV = [
  ["/admin", "nav_dashboard", LayoutDashboard], ["/admin/jobs", "nav_jobs", Hammer], ["/admin/schedule", "nav_schedule", CalendarDays],
  ["/admin/riads", "nav_riads", Building2], ["/admin/invoices", "nav_invoices", ReceiptText], ["/admin/team", "nav_team", Users],
  ["/admin/requests", "nav_requests", Inbox], ["/admin/settings", "nav_settings", Images],
] as const;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAuth();
  const { t, locale } = await getT();
  const n = await db()`SELECT COUNT(*)::int AS n FROM requests WHERE status='new'`.catch(() => [{ n: 0 }]);
  return (
    <div className="min-h-screen lg:flex">
      <aside className="no-print zellige text-white lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:shrink-0">
        <div className="flex items-center justify-between p-4 lg:block">
          <Link href="/admin" className="font-display block font-bold leading-tight">{brand.name}</Link>
          <div className="lg:mt-4"><LangSwitcher current={locale} light /></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 lg:flex-col lg:pb-0">
          {NAV.map(([href, key, Icon]) => (
            <Link key={href} href={href} className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white/85 hover:bg-white/10">
              <Icon className="size-4 opacity-80" />{t(key)}
              {key === "nav_requests" && n[0].n > 0 && <span className="rounded-full bg-terra px-1.5 text-xs">{n[0].n}</span>}
            </Link>
          ))}
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 hover:bg-white/10"><Globe className="size-4" />{t("nav_site")}</Link>
          <form action={logout}><button className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/60 hover:bg-white/10"><LogOut className="size-4" />{t("logout")}</button></form>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
