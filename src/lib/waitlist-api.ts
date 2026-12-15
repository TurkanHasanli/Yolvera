import { supabase } from "@/integrations/supabase/client";

import type { WaitlistInput } from "./waitlist";

// The site is hosted as static files, so the browser writes the signup itself.
// The table's insert policy repeats the rules of waitlistSchema; visitors cannot read the list.
export async function joinWaitlist({
  email,
  audience,
  trap,
}: WaitlistInput): Promise<{ ok: boolean }> {
  // Bots fill the hidden field: tell them it worked and store nothing.
  if (trap) return { ok: true };
  const { error } = await supabase.from("waitlist_signups").insert({ email, audience });
  // 23505: already on the list.
  if (!error || error.code === "23505") return { ok: true };
  console.error("waitlist insert failed", error.message);
  return { ok: false };
}
