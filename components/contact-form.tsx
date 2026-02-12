"use client";

import { FormEvent, useMemo, useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const isBusy = status === "loading";

  const validation = useMemo(() => {
    const nextErrors: Errors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Bitte gib deinen Namen ein.";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Bitte gib eine gültige E-Mail-Adresse ein.";
    }

    if (form.phone.trim().length < 6) {
      nextErrors.phone = "Bitte gib eine gültige Telefonnummer ein.";
    }

    if (form.message.trim().length < 12) {
      nextErrors.message = "Bitte beschreibe dein Anliegen in mindestens 12 Zeichen.";
    }

    return nextErrors;
  }, [form]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
    setForm(initialState);
    setErrors({});
  }

  return (
    <form className="space-y-5" noValidate onSubmit={onSubmit}>
      <div>
        <label className="mb-2 block text-sm text-white/85" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className="w-full rounded-xl border border-white/20 bg-base px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
          placeholder="Vor- und Nachname"
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-2 text-sm text-red-300">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-white/85" htmlFor="email">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            autoComplete="email"
            className="w-full rounded-xl border border-white/20 bg-base px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
            placeholder="name@email.ch"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-sm text-red-300">
              {errors.email}
            </p>
          ) : null}
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/85" htmlFor="phone">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            autoComplete="tel"
            className="w-full rounded-xl border border-white/20 bg-base px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
            placeholder="032 000 00 00"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-2 text-sm text-red-300">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/85" htmlFor="message">
          Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded-xl border border-white/20 bg-base px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
          placeholder="Was möchtest du machen lassen?"
          value={form.message}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isBusy}
      >
        {isBusy ? "Wird gesendet ..." : "Anfrage senden"}
      </button>

      {status === "success" ? (
        <p role="status" className="rounded-xl border border-emerald-300/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
          Danke! Deine Anfrage wurde erfasst. Wir melden uns zeitnah bei dir.
        </p>
      ) : null}
      {status === "error" && Object.keys(validation).length > 0 ? (
        <p role="alert" className="rounded-xl border border-red-300/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          Bitte korrigiere die markierten Felder.
        </p>
      ) : null}
    </form>
  );
}
