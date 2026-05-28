export type SettingsMapLike = Record<string, string | undefined>;

export type ContactSettings = {
  studioName: string;
  phone: string;
  telHref: string;
  zaloPhone: string;
  zaloUrl: string;
  messengerUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  websiteUrl: string;
  address: string;
  openingHours: string;
  areaServed: string;
  googleMapEmbedUrl: string;
  googleMapDirectionUrl: string;
};

const DEFAULT_PHONE = "039 323 1806";

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  studioName: "LUNA Photo Studio",
  phone: DEFAULT_PHONE,
  telHref: `tel:${normalizePhoneForHref(DEFAULT_PHONE)}`,
  zaloPhone: DEFAULT_PHONE,
  zaloUrl: `https://zalo.me/${normalizePhoneForHref(DEFAULT_PHONE)}`,
  messengerUrl: "https://m.me/lunaphotostudio",
  facebookUrl: "",
  tiktokUrl: "",
  websiteUrl: "",
  address: "Quang Ngai, Viet Nam",
  openingHours: "08:00 - 21:00",
  areaServed: "Studio, outdoor and customer locations by appointment",
  googleMapEmbedUrl: "",
  googleMapDirectionUrl: "",
};

function settingValue(settings: SettingsMapLike, key: string) {
  return settings[key]?.trim() || "";
}

export function normalizePhoneForHref(value: string) {
  return value.replace(/[^\d+]/g, "");
}

function normalizeOpeningHours(value: string) {
  if (!value) return DEFAULT_CONTACT_SETTINGS.openingHours;

  try {
    const parsed = JSON.parse(value) as Record<string, unknown>;
    const parts = [parsed.weekdays, parsed.saturday, parsed.sunday]
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      .map((item) => item.trim());

    return parts.length ? parts.join(" / ") : value;
  } catch {
    return value;
  }
}

export function getContactSettings(settings: SettingsMapLike = {}): ContactSettings {
  const studioName = settingValue(settings, "studio_name") || DEFAULT_CONTACT_SETTINGS.studioName;
  const phone = settingValue(settings, "phone") || DEFAULT_CONTACT_SETTINGS.phone;
  const normalizedPhone = normalizePhoneForHref(phone) || normalizePhoneForHref(DEFAULT_CONTACT_SETTINGS.phone);
  const zaloPhone = settingValue(settings, "zalo_phone") || phone;
  const normalizedZaloPhone = normalizePhoneForHref(zaloPhone) || normalizedPhone;

  return {
    studioName,
    phone,
    telHref: `tel:${normalizedPhone}`,
    zaloPhone,
    zaloUrl: settingValue(settings, "zalo_url") || `https://zalo.me/${normalizedZaloPhone}`,
    messengerUrl: settingValue(settings, "messenger_url") || DEFAULT_CONTACT_SETTINGS.messengerUrl,
    facebookUrl: settingValue(settings, "facebook_url"),
    tiktokUrl: settingValue(settings, "tiktok_url"),
    websiteUrl: settingValue(settings, "website_url"),
    address: settingValue(settings, "address") || DEFAULT_CONTACT_SETTINGS.address,
    openingHours: normalizeOpeningHours(settingValue(settings, "opening_hours")),
    areaServed: settingValue(settings, "area_served") || DEFAULT_CONTACT_SETTINGS.areaServed,
    googleMapEmbedUrl: settingValue(settings, "google_map_embed_url"),
    googleMapDirectionUrl: settingValue(settings, "google_map_direction_url"),
  };
}
