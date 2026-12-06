import type {
  ContactInput,
  JoinInput,
} from "@/lib/validation/forms";

type Result = { ok: true } | { ok: false; error: string };

const NOT_READY =
  "Online submissions are not switched on yet. Please contact the club directly.";

// Phase 3: replace the bodies with Supabase inserts.
export async function saveApplication(_data: JoinInput): Promise<Result> {
  void _data;
  return { ok: false, error: NOT_READY };
}

export async function saveContactMessage(
  _data: ContactInput,
): Promise<Result> {
  void _data;
  return { ok: false, error: NOT_READY };
}
