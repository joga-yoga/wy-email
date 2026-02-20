# WY Email Service

React Email + Next.js service for WY transactional templates.

## Local Run

```sh
yarn install
yarn dev
```

- Preview gallery: `http://localhost:3000`
- Render endpoint: `POST http://localhost:3000/api/render`

## React Email Tools Preview

Run the official React Email preview app against `src/emails/templates`:

```sh
yarn email:dev
```

Then open:

- `http://localhost:3001`

## Render API

Headers:

- `x-render-secret: <RENDER_SECRET_KEY>`
- `Content-Type: application/json`

Body:

```json
{
  "templateName": "user_verify_email",
  "templateData": {
    "confirmLink": "https://wy.app/auth/verify-email?token=..."
  }
}
```

Response:

```json
{
  "html": "<!doctype html>..."
}
```
