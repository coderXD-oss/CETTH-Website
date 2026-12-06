import { z } from "zod";

export const joinSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  studentId: z
    .string()
    .trim()
    .min(3, "Please enter your student ID.")
    .max(30, "Student ID is too long.")
    .regex(
      /^[A-Za-z]{3}-\d{2}-\d{2}-\d{4}$/,
      "Please enter your student ID in the format LLL-YY-MM-NNNN.",
    ),
  email: z
    .string()
    .trim()
    .max(200)
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid contact number."),
  programme: z
    .string()
    .trim()
    .min(2, "Please enter your degree programme.")
    .max(150),
  academicYear: z.enum(["1st year", "2nd year", "3rd year", "4th year"], {
    message: "Please select your academic year.",
  }),
  preferredCommittee: z.string().trim().max(100).optional(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z
    .string()
    .trim()
    .max(200)
    .email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a little more (at least 10 characters).")
    .max(2000, "Message is too long (2000 characters max)."),
});

export type JoinInput = z.infer<typeof joinSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

export function toFieldErrors(
  issues: { path: PropertyKey[]; message: string }[],
) {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function formToValues(formData: FormData) {
  const values: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (typeof value === "string") values[key] = value;
  });
  return values;
}
