import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/landing/Logo";
import { Button } from "@/components/ui/button";
import { useSessionUser } from "@/hooks/use-session-user";

const links = [
  { hash: "imkanlar", label: "İmkanlar" },
  { hash: "nece-isleyir", label: "Necə işləyir" },
  { hash: "kimler-ucun", label: "Kimlər üçün" },
  { hash: "uzvluk", label: "Üzvlük" },
];

export function SiteHeader({ showNav = true }: { showNav?: boolean }) {
  const user = useSessionUser();
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="Yolvera">
          <Logo />
        </Link>
        {showNav && (
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            {links.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        {user ? (
          <Button asChild className="rounded-full px-5">
            <Link to="/hesab">Hesabım</Link>
          </Button>
        ) : (
          <div className="flex items-center gap-1.5">
            <Button asChild variant="ghost" className="hidden rounded-full px-4 sm:inline-flex">
              <Link to="/auth">Daxil ol</Link>
            </Button>
            <Button asChild className="rounded-full px-5">
              <Link to="/auth" search={{ mode: "signup" }}>
                Qeydiyyat
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
