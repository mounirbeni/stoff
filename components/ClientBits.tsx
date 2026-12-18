"use client";
import { useActionState } from "react";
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
  if (state?.ok) return <p className="rounded-xl bg-emerald-50 p-6 text-emerald-800">{t.sent_ok}</p>;
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div><label className="label">{t.your_name} *</label><input name="name" required autoComplete="name" className="input" /></div>
      <div>
        <label className="label">{t.phone} *</label>
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" dir="ltr" placeholder="06 12 34 56 78" className="input rtl:text-right" />
      </div>
      <div className="sm:col-span-2"><label className="label">{t.email}</label><input name="email" type="email" autoComplete="email" dir="ltr" className="input rtl:text-right" /></div>

      <div>
        <label className="label">{t.f_category} *</label>
        <select name="category" required defaultValue="" className="input">
          <option value="" disabled>{t.f_choose}</option>
          {REQ_CATEGORIES.map((c) => <option key={c} value={c}>{t["cat_" + c]}</option>)}
        </select>
      </div>
      <div><label className="label">{t.f_place_name}</label><input name="riad" className="input" /></div>
      <div>
        <label className="label">{t.f_neighborhood}</label>
        <input name="neighborhood" list="mk-neighborhoods" className="input" />
        <datalist id="mk-neighborhoods">{NEIGHBORHOODS.map((n) => <option key={n} value={n} />)}</datalist>
      </div>
      <div><label className="label">{t.f_address} *</label><input name="address" required autoComplete="street-address" className="input" /></div>

      <div>
        <label className="label">{t.f_service} *</label>
        <select name="service" required defaultValue="" className="input">
          <option value="" disabled>{t.f_choose}</option>
          {TRADES.map((s) => <option key={s} value={s}>{t["trade_" + s]}</option>)}
          <option value="other">{t.svc_other}</option>
        </select>
      </div>
      <div><label className="label">{t.f_date}</label><input name="preferred_date" type="date" min={today} className="input" /></div>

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

      <div className="sm:col-span-2"><label className="label">{t.f_message} *</label><textarea name="message" required rows={4} className="input" /></div>
      <div className="sm:col-span-2"><button className="btn" disabled={pending}>{t.send}</button></div>
    </form>
  );
}
