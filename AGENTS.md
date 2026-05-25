# AGENTS.md

## Scope
- This file applies to `wy-email/**`.
- Stack: Next.js 15, React Email, TypeScript.

## Purpose
Email rendering microservice. The backend (`wy-backend`) calls this service to render HTML for transactional emails before sending via Resend. It is not a user-facing app.

## Project Structure
- Templates: `src/emails/templates/*.tsx`
- Template registry: `src/emails/registry.tsx` — single source of truth for all templates
- Shared layout: `src/emails/layouts/BaseEmailLayout.tsx`
- Types: `src/emails/types.ts` — `TemplateName` union and `TemplateDataByName` map
- Render API route: `src/app/api/render/route.ts`

## Adding a Template
1. Create `src/emails/templates/MyNewEmail.tsx` using `@react-email/components` and `BaseEmailLayout`.
2. Add the template's data shape to `TemplateDataByName` in `src/emails/types.ts` and extend the `TemplateName` union.
3. Register the template in `src/emails/registry.tsx` — add an entry with `label`, `sampleData`, `validate`, and `component`.
4. The render API picks up the new template automatically via the registry.

## Registry Pattern
Each registry entry must implement:
- `label` — human-readable name shown in the preview gallery
- `sampleData` — realistic data used by the preview gallery
- `validate(input: unknown)` — runtime validation using the `parseRequired*` / `parseOptional*` helpers; throw `TemplateRenderError` on bad input
- `component(data)` — renders the React Email component

## Render API
```
POST /api/render
x-render-secret: <RENDER_SECRET_KEY>
Content-Type: application/json

{ "templateName": "user_verify_email", "templateData": { ... } }
```
Response: `{ "html": "<!doctype html>..." }`

## Local Development
```bash
yarn install
yarn dev           # Next.js app + render endpoint: http://localhost:3000
yarn email:dev     # React Email preview gallery: http://localhost:3001
```

## Conventions
- Use `parseRequiredString`, `parseOptionalString`, `parseRequiredNumber`, `parseOptionalBoolean` helpers from `registry.tsx` for all validation — do not use Zod or other schema libs.
- Always call `asRecord(input)` before accessing fields in `validate`.
- Do not add auth, routing, or UI beyond the preview gallery and render endpoint.
