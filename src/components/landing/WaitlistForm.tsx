import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { audienceOptions, waitlistSchema, type WaitlistInput } from "@/lib/waitlist";
import { joinWaitlist } from "@/lib/waitlist.functions";

export function WaitlistForm() {
  const join = useServerFn(joinWaitlist);
  const [email, setEmail] = useState("");
  const [audience, setAudience] = useState<WaitlistInput["audience"]>("student");
  const [trap, setTrap] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const mutation = useMutation({ mutationFn: (input: WaitlistInput) => join({ data: input }) });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const parsed = waitlistSchema.safeParse({ email, audience, trap });
    if (!parsed.success) {
      setMessage("E-poçt ünvanını düzgün yazın.");
      return;
    }
    try {
      const result = await mutation.mutateAsync(parsed.data);
      if (!result.ok) setMessage("Yazılış alınmadı. Bir az sonra yenidən cəhd edin.");
    } catch {
      setMessage("Yazılış alınmadı. Bir az sonra yenidən cəhd edin.");
    }
  }

  if (mutation.data?.ok) {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl bg-sage p-5">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
        <p className="font-medium">
          Siyahıya yazıldınız. Açılış barədə sizə e-poçtla xəbər verəcəyik.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="text-sm font-medium">Siz kimsiniz?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {audienceOptions.map((option) => (
            <label
              key={option.value}
              className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring"
            >
              <input
                type="radio"
                name="audience"
                value={option.value}
                checked={audience === option.value}
                onChange={() => setAudience(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="hidden" aria-hidden="true">
        <label>
          Vebsayt
          <input
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(event) => setTrap(event.target.value)}
          />
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="waitlist-email">
          E-poçt ünvanınız
        </label>
        <input
          id="waitlist-email"
          type="email"
          required
          autoComplete="email"
          placeholder="E-poçt ünvanınız"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-12 min-w-0 flex-1 rounded-full border border-input bg-background px-5 text-base outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
        />
        <Button
          type="submit"
          size="lg"
          disabled={mutation.isPending}
          className="h-12 rounded-full px-7 text-base"
        >
          {mutation.isPending ? "Göndərilir…" : "Siyahıya yazıl"}
        </Button>
      </div>
      {message && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {message}
        </p>
      )}
    </form>
  );
}
