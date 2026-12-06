import type {
  ContactInput,
  JoinInput,
} from "@/lib/validation/forms";
import { createPublicSupabaseClient } from "@/lib/supabase/public";

type Result = { ok: true } | { ok: false; error: string };

const NOT_READY =
  "Online submissions are not switched on yet. Please contact the club directly.";
const FAILED =
  "Something went wrong while saving. Please try again in a moment.";

export async function saveApplication(data: JoinInput): Promise<Result> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return { ok: false, error: NOT_READY };

  const { error } = await supabase.from("membership_applications").insert({
    full_name: data.fullName,
    student_id: data.studentId,
    email: data.email,
    phone: data.phone,
    programme: data.programme,
    academic_year: data.academicYear,
    preferred_committee: data.preferredCommittee ?? null,
  });

  if (error) {
    console.error("saveApplication failed:", error.message);
    return { ok: false, error: FAILED };
  }

  return { ok: true };
}

export async function saveContactMessage(
  data: ContactInput,
): Promise<Result> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return { ok: false, error: NOT_READY };

  const { error } = await supabase.from("contact_messages").insert({
    name: data.name,
    email: data.email,
    message: data.message,
  });

  if (error) {
    console.error("saveContactMessage failed:", error.message);
    return { ok: false, error: FAILED };
  }

  return { ok: true };
}
