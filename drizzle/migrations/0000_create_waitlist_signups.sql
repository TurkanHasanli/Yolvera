CREATE TABLE public.waitlist_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  audience text NOT NULL DEFAULT 'student',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX waitlist_signups_email_key ON public.waitlist_signups (lower(email));
CREATE INDEX waitlist_signups_created_at_idx ON public.waitlist_signups (created_at DESC);
GRANT ALL ON public.waitlist_signups TO service_role;
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No direct access for visitors" ON public.waitlist_signups FOR SELECT TO authenticated USING (false);