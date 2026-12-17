import { Plus } from "lucide-react";
import Link from "next/link";
export default function PageHeader({ title, action }: { title: string; action?: { href: string; label: string } }) {
  return (
    <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-2xl font-bold">{title}</h1>
      {action && <Link href={action.href} className="btn"><Plus className="size-4" />{action.label}</Link>}
    </div>
  );
}
