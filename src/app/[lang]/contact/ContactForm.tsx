"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Dictionary } from "@/content";
import { site } from "@/content/site";
import { CHECK_KEY } from "@/lib/check";
import { requestCall, type ContactState } from "./actions";

const INITIAL: ContactState = { status: "idle", values: {}, invalid: [] };

/** The same request as an email in the visitor's own mail app, for when sending fails. */
const asEmail = ({ name = "", company = "", message = "" }: ContactState["values"]) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`${name}, ${company}`)}&body=${encodeURIComponent(message)}`;

export function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const [state, action, pending] = useActionState(requestCall, INITIAL);
  const box = useRef<HTMLTextAreaElement>(null);

  // Someone arriving from the engine check finds their answers already in the message.
  useEffect(() => {
    try {
      const results = sessionStorage.getItem(CHECK_KEY);
      if (results && box.current && !box.current.value) box.current.value = `\n\n${results}`;
    } catch {
      // No storage, nothing to fill in.
    }
  }, []);

  if (state.status === "success") {
    return (
      <p className="form-success lead" role="status">
        {t.success}
      </p>
    );
  }

  const field = (name: "name" | "company" | "email" | "message") => {
    const invalid = state.invalid.includes(name);
    return {
      input: {
        id: name,
        name,
        required: true,
        defaultValue: state.values[name],
        "aria-invalid": invalid || undefined,
        "aria-describedby": invalid ? `${name}-error` : undefined,
      },
      error: invalid && (
        <span id={`${name}-error`} className="form-error">
          {t.errors[name]}
        </span>
      ),
    };
  };
  const name = field("name");
  const company = field("company");
  const email = field("email");
  const message = field("message");

  return (
    <form action={action} className="form" noValidate>
      <div>
        <label htmlFor="name">{t.name}</label>
        <input {...name.input} autoComplete="name" />
        {name.error}
      </div>
      <div>
        <label htmlFor="company">{t.company}</label>
        <input {...company.input} autoComplete="organization" />
        {company.error}
      </div>
      <div>
        <label htmlFor="email">{t.email}</label>
        <input {...email.input} type="email" autoComplete="email" dir="ltr" />
        {email.error}
      </div>
      <div>
        <label htmlFor="website">
          {t.website} <small>({t.optional})</small>
        </label>
        <input
          id="website"
          name="website"
          inputMode="url"
          autoComplete="url"
          dir="ltr"
          defaultValue={state.values.website}
        />
      </div>
      <div className="form-wide">
        <label htmlFor="message">{t.message}</label>
        <textarea {...message.input} ref={box} rows={6} />
        {message.error}
      </div>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="fax">Fax</label>
        <input id="fax" name="fax" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-wide">
        <button className="button" disabled={pending}>
          {pending ? t.sending : t.submit}
        </button>
        <p role="alert" className="form-status">
          {state.status === "failure" ? t.failure : state.status === "invalid" ? t.invalid : null}
        </p>
        {state.status === "failure" && (
          <a className="text-link" href={asEmail(state.values)}>
            {t.failureEmail}
          </a>
        )}
      </div>
    </form>
  );
}
