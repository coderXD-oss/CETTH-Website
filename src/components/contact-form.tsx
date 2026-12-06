"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions/contact";
import type { FormState } from "@/lib/validation/forms";
import { Button } from "@/components/button";
import { Field, FormMessage, inputClass } from "@/components/form-field";

const initial: FormState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] bg-brand-light p-8 text-center"
      >
        <h2 className="text-2xl font-semibold">Message sent</h2>
        <p className="mt-3 text-ink/70">Thank you for getting in touch.</p>
      </div>
    );
  }

  const aria = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      key={JSON.stringify(values)}
      action={action}
      noValidate
      className="space-y-6"
    >
      <FormMessage message={state.message} />

      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            className={inputClass}
            {...aria("name")}
          />
        </Field>
        <Field id="email" label="Email address" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            className={inputClass}
            {...aria("email")}
          />
        </Field>
      </div>

      <Field id="message" label="Message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={values.message}
          className={inputClass}
          {...aria("message")}
        />
      </Field>

      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
