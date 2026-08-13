# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack
Next.js 15, React Email (`@react-email/components`), TypeScript, Yarn.

## Purpose
Email rendering microservice. `wy-backend` calls `POST /api/render` to get rendered HTML for transactional emails, which it then sends via Resend. This is not a user-facing product.

## Local Development
```bash
yarn install
yarn dev           # Next.js render API: http://localhost:3000
yarn email:dev     # React Email preview gallery: http://localhost:3001
```

## Environment

| Variable | Required | Purpose |
|----------|----------|---------|
| `RENDER_SECRET_KEY` | yes | Shared secret for `POST /api/render` |
| `CLOUDINARY_CLOUD_NAME` | no | Builds instructor/studio avatar URLs. **Unset ⇒ every avatar silently falls back to an initials circle** — a valid degradation, but not what you want in production |
| `EMAIL_ASSET_BASE_URL` | no | Absolute base for the logo; falls back to `VERCEL_URL`, then an embedded data URI |

## Architecture
```
src/
  app/api/render/route.ts    # render endpoint — do not modify auth/validation here
  emails/
    templates/               # one file per email template
    layouts/
      BaseEmailLayout.tsx    # shared wrapper — use for all templates
    components/              # shared building blocks (CallToAction, Avatar, SessionChangeCard)
    theme.ts                 # brand colours + the one CTA style — never hardcode a colour
    classColors.ts           # the 7 class hues, mirroring wy-frontend/src/lib/classColors.ts
    registry.tsx             # single source of truth: registers all templates
    types.ts                 # TemplateName union + TemplateDataByName map
    utils/                   # shared formatting helpers
```

## Email-specific constraints

These are not stylistic preferences — each one is a client that renders it wrong otherwise:

- **Layout is tables**, via `Row`/`Column`. Outlook's Word renderer drops `display:flex` and `gap`.
- **Styles are inline.** There is no stylesheet to cascade from once the HTML is in an inbox.
- **Colours are hex.** The frontend's `oklch()` custom properties parse nowhere in email; `theme.ts`
  and `classColors.ts` hold the converted values.
- **Round images come from Cloudinary's `r_max`**, not `border-radius` — roundness in the pixels
  survives Outlook.
- **Remote images may be blocked.** Anything image-borne needs a fallback that still reads: avatars
  carry their initials as `alt` over the hue as a background colour.

## Render API
```
POST /api/render
x-render-secret: <RENDER_SECRET_KEY>
Content-Type: application/json

{ "templateName": "user_verify_email", "templateData": { ... } }
→ { "html": "<!doctype html>..." }
```

## Adding a Template
1. Create `src/emails/templates/MyNewEmail.tsx` — use `BaseEmailLayout` as wrapper.
2. Add the template's data shape to `TemplateDataByName` in `types.ts` and extend the `TemplateName` union.
3. Register in `src/emails/registry.tsx` — add an entry with:
   - `label` — shown in the preview gallery
   - `sampleData` — realistic data for preview
   - `validate(input: unknown)` — runtime validation using the `parseRequired*` / `parseOptional*` helpers; throw `TemplateRenderError` on bad input
   - `component(data)` — renders the template

The render API picks up new templates automatically via the registry — no other files need changes.

## ⚠ The `validate` trap

`validate()` is not a check — it **builds** the object the component receives. A field the
template reads but `validate` does not parse arrives as `undefined`, and the section that depends
on it silently disappears.

TypeScript catches only half of this. `sampleData` is excess-property-checked, so an *undeclared*
field errors there — but a field that **is** declared optional on `TemplateDataByName[K]` and simply
omitted from `validate`'s return still type-checks, because omitting an optional field is legal.
That is the case that bites.

**When you add a prop to a template, add it to `validate` in the same edit.** Then render the
template through `POST /api/render` — not just the gallery, which uses `sampleData` and can pass
while a real payload loses fields.

## Validation Conventions
Use the helpers already defined in `registry.tsx`:
- `asRecord(input)` — call first before accessing any fields
- `parseRequiredString`, `parseOptionalString`
- `parseRequiredNumber`, `parseOptionalBoolean`
- Throw `TemplateRenderError(message, status, details?)` for validation failures

Do not introduce Zod or other schema libraries for template validation.
