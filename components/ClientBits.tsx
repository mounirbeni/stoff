"use client";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { login, submitRequest } from "@/lib/actions";
import { NEIGHBORHOODS, REQ_CATEGORIES, TRADES, URGENCIES } from "@/lib/dict";

export function PrintButton({ label }: { label: string }) {
  return <button type="button" onClick={() => window.print()} className="btn">{label}</button>;
}

export function ConfirmButton({ label, message, className = "btn-danger" }: { label: string; message: string; className?: string }) {
  return <button className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>{label}</button>;
}

export function LoginForm({ t }: { t: Record<string, string> }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="label" htmlFor="password">{t.password}</label>
        <input id="password" name="password" type="password" required autoFocus className="input" />
      </div>
      {state?.error && <p className="text-sm text-red-700">{t.wrong_password}</p>}
      <button className="btn w-full" disabled={pending}>{t.sign_in}</button>
    </form>
  );
}

export function QuoteForm({ t }: { t: Record<string, string> }) {
  const [state, action, pending] = useActionState(submitRequest, null);
  const [step, setStep] = useState(1);
  const step1 = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLFormElement>(null);
  // "Request a quote" buttons on service cards carry data-service: preselect that service
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-service]");
      if (!link) return;
      setStep(1);
      const sel = top.current?.querySelector<HTMLSelectElement>('select[name="service"]');
      if (sel) sel.value = link.dataset.service ?? "";
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  if (state?.ok) return <p className="rounded-xl bg-emerald-50 p-6 text-emerald-800">{t.sent_ok}</p>;
  const today = new Date().toISOString().slice(0, 10);
  const go = (n: number) => { setStep(n); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const next = () => {
    const fields = step1.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea") ?? [];
    for (const el of fields) if (!el.checkValidity()) { el.reportValidity(); return; }
    go(2);
  };
  return (
    <form ref={top} action={action} className="scroll-mt-24"
      // Submitted by hand so a refused message stays in the form instead of being cleared
      onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); startTransition(() => action(data)); }}>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <ol className="mb-6 grid grid-cols-2 gap-3">
        {[t.f_step1, t.f_step2].map((label, i) => {
          const n = i + 1, active = step >= n;
          return (
            <li key={n}>
              <div className={`h-1.5 rounded-full transition ${active ? "bg-terra" : "bg-sand-dark"}`} />
              <div className={`mt-2 flex items-center gap-2 text-sm font-semibold ${step === n ? "text-terra" : active ? "text-ink/70" : "text-ink/40"}`}>
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs ${active ? "bg-terra text-white" : "bg-sand-dark text-ink/50"}`}>{n}</span>
                <span className="leading-tight">{label}</span>
              </div>
            </li>
          );
        })}
      </ol>

      <div ref={step1} className={`grid gap-4 sm:grid-cols-2 ${step === 1 ? "" : "hidden"}`}>
        <div>
          <label className="label">{t.f_service} *</label>
          <select name="service" required defaultValue="" className="input">
            <option value="" disabled>{t.f_choose}</option>
            {TRADES.map((s) => <option key={s} value={s}>{t["trade_" + s]}</option>)}
            <option value="other">{t.svc_other}</option>
          </select>
        </div>
        <div>
          <label className="label">{t.f_category} *</label>
          <select name="category" required defaultValue="" className="input">
            <option value="" disabled>{t.f_choose}</option>
            {REQ_CATEGORIES.map((c) => <option key={c} value={c}>{t["cat_" + c]}</option>)}
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="label">{t.f_urgency}</legend>
          <div className="mt-1 grid grid-cols-3 gap-2">
            {URGENCIES.map((u) => (
              <label key={u} className="cursor-pointer">
                <input type="radio" name="urgency" value={u} defaultChecked={u === "week"} className="peer sr-only" />
                <span className="flex h-full items-center justify-center rounded-xl border border-sand-dark bg-white px-2 py-2.5 text-center text-sm font-semibold text-ink/70 transition peer-checked:border-terra peer-checked:bg-terra peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-terra/20">{t["urg_" + u]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2"><label className="label">{t.f_date}</label><input name="preferred_date" type="date" min={today} className="input" /></div>
        <div className="sm:col-span-2"><label className="label">{t.f_message} *</label><textarea name="message" required rows={4} className="input" /></div>
        <div className="sm:col-span-2">
          <button type="button" onClick={next} className="btn w-full sm:w-auto">{t.f_next}<ArrowRight className="size-4 rtl:-scale-x-100" /></button>
        </div>
      </div>

      <div className={`grid gap-4 sm:grid-cols-2 ${step === 2 ? "" : "hidden"}`}>
        <div><label className="label">{t.your_name} *</label><input name="name" required autoComplete="name" className="input" /></div>
        <div>
          <label className="label">{t.phone} *</label>
          <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" placeholder="06 12 34 56 78" className="input rtl:text-right" />
        </div>
        <div className="sm:col-span-2"><label className="label">{t.email}</label><input name="email" type="email" autoComplete="email" dir="ltr" className="input rtl:text-right" /></div>
        <div><label className="label">{t.f_place_name}</label><input name="riad" className="input" /></div>
        <div>
          <label className="label">{t.f_neighborhood}</label>
          <input name="neighborhood" list="mk-neighborhoods" className="input" />
          <datalist id="mk-neighborhoods">{(t.nbh_list ? t.nbh_list.split("|") : [...NEIGHBORHOODS]).map((n) => <option key={n} value={n} />)}</datalist>
        </div>
        <div className="sm:col-span-2"><label className="label">{t.f_address} *</label><input name="address" required autoComplete="street-address" className="input" /></div>
        {state && "advert" in state && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">{t.advert_refused}</p>}
        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center">
          <button type="button" onClick={() => go(1)} className="btn-ghost py-2.5"><ArrowLeft className="size-4 rtl:-scale-x-100" />{t.f_back}</button>
          <button className="btn w-full sm:w-auto" disabled={pending}>{t.send}</button>
        </div>
      </div>
    </form>
  );
}
