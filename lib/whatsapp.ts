/**
 * Single source of truth for the brand's WhatsApp contact.
 *
 * The number is stored in E.164 form without the leading `+` (as wa.me expects).
 * +20 10 17810711 → 201017810711.
 */
export const WHATSAPP_NUMBER = '201017810711';

/** Build a wa.me deep link with a pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
