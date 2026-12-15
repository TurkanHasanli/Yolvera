import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import { SiteHeader } from "@/components/landing/SiteHeader";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/hesab")({
  head: () => ({
    meta: [
      { title: "Hesabım — Yolvera" },
      { name: "description", content: "Yolvera hesabınız." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen">
      <SiteHeader showNav={false} />
      <main className="mx-auto max-w-2xl px-5 py-16">
        <p className="text-sm font-semibold text-sun">Hesabım</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">Xoş gəldiniz</h1>
        <div className="mt-8 rounded-3xl border border-border bg-card p-7">
          <p className="text-sm text-muted-foreground">Daxil olduğunuz hesab</p>
          <p className="mt-1 truncate text-lg font-semibold">{user.email}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Hesabınız hazırdır. Platformanın bölmələri açıldıqca burada görünəcək.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="outline" className="rounded-full px-5">
              <Link to="/">Ana səhifə</Link>
            </Button>
            <Button onClick={handleSignOut} variant="ghost" className="rounded-full px-5">
              <LogOut /> Çıxış
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
