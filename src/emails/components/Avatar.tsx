import { Img } from "@react-email/components";

import { CLASS_COLOR_700, hashSeedToClassColor } from "@/emails/classColors";
import { COLORS } from "@/emails/theme";

interface AvatarProps {
  /** Stable id — instructor id, studio id. **Not** the name: a rename must not change
   * the colour. Falls back to the name only when no id is available. */
  seed: string;
  name: string;
  /** Cloudinary public id, as stored on the entity. */
  imageId?: string | null;
  size?: number;
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/**
 * Email counterpart of the app's `HashedAvatar`: the photo when there is one, otherwise
 * a filled circle in the hue hashed from `seed`, with white initials.
 *
 * **Three email-specific decisions, none of them cosmetic:**
 *
 * 1. **The circle is baked into the pixels, not the CSS.** Cloudinary's `r_max` returns
 *    an already-round PNG, so it stays round in Outlook's Word renderer, which ignores
 *    `border-radius`. `c_fill,g_face` crops to the face rather than the image centre.
 * 2. **It is requested at 2x** for retina displays, then sized down in HTML.
 * 3. **Blocked images degrade to the initials.** Most clients hide remote images until
 *    the reader allows them, so the `<Img>` carries the hue as a background colour and
 *    the initials as `alt` — a blocked image looks like the fallback avatar rather than
 *    a broken-image icon.
 *
 * With no `CLOUDINARY_CLOUD_NAME` configured there is no URL to build, so it renders the
 * initials circle. That is the correct degradation, not a bug to work around.
 */
export function Avatar({ seed, name, imageId, size = 20 }: AvatarProps) {
  const hue = hashSeedToClassColor(seed || name);
  const fill = CLASS_COLOR_700[hue];
  const letters = initials(name);

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const src =
    imageId && cloudName
      ? `https://res.cloudinary.com/${cloudName}/image/upload/` +
        `w_${size * 2},h_${size * 2},c_fill,g_face,r_max,f_png/${imageId}`
      : null;

  if (src) {
    return (
      <Img
        src={src}
        alt={letters}
        width={size}
        height={size}
        style={{
          display: "block",
          borderRadius: "9999px",
          backgroundColor: fill,
          color: COLORS.white,
          fontSize: `${Math.round(size * 0.4)}px`,
          fontWeight: 600,
          textAlign: "center",
          lineHeight: `${size}px`,
        }}
      />
    );
  }

  // No image: a coloured cell with the initials. `border-radius` squares off in Outlook,
  // which is an acceptable degradation — the colour and the letters still identify the
  // person.
  return (
    <table
      cellPadding={0}
      cellSpacing={0}
      border={0}
      role="presentation"
      style={{ borderCollapse: "separate" }}
    >
      <tbody>
        <tr>
          <td
            align="center"
            valign="middle"
            width={size}
            height={size}
            style={{
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "9999px",
              backgroundColor: fill,
              color: COLORS.white,
              fontSize: `${Math.round(size * 0.4)}px`,
              fontWeight: 600,
              lineHeight: `${size}px`,
              textAlign: "center",
            }}
          >
            {letters}
          </td>
        </tr>
      </tbody>
    </table>
  );
}
