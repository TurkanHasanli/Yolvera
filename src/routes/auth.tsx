import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Logo } from "@/components/landing/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSessionUser } from "@/hooks/use-session-user";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { isStaticHosting, siteUrl } from "@/lib/site-url";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { mode?: "signup" } =>
    search["mode"] === "signup" ? { mode: "signup" } : {},
  head: () => ({
    meta: [
      { title: "Daxil ol və ya qeydiyyatdan keç — Yolvera" },
      { name: "description", content: "Yolvera hesabınıza daxil olun və ya yeni hesab yaradın." },
      { property: "og:title", content: "Daxil ol və ya qeydiyyatdan keç — Yolvera" },
      {
        property: "og:description",
        content: "Yolvera hesabınıza daxil olun və ya yeni hesab yaradın.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[18px]!"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function AuthPage() {
  const { mode } = Route.useSearch();
  const isSignup = mode === "signup";
  const navigate = useNavigate();
  const user = useSessionUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (user) void navigate({ to: "/hesab", replace: true });
  }, [user, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      if (isSignup) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: siteUrl("/") },
        });
        if (signUpError) {
          setError(
            signUpError.message.toLowerCase().includes("password")
              ? "Şifrə ən azı 6 simvol olmalıdır."
              : "Qeydiyyat alınmadı. Məlumatları yoxlayıb yenidən cəhd edin.",
          );
        } else if (!data.session) {
          setNotice(
            "E-poçtunuza təsdiq linki göndərdik. Linkə keçəndən sonra daxil ola bilərsiniz.",
          );
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) setError("E-poçt və ya şifrə yanlışdır.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleProvider(provider: "google" | "lovable") {
    setError(null);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: siteUrl("/"),
    });
    if (result.error) setError("Daxil olmaq alınmadı. Yenidən cəhd edin.");
  }

  async function handleReset() {
    setError(null);
    setNotice(null);
    if (!email) {
      setError("Əvvəlcə e-poçt ünvanınızı yazın.");
      return;
    }
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: siteUrl("/reset-password"),
    });
    if (resetError) setError("Link göndərilmədi. Bir az sonra yenidən cəhd edin.");
    else setNotice("Şifrəni yeniləmək üçün link e-poçtunuza göndərildi.");
  }

  return (
    <div className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link to="/" aria-label="Yolvera" className="inline-flex">
          <Logo />
        </Link>
        <div className="mt-8 rounded-3xl border border-border bg-card p-7 shadow-lift sm:p-9">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {isSignup ? "Hesab yaradın" : "Daxil olun"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {isSignup ? "Xaricdə təhsil yolunuza buradan başlayın." : "Hesabınıza qayıdın."}
          </p>

          {!isStaticHosting && (
            <>
              <div className="mt-7 grid gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleProvider("google")}
                  className="h-11 w-full gap-2.5 rounded-full border-google-border bg-google-surface text-google-text hover:bg-google-surface/90 hover:text-google-text"
                >
                  <GoogleLogo />
                  Google ilə davam et
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleProvider("lovable")}
                  className="h-11 w-full gap-2.5 rounded-full"
                >
                  <LovableMark className="size-[18px]!" />
                  Lovable ilə davam et
                </Button>
              </div>

              <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                və ya
                <span className="h-px flex-1 bg-border" />
              </div>
            </>
          )}

          <form
            onSubmit={handleSubmit}
            className={isStaticHosting ? "mt-7 grid gap-4" : "grid gap-4"}
          >
            <div className="grid gap-2">
              <Label htmlFor="email">E-poçt</Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-11"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Şifrə</Label>
              <Input
                id="password"
                type="password"
                required
                minLength={6}
                autoComplete={isSignup ? "new-password" : "current-password"}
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
            {notice && (
              <p role="status" className="rounded-xl bg-sage p-3 text-sm font-medium">
                {notice}
              </p>
            )}
            <Button type="submit" disabled={busy} className="h-11 rounded-full text-base">
              {isSignup ? "Qeydiyyatdan keç" : "Daxil ol"}
            </Button>
          </form>

          {!isSignup && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Şifrəni unutmusunuz?
            </button>
          )}

          <p className="mt-6 text-sm text-muted-foreground">
            {isSignup ? "Artıq hesabınız var? " : "Hesabınız yoxdur? "}
            {isSignup ? (
              <Link
                to="/auth"
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Daxil olun
              </Link>
            ) : (
              <Link
                to="/auth"
                search={{ mode: "signup" }}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Qeydiyyatdan keçin
              </Link>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
