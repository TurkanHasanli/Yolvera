import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { audienceOptions, waitlistSchema } from "./waitlist";

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((data) => waitlistSchema.parse(data))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { email, audience, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("waitlist_signups").insert({ id, email, audience });
    if (error) {
      // Already on the list: tell the visitor it worked, send no second email.
      if (error.code === "23505") return { ok: true };
      console.error("waitlist insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true };
    const label = audienceOptions.find((option) => option.value === audience)?.label ?? audience;
    await notifyOwner(
      {
        subject: "Yolvera: gözləmə siyahısına yeni yazılış",
        text: `E-poçt: ${email}\nKimdir: ${label}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `waitlist-${id}` },
    );
    return { ok: true };
  });
