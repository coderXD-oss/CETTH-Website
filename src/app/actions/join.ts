"use server";

import {
  formToValues,
  joinSchema,
  toFieldErrors,
  type FormState,
} from "@/lib/validation/forms";
import { saveApplication } from "@/lib/submissions";

export async function submitJoin(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formToValues(formData);

  if (values.website) return { status: "success" };

  const parsed = joinSchema.safeParse({
    ...values,
    preferredCommittee: values.preferredCommittee || undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      errors: toFieldErrors(parsed.error.issues),
      values,
    };
  }

  const result = await saveApplication(parsed.data);
  if (!result.ok) {
    return { status: "error", message: result.error, values };
  }
  return { status: "success" };
}
