GRANT INSERT (email, audience) ON public.waitlist_signups TO anon, authenticated;

CREATE POLICY "Visitors can join the waitlist"
ON public.waitlist_signups
FOR INSERT
TO anon, authenticated
WITH CHECK (
  audience IN ('pupil', 'student', 'parent', 'university')
  AND char_length(email) <= 254
  AND email = lower(btrim(email))
  AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
);