import { redirect } from "next/navigation";
import { getT } from "@/lib/i18n";
import { isAuthed } from "@/lib/auth";
import { DICTS } from "@/lib/dict";
import { brand } from "@/lib/brand";
import LangSwitcher from "@/components/LangSwitcher";
import { LoginForm } from "@/components/ClientBits";

export default async function LoginPage() {
  if (await isAuthed()) redirect("/admin");
  const { t, locale } = await getT();
  return (
    <main className="zellige flex min-h-screen items-center justify-center p-5">
      <div className="card w-full max-w-sm">
        <div className="mb-4 flex justify-end"><LangSwitcher current={locale} /></div>
        <h1 className="font-display brand-name text-xl font-bold">{brand.name}</h1>
        <p className="mb-6 text-sm text-ink/60">{t("login")}</p>
        <LoginForm t={DICTS[locale]} />
      </div>
    </main>
  );
}
