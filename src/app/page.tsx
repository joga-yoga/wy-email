import { getTemplatePreviews, renderTemplateHtml } from "@/emails/registry";

export default async function HomePage() {
  const previews = await Promise.all(
    getTemplatePreviews().map(async (preview) => ({
      ...preview,
      html: await renderTemplateHtml(preview.templateName, preview.sampleData),
    })),
  );

  return (
    <main style={{ margin: "0 auto", maxWidth: 1300, padding: "32px 20px 48px" }}>
      <h1 style={{ margin: 0, fontSize: 32, lineHeight: "40px" }}>Galeria szablonów e-mail WY</h1>
      <p style={{ marginTop: 12, color: "#475569", maxWidth: 840 }}>
        Ta strona pokazuje podgląd wszystkich szablonów transakcyjnych obsługiwanych przez{" "}
        <code>/api/render</code>.
      </p>

      <div
        style={{
          marginTop: 24,
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(auto-fill, minmax(560px, 1fr))",
        }}
      >
        {previews.map((preview) => (
          <section
            key={preview.templateName}
            style={{
              border: "1px solid #cbd5e1",
              borderRadius: 16,
              background: "#ffffff",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "16px 18px", borderBottom: "1px solid #e2e8f0" }}>
              <h2 style={{ margin: 0, fontSize: 18 }}>{preview.label}</h2>
              <p style={{ margin: "6px 0 0", color: "#334155", fontSize: 13 }}>
                <strong>Szablon:</strong> <code>{preview.templateName}</code>
              </p>
            </div>
            <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: 14 }}>
              <pre
                style={{
                  margin: 0,
                  fontSize: 12,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  color: "#1e293b",
                }}
              >
                {JSON.stringify(preview.sampleData, null, 2)}
              </pre>
            </div>
            <div dangerouslySetInnerHTML={{ __html: preview.html }} />
          </section>
        ))}
      </div>
    </main>
  );
}
