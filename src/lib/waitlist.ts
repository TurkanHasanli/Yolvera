import { z } from "zod";

export const audienceOptions = [
  { value: "pupil", label: "Şagird" },
  { value: "student", label: "Tələbə" },
  { value: "parent", label: "Valideyn" },
  { value: "university", label: "Universitet" },
] as const;

export const waitlistSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  audience: z.enum(["pupil", "student", "parent", "university"]),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
