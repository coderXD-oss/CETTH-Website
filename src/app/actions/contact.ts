"use server";

import {
  contactSchema,
  formToValues,
  toFieldErrors,
  type FormState,
} from "@/lib/validation/forms";
import { saveContactMessage } from "@/lib/submissions";

export async function submitContact(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formToValues(formData);

  if (values.website) return { status: "success" };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      errors: toFieldErrors(parsed.error.issues),
      values,
    };
  }

  const result = await saveContactMessage(parsed.data);
  if (!result.ok) {
    return { status: "error", message: result.error, values };
  }
  return { status: "success" };
}
