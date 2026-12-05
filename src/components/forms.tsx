"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

export function ActionForm({
  action,
  children,
  className = "stack",
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  children: React.ReactNode;
  className?: string;
}) {
  const [state, formAction, pending] = useActionState(action, empty);
  return (
    <form action={formAction} className={className}>
      {state.error ? <p className="form-error">{state.error}</p> : null}
      <fieldset className="fields" disabled={pending}>
        {children}
      </fieldset>
    </form>
  );
}
