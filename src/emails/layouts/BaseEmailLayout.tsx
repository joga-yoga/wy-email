import {
  Body,
  Container,
  Font,
  Head,
  Html,
  Img,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import type { ReactNode } from "react";

interface BaseEmailLayoutProps {
  preview: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function BaseEmailLayout({ preview, title, subtitle, children }: BaseEmailLayoutProps) {
  const EMBEDDED_LOGO_DATA_URI =
    "data:image/png;base64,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";

  const WY_COLORS = {
    gray50: "#f8f8f9",
    gray100: "#f1f1f3",
    gray200: "#e6e6ea",
    gray500: "#868690",
    gray600: "#64646f",
    gray700: "#50505a",
    gray800: "#2f3138",
  } as const;

  const assetBaseUrl = process.env.EMAIL_ASSET_BASE_URL
    ? process.env.EMAIL_ASSET_BASE_URL.replace(/\/+$/, "")
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "";
  const logoUrl = assetBaseUrl ? `${assetBaseUrl}/images/wy-logo.png` : EMBEDDED_LOGO_DATA_URI;

  return (
    <Html>
      <Head />
      <Font
        fontFamily="Hind Siliguri"
        fallbackFontFamily="Arial"
        webFont={{
          url: "https://fonts.gstatic.com/s/hindsiliguri/v12/ijwGs572Xtc6ZYQws9YVwnNDZpDyNjGolS673tpRgDcqd1s.woff2",
          format: "woff2",
        }}
        fontWeight={400}
        fontStyle="normal"
      />
      <Preview>{preview}</Preview>
      <Tailwind>
        <Body
          style={{
            backgroundColor: WY_COLORS.gray100,
            color: WY_COLORS.gray700,
            fontFamily: '"Hind Siliguri", Arial, sans-serif',
            margin: "0 auto",
            padding: "32px 16px",
          }}
        >
          <Container
            style={{
              margin: "0 auto",
              width: "100%",
              maxWidth: "620px",
              overflow: "hidden",
              borderRadius: "16px",
              border: `1px solid ${WY_COLORS.gray200}`,
              backgroundColor: "#ffffff",
            }}
          >
            <Section
              style={{
                padding: "28px 32px",
                backgroundColor: "#ffffff",
                borderBottom: `1px solid ${WY_COLORS.gray200}`,
                textAlign: "center",
              }}
            >
              <Section style={{ marginBottom: "12px", textAlign: "center" }}>
                <Img
                  src={logoUrl}
                  alt="Wyjazdy Yoga"
                  width="56"
                  height="56"
                  style={{
                    margin: "0 auto",
                    display: "block",
                    borderRadius: "9999px",
                    padding: "4px",
                    backgroundColor: "#ffffff",
                  }}
                />
              </Section>
              <Text
                style={{
                  margin: "8px 0 0",
                  color: WY_COLORS.gray800,
                  fontSize: "24px",
                  lineHeight: "32px",
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                {title}
              </Text>
              {subtitle ? (
                <Text
                  style={{
                    margin: "8px 0 0",
                    color: WY_COLORS.gray600,
                    fontSize: "14px",
                    lineHeight: "24px",
                    textAlign: "center",
                  }}
                >
                  {subtitle}
                </Text>
              ) : null}
            </Section>
            <Section
              style={{
                height: "8px",
                backgroundColor: WY_COLORS.gray50,
                borderBottom: `1px solid ${WY_COLORS.gray200}`,
              }}
            />
            <Section style={{ padding: "32px" }}>{children}</Section>
            <Section
              style={{
                padding: "20px 32px",
                borderTop: `1px solid ${WY_COLORS.gray200}`,
                backgroundColor: WY_COLORS.gray50,
              }}
            >
              <Section style={{ marginBottom: "12px", textAlign: "center" }}>
                <Text
                  style={{
                    margin: 0,
                    color: WY_COLORS.gray800,
                    fontSize: "22px",
                    lineHeight: "28px",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  wyjazdy
                  <span
                    style={{
                      marginLeft: "2px",
                      display: "inline-block",
                      borderRadius: "6px",
                      padding: "2px 6px 3px",
                      color: "#ffffff",
                      backgroundColor: WY_COLORS.gray700,
                      fontSize: "18px",
                      lineHeight: "20px",
                      verticalAlign: "baseline",
                    }}
                  >
                    .yoga
                  </span>
                </Text>
              </Section>

              <Text
                style={{
                  margin: 0,
                  color: WY_COLORS.gray600,
                  fontSize: "14px",
                  lineHeight: "20px",
                }}
              >
                Potrzebujesz pomocy? Odpowiedz na tę wiadomość, a nasz zespół Ci pomoże.
              </Text>
              <Text
                style={{
                  margin: "4px 0 0",
                  color: WY_COLORS.gray500,
                  fontSize: "14px",
                  lineHeight: "20px",
                }}
              >
                wyjazdy.yoga • wiadomość systemowa
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
