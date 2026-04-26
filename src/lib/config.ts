export const leadFormEndpoint =
  process.env.NEXT_PUBLIC_MAKE_WEBHOOK_ENDPOINT ||
  "https://hook.eu1.make.com/vsft589uc8yl88j36xy4wqdnypys2lnk";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const businessName = "Noa Beauty";

export const businessPhone =
  process.env.NEXT_PUBLIC_BUSINESS_PHONE || "054-521-4895";

export const bookingUrl =
  process.env.NEXT_PUBLIC_CAL_BOOKING_URL ||
  "https://cal.eu/daniel-baiman/טיפול-פנים";

const parsedBookingUrl = new URL(bookingUrl);

export const calOrigin =
  process.env.NEXT_PUBLIC_CAL_ORIGIN || parsedBookingUrl.origin;

export const calLink =
  process.env.NEXT_PUBLIC_CAL_LINK ||
  decodeURIComponent(parsedBookingUrl.pathname.replace(/^\/|\/$/g, ""));

export const calEmbedJsUrl =
  process.env.NEXT_PUBLIC_CAL_EMBED_JS_URL || `${calOrigin}/embed/embed.js`;

export const calEmbedNamespace =
  process.env.NEXT_PUBLIC_CAL_EMBED_NAMESPACE || "noa-beauty-booking";

export const whatsappUrl =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/972545214895";

export const instagramUrl =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/danielbaiman";
