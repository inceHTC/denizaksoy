"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sendMessage, type ContactState } from "./actions";

const initial: ContactState = { status: "idle", message: "" };

const types = ["CGI ve 3D", "Natürmort", "Kampanya", "Sanat yönetimi", "Henüz emin değilim"];
const budgets = ["100.000 TL altı", "100.000 – 250.000 TL", "250.000 – 500.000 TL", "500.000 TL üzeri"];

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`group grid border-b pb-3 pt-5 transition-colors focus-within:border-graphite ${
        error ? "border-cobalt" : "hairline"
      }`}
    >
      <label htmlFor={name} className="text-sm text-stone">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-err`} className="mt-1 text-sm text-cobalt">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "mt-1 w-full bg-transparent text-xl tracking-[-0.01em] outline-none placeholder:text-stone/50 [&:focus-visible]:outline-none";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);

  if (state.status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        role="status"
        className="rounded-[20px] bg-graphite p-8 text-fog md:p-12"
      >
        <p className="display text-5xl">Mesajınız gönderildi</p>
        <p className="mt-4 max-w-md text-fog/70">{state.message}</p>
      </motion.div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form action={action} noValidate className="grid gap-1">
      <div className="grid gap-x-8 sm:grid-cols-2">
        <Field label="Adınız" name="name" error={e.name}>
          <input id="name" name="name" defaultValue={v.name} autoComplete="name" placeholder="Ad Soyad" aria-invalid={!!e.name} aria-describedby={e.name ? "name-err" : undefined} className={inputCls} />
        </Field>
        <Field label="E-posta" name="email" error={e.email}>
          <input id="email" name="email" type="email" defaultValue={v.email} autoComplete="email" placeholder="ad@ornek.com" aria-invalid={!!e.email} aria-describedby={e.email ? "email-err" : undefined} className={inputCls} />
        </Field>
      </div>
      <div className="grid gap-x-8 sm:grid-cols-2">
        <Field label="Proje türü" name="type">
          <select id="type" name="type" defaultValue={v.type ?? types[0]} className={`${inputCls} cursor-pointer appearance-none`}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Bütçe" name="budget">
          <select id="budget" name="budget" defaultValue={v.budget ?? budgets[1]} className={`${inputCls} cursor-pointer appearance-none`}>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Projeniz" name="message" error={e.message}>
        <textarea id="message" name="message" rows={4} defaultValue={v.message} placeholder="Ne yapmak istiyorsunuz, ne zamana yetişmesi gerekiyor?" aria-invalid={!!e.message} aria-describedby={e.message ? "message-err" : undefined} className={`${inputCls} resize-none`} />
      </Field>

      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-cobalt px-7 py-3.5 font-medium text-white transition-[background,transform] hover:bg-graphite active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? "Gönderiliyor…" : "Mesajı gönder"}
        </button>
        <AnimatePresence>
          {state.status === "error" && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="text-sm text-cobalt"
            >
              {state.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
