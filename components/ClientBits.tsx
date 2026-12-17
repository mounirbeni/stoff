"use client";
import { useActionState } from "react";
import { login, submitRequest } from "@/lib/actions";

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
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div><label className="label">{t.your_name} *</label><input name="name" required className="input" /></div>
      <div><label className="label">{t.place_name}</label><input name="riad" className="input" /></div>
      <div><label className="label">{t.phone}</label><input name="phone" type="tel" className="input" /></div>
      <div><label className="label">{t.email}</label><input name="email" type="email" className="input" /></div>
      <div className="sm:col-span-2"><label className="label">{t.message} *</label><textarea name="message" required rows={4} className="input" /></div>
      <div className="sm:col-span-2"><button className="btn" disabled={pending}>{t.send}</button></div>
    </form>
  );
}
