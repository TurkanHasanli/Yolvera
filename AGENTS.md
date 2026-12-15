<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Brand colours, gradients, shadows and fonts are tokens in `src/styles.css`; components use the token classes only, so a rebrand is a one-file change.
- Fonts must cover Azerbaijani letters (ə, ğ, ı, ş, ç, ö, ü); check a new font renders "ə" before adopting it.
- The brand mark lives in `src/components/landing/Logo.tsx` and `public/favicon.svg`; change both together.
- Signed-in pages live under `src/routes/_authenticated/`; `__root.tsx` holds the only auth listener and `useSessionUser` is the read-only session view for UI.
- Visitor form input is validated by a shared zod schema in `src/lib/<form>.ts`, and repeated in the table's insert policy, so the rules cannot drift.
- No server code: no `createServerFn`, no server routes. The browser talks to the backend through the Supabase client under RLS, because the GitHub Pages build is static files only.
- `VITE_STATIC_HOSTING=true` is the one switch for the GitHub Pages build (SPA mode, no nitro, sub-path base) in `vite.config.ts`; without it the build stays the Lovable one, so the preview keeps working.
- Never hardcode a root-relative URL or `window.location.origin`; use `sitePath`/`siteUrl` from `src/lib/site-url.ts`, because the site also runs under a sub-path.
