"use client";

import { useActionState } from "react";
import { submitJoin } from "@/app/actions/join";
import type { FormState } from "@/lib/validation/forms";
import { Button, ButtonLink } from "@/components/button";
import { Field, FormMessage, inputClass } from "@/components/form-field";

const initial: FormState = { status: "idle" };

export function JoinForm({ committeeNames }: { committeeNames: string[] }) {
  const [state, action, pending] = useActionState(submitJoin, initial);
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-card)] bg-brand-light p-8 text-center"
      >
        <h2 className="text-2xl font-semibold">Application received</h2>
        <p className="mt-3 text-ink/70">
          Thank you for applying to join CETTH. We will be in touch.
        </p>
        <div className="mt-6">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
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

      <Field id="fullName" label="Full name" required error={errors.fullName}>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          defaultValue={values.fullName}
          className={inputClass}
          {...aria("fullName")}
        />
      </Field>

      <Field id="studentId" label="Student ID" required error={errors.studentId}>
        <input
          id="studentId"
          name="studentId"
          type="text"
          required
          defaultValue={values.studentId}
          className={inputClass}
          {...aria("studentId")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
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
        <Field
          id="phone"
          label="Contact number"
          required
          error={errors.phone}
        >
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            defaultValue={values.phone}
            className={inputClass}
            {...aria("phone")}
          />
        </Field>
      </div>

      <Field
        id="programme"
        label="Degree programme"
        required
        error={errors.programme}
      >
        <input
          id="programme"
          name="programme"
          type="text"
          required
          defaultValue={values.programme}
          className={inputClass}
          {...aria("programme")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="academicYear"
          label="Academic year"
          required
          error={errors.academicYear}
        >
          <select
            id="academicYear"
            name="academicYear"
            required
            defaultValue={values.academicYear ?? ""}
            className={inputClass}
            {...aria("academicYear")}
          >
            <option value="" disabled>
              Select year
            </option>
            <option>1st year</option>
            <option>2nd year</option>
            <option>3rd year</option>
            <option>4th year</option>
          </select>
        </Field>
        <Field
          id="preferredCommittee"
          label="Preferred committee"
          optional
          error={errors.preferredCommittee}
        >
          <select
            id="preferredCommittee"
            name="preferredCommittee"
            defaultValue={values.preferredCommittee ?? ""}
            className={inputClass}
            {...aria("preferredCommittee")}
          >
            <option value="">No preference</option>
            {committeeNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
      </div>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Submitting…" : "Submit application"}
      </Button>
    </form>
  );
}
