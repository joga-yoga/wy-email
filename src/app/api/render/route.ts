import { NextResponse } from "next/server";

import { renderTemplateHtml, TemplateRenderError } from "@/emails/registry";

export async function POST(request: Request) {
  const secret = process.env.RENDER_SECRET_KEY;
  const authHeader = request.headers.get("x-render-secret");

  if (!secret || authHeader !== secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      templateName?: unknown;
      templateData?: unknown;
    };

    if (typeof body.templateName !== "string" || body.templateName.trim().length === 0) {
      return NextResponse.json(
        {
          error: "Invalid payload",
          details: ["templateName must be a non-empty string"],
        },
        { status: 400 },
      );
    }

    const html = await renderTemplateHtml(body.templateName, body.templateData);

    return NextResponse.json({ html });
  } catch (error) {
    if (error instanceof TemplateRenderError) {
      return NextResponse.json(
        {
          error: error.message,
          details: error.details,
        },
        { status: error.status },
      );
    }

    return NextResponse.json({ error: "Rendering failed" }, { status: 500 });
  }
}
