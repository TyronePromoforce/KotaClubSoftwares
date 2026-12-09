"use client";

import { useActionState } from "react";
import { addAdmin, type FormState } from "@/app/admin/actions";
import { buttonClass, Field, inputClass } from "./ui";

export function AddAdminForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addAdmin, {});
  const errors = state.fieldErrors;
  return (
    <form action={action} className="mt-4 space-y-4">
      <Field label="Name" error={errors?.name}>
        <input name="name" required className={inputClass} />
      </Field>
      <Field label="Email" error={errors?.email}>
        <input name="email" type="email" required autoComplete="off" className={inputClass} />
      </Field>
      <Field label="Password" hint="(at least 10 characters)" error={errors?.password}>
        <input name="password" type="password" required minLength={10} autoComplete="new-password" className={inputClass} />
      </Field>
      {state.error && <p className="text-sm text-ember-dark" role="alert">{state.error}</p>}
      {state.ok && <p className="text-sm text-emerald-800" role="status">{state.ok}</p>}
      <button type="submit" disabled={pending} className={buttonClass.primary}>
        {pending ? "Adding…" : "Add admin"}
      </button>
    </form>
  );
}
