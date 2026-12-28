// Shared by the free offers page and its API route.
export const FREE_OFFERS = 6;
export const USED_COOKIE = "tm_offers_used";
// Set by the Start For Free form: the visitor's details, one per line. The offers page needs it to open.
export const LEAD_KEY = "tm-lead-sq";
// The lead's id in the app's database, so each offer made is saved with its lead.
export const LEAD_ID_KEY = "tm-lead-id";

export type Offer = {
  name: string; hotel: string; city: string; flag: string; people: string; month: string; day_start: string; day_end: string;
  price: string; room_type: string; package_type: string; badge: string;
};

export const BADGES: Record<string, string> = {
  green: "BEST VALUE 🟢", orange: "BEST DEAL 🟠", blue: "BEST FAMILY 🔵", purple: "BEST PREMIUM 🟣",
};

const FLAG_EMOJI: Record<string, string> = { turkey: "🇹🇷", greece: "🇬🇷", bulgaria: "🇧🇬" };

// The two ready messages, worded like the app's own (routes/ventura/offer_common.py in the app).
// `group` is every offer made for the same client and city. Always Albanian, like the image itself.
export function shortMessage(o: Offer, group: Offer[]) {
  const first = o.name.split(" ")[0];
  const people = o.people ? `, për ${o.people} persona` : "";
  const dates = dateRange(o) ? ` për datat ${dateRange(o)}` : "";
  return group.length > 1
    ? `${first}, për udhëtimin tuaj në ${o.city}${people}, kemi përgatitur një përzgjedhje prej ${group.length} ofertash${dates}. Ju lutem shikoni ato. ✈️`
    : `${first}, duke u bazuar në kërkesën tuaj${people}, kemi gjetur këtë ofertë në ${o.city}${dates}. Ju lutem shikojeni. ✨`;
}

export function detailedMessage(o: Offer, group: Offer[]) {
  const nights = Number(o.day_end) - Number(o.day_start);
  const meta = [
    o.day_start && `${o.day_start} ${o.month}`.trim(),
    o.day_end && `${o.day_end} ${o.month}`.trim(),
    o.day_start && o.day_end && nights > 0 && `${nights} Net`,
    o.people && `${o.people} persona`,
  ].filter(Boolean).join(" | ");
  const hotels = group.map((h) =>
    [
      BADGES[h.badge],
      h.hotel,
      `${h.city} ${FLAG_EMOJI[h.flag] ?? ""}`.trim(),
      [h.room_type, h.package_type].filter(Boolean).join(" / "),
      h.price && `Çmimi total${h.people ? ` për ${h.people} persona` : ""} është ${h.price.replace("€", "").trim()} euro.`,
    ].filter(Boolean).join("\n"),
  );
  return [
    `${o.name.split(" ")[0]}, bazuar në kërkesën tuaj, ju kemi gjetur ${group.length > 1 ? "disa oferta" : "një ofertë"} për ${o.city}. Shikoni detajet më poshtë, dhe për çdo pyetje ose ofertë shtesë, na shkruani lirisht!`,
    meta,
    ...hotels,
  ].filter(Boolean).join("\n\n");
}

const dateRange = (o: Offer) => `${[o.day_start, o.day_end].filter(Boolean).join("–")} ${o.month}`.trim();
