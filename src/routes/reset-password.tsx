import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Logo } from "@/components/landing/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Yeni şifrə — Yolvera" },
      { name: "description", content: "Yolvera hesabınız üçün yeni şifrə təyin edin." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (updateError) {
      setError("Şifrə yenilənmədi. E-poçtdakı linki yenidən açıb cəhd edin.");
      return;
    }
    void navigate({ to: "/hesab", replace: true });
  }

  return (
    <div className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link to="/" aria-label="Yolvera" className="inline-flex">
          <Logo />
        </Link>
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-4 rounded-3xl border border-border bg-card p-7 shadow-lift sm:p-9"
        >
          <h1 className="font-display text-3xl font-semibold tracking-tight">Yeni şifrə</h1>
          <div className="grid gap-2">
            <Label htmlFor="new-password">Yeni şifrəniz</Label>
            <Input
              id="new-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-11"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" disabled={busy} className="h-11 rounded-full text-base">
            Şifrəni yenilə
          </Button>
        </form>
      </div>
    </div>
  );
}
