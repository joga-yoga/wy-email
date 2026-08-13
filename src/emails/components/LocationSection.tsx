import { Button, Section, Text } from "@react-email/components";

import { SectionHeading } from "@/emails/components/SectionHeading";
import { BUTTON_MUTED_STYLE, COLORS } from "@/emails/theme";

export interface LocationSectionData {
  locationAddress?: string | null;
  /** Prebuilt Google Maps URL. Composed backend-side from address, place id or coords. */
  mapsUrl?: string | null;
}

/**
 * "Lokalizacja" — the address, and a way to start navigating.
 *
 * ⚠ **No map image, deliberately.** The app renders an interactive map; an email cannot,
 * and the static-tile alternative is a remote image that most clients block by default,
 * costs a Maps Static API request per open, and leaks the recipient's IP and open-time to
 * Google. The address is the fact; the button is the action. Both work with images off.
 */
export function LocationSection({ locationAddress, mapsUrl }: LocationSectionData) {
  if (!locationAddress && !mapsUrl) {
    return null;
  }

  return (
    <>
      <SectionHeading>Lokalizacja</SectionHeading>
      {locationAddress ? (
        <Text
          style={{
            margin: "8px 0 0",
            color: COLORS.gray600,
            fontSize: "14px",
            lineHeight: "20px",
          }}
        >
          {locationAddress}
        </Text>
      ) : null}
      {mapsUrl ? (
        <Section style={{ marginTop: "12px" }}>
          <Button href={mapsUrl} style={BUTTON_MUTED_STYLE}>
            Nawiguj w Google Maps
          </Button>
        </Section>
      ) : null}
    </>
  );
}
