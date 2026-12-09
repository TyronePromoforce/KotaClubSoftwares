"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/app/admin/actions";
import { buttonClass, Field, inputClass } from "./ui";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="mt-4 space-y-4">
      <Field label="Email">
        <input name="email" type="email" required autoComplete="username" defaultValue={String(state.values?.email ?? "")} className={inputClass} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      {state.error && (
        <p className="text-sm text-ember-dark" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${buttonClass.primary} w-full`}>
        {pending ? "Logging in…" : "Log in"}
      </button>
    </form>
  );
}
