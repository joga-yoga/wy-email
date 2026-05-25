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

## Architecture
```
src/
  app/api/render/route.ts    # render endpoint — do not modify auth/validation here
  emails/
    templates/               # one file per email template
    layouts/
      BaseEmailLayout.tsx    # shared wrapper — use for all templates
    registry.tsx             # single source of truth: registers all templates
    types.ts                 # TemplateName union + TemplateDataByName map
    utils/                   # shared formatting helpers
```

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

## Validation Conventions
Use the helpers already defined in `registry.tsx`:
- `asRecord(input)` — call first before accessing any fields
- `parseRequiredString`, `parseOptionalString`
- `parseRequiredNumber`, `parseOptionalBoolean`
- Throw `TemplateRenderError(message, status, details?)` for validation failures

Do not introduce Zod or other schema libraries for template validation.
