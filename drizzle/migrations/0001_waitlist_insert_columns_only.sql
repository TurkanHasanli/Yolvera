REVOKE ALL ON public.waitlist_signups FROM anon, authenticated;
GRANT SELECT ON public.waitlist_signups TO authenticated;
GRANT INSERT (email, audience) ON public.waitlist_signups TO anon, authenticated;