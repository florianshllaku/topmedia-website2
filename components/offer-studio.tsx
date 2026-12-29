"use client";
/* eslint-disable @next/next/no-img-element -- the photos and finished offers are blob: URLs, which next/image can't load */

import {
  BarChart3, Calendar, Check, Copy, Image as ImageIcon, LayoutGrid, LoaderCircle, Lock, Plus, Share2, SquarePen, SquarePlay, Tag, User, X, Zap,
  type LucideIcon,
} from "lucide-react";
import { Inter } from "next/font/google";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { whatsappUrl } from "@/components/ui/whatsapp-button";
import { BADGES, FREE_OFFERS, LEAD_ID_KEY, LEAD_KEY, USED_COOKIE, detailedMessage, shortMessage, type Offer } from "@/lib/free-offers";
import { getT, type Lang } from "@/lib/i18n";

// A working copy of the app's Create Offer page (templates/main/tabs/offer45.html in the TopMedia app), in the browser
// window from the home page. Only the Summer Offer works; the rest of the app is shown but locked.

const inter = Inter({ subsets: ["latin", "latin-ext"] });

const nav: { label: string; icon: LucideIcon; active?: boolean }[] = [
  { label: "Dashboard", icon: LayoutGrid },
  { label: "Create Post", icon: SquarePen },
  { label: "Create Offer", icon: Tag, active: true },
  { label: "Agency Offer", icon: Tag },
  { label: "Create Free Post", icon: Plus },
  { label: "Video Test", icon: SquarePlay },
  { label: "Scheduling", icon: Calendar },
  { label: "Analytics", icon: BarChart3 },
];
const tabs = ["Triangel Offer", "Ticketa Offer", "Four Square Offer", "Tri Circle Offer", "Summer Offer", "Plus Offer", "Winter Offer", "Winter Offer OT", "Citi Offer"];

const flags = [
  { value: "", label: "No flag", src: "" },
  { value: "turkey", label: "Turkey", src: "/flags/turkey.png" },
  { value: "greece", label: "Greece", src: "/flags/greece.webp" },
  { value: "bulgaria", label: "Bulgaria", src: "/flags/bulgaria.png" },
];
const cityFlag: Record<string, string> = Object.fromEntries(
  Object.entries({
    turkey: "antalya istanbul stamboll bodrum alanya marmaris fethiye kemer belek side kusadasi dalaman izmir ankara",
    greece: "athinë athine athens corfu korfuz santorini mykonos rhodes rodos crete kreta thessaloniki selanik zakynthos zakinto halkidiki kavala katerini",
    bulgaria: "bansko borovets pamporovo sofia plovdiv varna burgas",
  }).flatMap(([flag, cities]) => cities.split(" ").map((city) => [city, flag])),
);

// Values are Albanian because they are printed on the offer image.
const services = ["Bileta e aeroplanit", "Transferi", "Akomodimi", "Ultra all inclusive", "24/7 Mbështetje"];
const rooms = ["Standard room", "Standard room land view", "Standard Room River View", "Standard Club Room", "Deluxe Room Land View", "Economy Room", "Garden Room Without Balcony"];
const packages = ["All Inclusive", "Ultra All Inclusive", "Non Alcoholic All Inclusive"];
const sources = [["google", "Google"], ["booking", "Booking.com"], ["tripadvisor", "TripAdvisor"]] as const;
type Source = (typeof sources)[number][0];
const experiences = [["family", "👨‍👩‍👧", "Family"], ["couples", "❤️", "Couples"], ["adults", "🥂", "Adults"], ["friends", "🎉", "Friends"], ["luxury", "💎", "Luxury"]];
const languages = [["sq", "Shqip"], ["en", "English"]];
// Where image1 to image4 land on the finished offer.
const slots = ["Header", "Bottom left", "Bottom right", "Right"];
const questions = [
  "Cili është buxheti total që po mendoni?",
  "A po udhëtoni si familje, çift apo me shoqëri?",
  "A dëshironi hotel të qetë apo me më shumë entertainment?",
  "A është ushqimi një nga prioritetet kryesore?",
  "A dëshironi resort të madh apo hotel më kompakt?",
  "Çka është “must-have” për këtë pushim?",
];
const loaderTexts = ["Designing the offer...", "Adding the photos...", "Placing the icons and details...", "Placing the best price...", "Preparing the final look..."];

const empty = {
  city: "", flag: "", hotel: "", name: "", people: "", month: "", day_start: "", day_end: "", price: "", room_type: "", package_type: "",
  description: "", hotel_color: "white", badge_color: "green",
  // Empty keeps the artwork's own look: its gradient, blue icons and green price circle.
  // The text on them (black or white) is picked from these colors when the offer is made.
  info_bg: "", icon_color: "",
  google_rating: "", google_reviews: "", booking_rating: "", booking_reviews: "", tripadvisor_rating: "", tripadvisor_reviews: "",
};
type Fields = typeof empty;
const noRatings = { google_rating: "", google_reviews: "", booking_rating: "", booking_reviews: "", tripadvisor_rating: "", tripadvisor_reviews: "" };
const MAX_TRAY = 10;
// `source` is the Booking.com address of a photo picked there.
type Photo = { blob: Blob; url: string; source?: string } | null;
// Everything the form holds, kept with each finished offer: opening that offer again brings its form back.
type Form = {
  f: Fields; picked: string[]; photos: Photo[]; tray: NonNullable<Photo>[]; reviews: boolean; badge: boolean; off: Source[]; experience: string; language: string;
};
// `token`: the server's proof that this offer was counted, so redrawing it is free.
type Result = Offer & { blob: Blob; url: string; form: Form; token: string };

// Phone photos are far bigger than the image needs, and the host refuses uploads over 4.5 MB: shrink to a 1400px JPEG.
// Logos go as an 800px PNG instead, so their transparent background stays.
async function shrink(file: Blob, type = "image/jpeg", max = 1400): Promise<Photo> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.85));
  if (!blob) throw new Error("not an image");
  return { blob, url: URL.createObjectURL(blob) };
}

// `down` means the lookup itself failed, which is not the same as a hotel that has nothing.
// `usedUp`: refused because the free offers (or today's lookups) are used up, not because anything is broken.
async function lookUp(kind: "ratings" | "description" | "photos", query: Record<string, string>) {
  try {
    const res = await fetch(`/api/hotel/${kind}?${new URLSearchParams(query)}`);
    if (res.ok) return await res.json();
    const code = await res.json().then((d) => d.error, () => "");
    return { down: true, usedUp: code === "used_up" };
  } catch {
    return { down: true };
  }
}

const noSubscribe = () => () => {};
// "" when the visitor hasn't filled in the form; null when the browser blocks storage (then let them in).
const readLead = () => {
  try {
    return localStorage.getItem(LEAD_KEY) ?? "";
  } catch {
    return null;
  }
};
const readUsed = () => Math.min(FREE_OFFERS, Number(document.cookie.match(new RegExp(`(?:^|; )${USED_COOKIE}=(\\d+)`))?.[1]) || 0);

export function OfferStudio({ lang }: { lang: Lang }) {
  const t = getT(lang);
  const router = useRouter();
  const lead = useSyncExternalStore<string | null | undefined>(noSubscribe, readLead, () => undefined);
  // The cookie is read again on every render; each finished offer renders the page.
  const used = useSyncExternalStore(noSubscribe, readUsed, () => 0);
  const left = FREE_OFFERS - used;

  const [f, setF] = useState<Fields>(empty);
  const [picked, setPicked] = useState<string[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([null, null, null, null]);
  const [reviews, setReviews] = useState(true);
  // Rating sources the visitor switched off.
  const [off, setOff] = useState<Source[]>([]);
  const [ratingsNote, setRatingsNote] = useState<"" | "loading" | "done" | "none" | "down">("");
  const [usedUp, setUsedUp] = useState(false);
  const [experience, setExperience] = useState("");
  const [language, setLanguage] = useState("sq");
  const [descriptionNote, setDescriptionNote] = useState<"" | "loading" | "done" | "none" | "down" | "hotel">("");
  // The Booking.com photos: null while they load.
  const [pool, setPool] = useState<string[] | null>([]);
  const [poolDown, setPoolDown] = useState(false);
  const [adding, setAdding] = useState("");
  // "Fotot e Zgjedhura": the photos picked from Booking.com, ready to drop on any place.
  const [tray, setTray] = useState<NonNullable<Photo>[]>([]);
  const [badge, setBadge] = useState(false);
  // The agency's logo stays for every offer, so "+" (another hotel) keeps it.
  const [logo, setLogo] = useState<Photo>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [current, setCurrent] = useState(0);
  // A new offer (counts on its first Generate) or the current one being redrawn (free). Only "+" starts a new one.
  const [fresh, setFresh] = useState(true);
  const [long, setLong] = useState(false);
  const [copied, setCopied] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDialogElement>(null);
  const poolRef = useRef<HTMLDialogElement>(null);
  // What each lookup was last asked for: the same question isn't sent twice, and a late answer to an old one is dropped.
  const asked = useRef({ ratings: "", description: "", photos: "" });
  // Ratings the visitor typed; a lookup never replaces them.
  const typed = useRef(new Set<Source>());
  const lastTrip = useRef("");
  // The ratings lookup still running, so Generate can wait for it instead of having the app look them up again.
  const ratingsLookup = useRef<ReturnType<typeof lookUp> | null>(null);

  // This page comes after the form.
  useEffect(() => {
    if (lead === "") router.replace(lang === "sq" ? "/sq/start-free" : "/start-free");
  }, [lead, lang, router]);

  // The finished offers live only in this tab, so ask before a reload throws them away.
  useEffect(() => {
    if (!results.length) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [results.length]);

  const set = (name: keyof Fields) => (value: string) => setF((old) => ({ ...old, [name]: value }));
  const result = results[current];
  const group = result ? results.filter((r) => r.name === result.name && r.city === result.city) : [];
  const message = result ? (long ? detailedMessage(result, group) : shortMessage(result, group)) : "";
  // Always in Albanian, like the details saved by the form.
  const upgrade = whatsappUrl(["Përshëndetje! I krijova ofertat falas me TopMedia dhe dua të vazhdoj.", lead].filter(Boolean).join("\n\n"));

  async function setPhoto(i: number, file: Blob | undefined) {
    if (!file) return;
    setError("");
    try {
      const photo = await shrink(file);
      setPhotos((old) => old.map((p, n) => (n === i ? photo : p)));
    } catch {
      setError(t("This photo can't be opened. Try a JPG or PNG."));
    }
  }

  async function pickLogo(file: Blob | undefined) {
    if (!file) return;
    setError("");
    try {
      setLogo(await shrink(file, "image/png", 800));
    } catch {
      setError(t("This logo can't be opened. Try a PNG or JPG."));
    }
  }

  const hotel = f.hotel.trim();
  const city = f.city.trim();
  const trip = `${hotel}|${city}`.toLowerCase();

  // Runs when the visitor leaves the city or hotel field.
  function hotelTyped() {
    if (!hotel || !city) return;
    // Another hotel: nothing of the previous one may end up on its offer.
    if (lastTrip.current && lastTrip.current !== trip) {
      typed.current.clear();
      setPhotos((old) => old.map((p) => (p?.source ? null : p)));
      setTray([]);
      if (descriptionNote === "done") setF((old) => ({ ...old, description: "" }));
    }
    lastTrip.current = trip;
    findRatings();
    writeDescription(experience, language);
  }

  async function findRatings() {
    if (asked.current.ratings === trip) return;
    asked.current.ratings = trip;
    const fill = (found: Partial<Record<Source, { rating?: unknown; reviews?: unknown } | null>>) =>
      setF((old) => {
        const next = { ...old };
        for (const [id] of sources) {
          if (typed.current.has(id)) continue;
          next[`${id}_rating`] = String(found[id]?.rating ?? "");
          next[`${id}_reviews`] = String(found[id]?.reviews ?? "");
        }
        return next;
      });
    // The previous hotel's ratings go away at once.
    fill({});
    setRatingsNote("loading");
    const lookup = lookUp("ratings", { hotel, city });
    ratingsLookup.current = lookup;
    const found = await lookup;
    if (asked.current.ratings !== trip) return;
    fill(found);
    const any = sources.some(([id]) => found[id]?.rating);
    // Not an answer about this hotel, so leaving the field again may retry.
    if (found.down) asked.current.ratings = "";
    if (found.usedUp) setUsedUp(true);
    setRatingsNote(any ? "done" : found.down ? "down" : "none");
  }

  async function writeDescription(audience: string, lang: string) {
    if (!audience) return;
    if (!hotel || !city) return setDescriptionNote("hotel");
    const key = [trip, audience, lang].join("|");
    if (asked.current.description === key) return;
    asked.current.description = key;
    setDescriptionNote("loading");
    const { description, down, usedUp: refused } = await lookUp("description", { hotel, city, audience, language: lang });
    if (asked.current.description !== key) return;
    if (refused) setUsedUp(true);
    if (description) setF((old) => ({ ...old, description }));
    else asked.current.description = "";
    setDescriptionNote(description ? "done" : down ? "down" : "none");
  }

  async function openPhotos() {
    if (!hotel || !city) return setError(t("Type the city and the hotel first."));
    setError("");
    poolRef.current?.showModal();
    if (asked.current.photos === trip) return;
    asked.current.photos = trip;
    setPool(null);
    const { photos: found = [], down, usedUp: refused } = await lookUp("photos", { hotel, city });
    if (asked.current.photos !== trip) return;
    if (refused) setUsedUp(true);
    if (!found.length) asked.current.photos = "";
    setPoolDown(!!down);
    setPool(found);
  }

  // A picked photo joins the tray and fills the next empty place. Picking it again takes it out of both.
  async function pickPhoto(source: string) {
    if (adding) return;
    if (tray.some((p) => p.source === source)) return dropPhoto(source);
    if (tray.length >= MAX_TRAY) return;
    setAdding(source);
    try {
      const photo = { ...(await shrink(await fetch(source).then((res) => res.blob())))!, source };
      setTray((old) => [...old, photo]);
      placePhoto(photo);
    } catch {
      setError(t("This photo can't be opened. Try another one."));
    } finally {
      setAdding("");
    }
  }
  const placePhoto = (photo: Photo, slot?: number) =>
    setPhotos((old) => {
      const at = slot ?? old.indexOf(null);
      return old.map((p, n) => (n === at ? photo : p));
    });
  function dropPhoto(source?: string) {
    setTray((old) => old.filter((p) => p.source !== source));
    setPhotos((old) => old.map((p) => (p?.source === source ? null : p)));
  }

  // The "+" of the strip: another hotel for the same client, so the client, the dates and the city stay.
  function newOffer() {
    setFresh(true);
    setF({ ...f, hotel: "", price: "", room_type: "", package_type: "", description: "", ...noRatings });
    setPhotos([null, null, null, null]);
    setTray([]);
    setExperience("");
    setRatingsNote("");
    setDescriptionNote("");
    setSeconds("");
    typed.current.clear();
    asked.current = { ratings: "", description: "", photos: "" };
    lastTrip.current = "";
  }

  function openOffer(i: number) {
    const { form } = results[i];
    setCurrent(i);
    setFresh(false);
    setF(form.f);
    setPicked(form.picked);
    setPhotos(form.photos);
    setTray(form.tray);
    setReviews(form.reviews);
    setBadge(form.badge);
    setOff(form.off);
    setExperience(form.experience);
    setLanguage(form.language);
    setRatingsNote("");
    setDescriptionNote("");
    setSeconds("");
    // Its ratings and description are already there, so leaving a field must not fetch them again.
    const key = `${form.f.hotel.trim()}|${form.f.city.trim()}`.toLowerCase();
    asked.current = { ratings: key, description: [key, form.experience, form.language].join("|"), photos: "" };
    lastTrip.current = key;
  }

  function removeOffer(i: number) {
    if (!window.confirm(t("Remove this offer? It can't be brought back."))) return;
    setResults(results.filter((_, n) => n !== i));
    // The form still holds the removed offer: making it again counts as a new one.
    if (i === current) setFresh(true);
    setCurrent(Math.max(0, i < current || current === results.length - 1 ? current - 1 : current));
  }

  async function generate(e: FormEvent) {
    e.preventDefault();
    const editing = fresh ? undefined : results[current];
    if (busy || (!editing && !left)) return;
    // A redraw is free only for the same hotel, or the 6 free offers would have no end.
    if (editing && `${hotel}|${city}`.toLowerCase() !== `${editing.hotel}|${editing.city}`.toLowerCase()) {
      return setError(left ? t("Another hotel is a new offer. Press + to start it.") : t("Your free offers are used, so this offer's hotel and city can't change."));
    }
    setBusy(true);
    setError("");
    setSeconds("");
    // On phones the result sits below the form.
    if (window.innerWidth < 1024) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    const data = new FormData();
    const hidden = sources.flatMap(([id]) => (reviews && !off.includes(id) ? [] : [`${id}_rating`, `${id}_reviews`]));
    for (const [name, value] of Object.entries(f)) if (!hidden.includes(name)) data.set(name, value);
    for (const s of picked) data.append("services", s);
    photos.forEach((p, i) => p && data.set(`image${i + 1}`, p.blob, `photo${i + 1}.jpg`));
    if (badge) data.set("badge_enabled", "on");
    if (logo) data.set("logo", logo.blob, "logo.png");
    // Without a chosen color the artwork's own look stays: white details on the gradient, black price on the green circle.
    // The price circle is a lighter or darker shade of the details color, so the two read as one.
    const circle = shade(f.info_bg);
    data.set("info_text", textOn(f.info_bg, "#ffffff"));
    if (circle) data.set("circle_color", circle);
    data.set("circle_text", textOn(circle, "#000000"));
    try {
      const leadId = localStorage.getItem(LEAD_ID_KEY);
      if (leadId) data.set("lead_id", leadId);
    } catch {
      // Storage is blocked: the offer is saved without its lead.
    }
    const start = performance.now();
    try {
      if (reviews) {
        data.set("reviews_footer", "on");
        let note = ratingsNote;
        // Still loading: wait for that lookup, which is already part done, rather than having the app start a new one.
        if (note === "loading" && ratingsLookup.current) {
          const found = await ratingsLookup.current;
          for (const [id] of sources) {
            if (typed.current.has(id) || off.includes(id) || !found[id]?.rating) continue;
            data.set(`${id}_rating`, String(found[id].rating));
            data.set(`${id}_reviews`, String(found[id].reviews ?? ""));
          }
          note = found.down ? "down" : "done";
        }
        // No answer about the ratings (the lookup is down): the app looks up the empty ones itself.
        // Not when a source is unchecked, because the app can't be told to skip it.
        if (note !== "done" && note !== "none" && !off.length) data.set("fetch_ratings", "on");
      }

      if (editing) data.set("offer_token", editing.token);
      const res = await fetch("/api/summer-offer", { method: "POST", body: data });
      if (!res.ok) {
        const code = await res.json().then((d) => d.error, () => "");
        setError(
          code === "used_up" ? t("You have used your free offers. Write to us and we continue together.")
          : code === "photo" ? t("This photo can't be opened. Try a JPG or PNG.")
          : t("The offer could not be made. It did not count, so please try again."),
        );
        return;
      }
      const blob = await res.blob();
      const made = { ...f, name: f.name.trim(), city: f.city.trim(), hotel: f.hotel.trim(), badge: badge ? f.badge_color : "", blob, url: URL.createObjectURL(blob), form: { f, picked, photos, tray, reviews, badge, off, experience, language }, token: res.headers.get("X-Offer-Token") ?? "" };
      if (editing) {
        setResults(results.map((r, n) => (n === current ? made : r)));
      } else {
        setResults([...results, made]);
        setCurrent(results.length);
      }
      setFresh(false);
      setSeconds(((performance.now() - start) / 1000).toFixed(1));
    } catch {
      setError(t("No connection. Check your internet and try again."));
    } finally {
      setBusy(false);
    }
  }

  function flash(what: string) {
    setCopied(what);
    setTimeout(() => setCopied(""), 1600);
  }
  async function copyText(text: string, what: string) {
    try {
      await navigator.clipboard.writeText(text);
      flash(what);
    } catch {
      setError(t("Your browser blocked copying."));
    }
  }
  async function copyImage() {
    try {
      // Clipboards only take PNG. The promise goes inside ClipboardItem because Safari needs write() called right on the tap.
      const png = createImageBitmap(result.blob).then((bitmap) => {
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        canvas.getContext("2d")!.drawImage(bitmap, 0, 0);
        return new Promise<Blob>((done, no) => canvas.toBlob((b) => (b ? done(b) : no(new Error("no image"))), "image/png"));
      });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
      flash("image");
    } catch {
      setError(t("Your browser can't copy images. Use Download instead."));
    }
  }
  const fileName = (r: Result) => `${r.hotel}-${r.name}`.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase() + ".jpg";
  function download(list: Result[]) {
    list.forEach((r, i) =>
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = r.url;
        a.download = list.length > 1 ? `${i + 1}-${fileName(r)}` : fileName(r);
        a.click();
      }, i * 300),
    );
  }
  async function share() {
    const files = [new File([result.blob], fileName(result), { type: "image/jpeg" })];
    if (!navigator.canShare?.({ files })) return download([result]);
    // Rejects when the visitor closes the share sheet: nothing to do.
    await navigator.share({ files, text: message }).catch(() => {});
  }

  const text = (name: keyof Fields, label: string, placeholder: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field label={t(label)}>
      <input
        value={f[name]}
        onChange={(e) => set(name)(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        maxLength={60}
        // Spaces alone don't count as an answer.
        pattern={extra.required ? ".*\\S.*" : undefined}
        {...extra}
        className={input}
      />
    </Field>
  );
  const select = (name: keyof Fields, label: string, options: string[]) => (
    <Field label={t(label)}>
      <select value={f[name]} onChange={(e) => set(name)(e.target.value)} className={dropdown}>
        <option value="">—</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  );

  const unreachable = usedUp ? t("You have used your free offers. Write to us and we continue together.")
    : t("The hotel data can't be reached right now. Fill it in yourself, or try again later.");
  const locked = t("Unlocks with your TopMedia account");

  return (
    <main className="mx-auto w-full max-w-[1560px] px-3 pb-16 sm:px-4">
      <div className="flex flex-col items-center gap-3 pt-4 pb-8 text-center">
        <h1 className="text-3xl uppercase sm:text-5xl">{t("Your 6 offers. Make them now.")}</h1>
        <p className="text-lg text-brand-onyx/75 lg:whitespace-nowrap">{t("This is the real TopMedia. Type a hotel, press the button and send the offer to your client.")}</p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-brand-blue shadow-[0_24px_60px_rgb(15_15_15/0.35)] ring-1 ring-brand-onyx/10">
        <div aria-hidden className="flex items-center gap-3 px-4 py-2.5">
          <span className="flex flex-1 gap-2">
            <span className="size-3 rounded-full bg-brand-red" />
            <span className="size-3 rounded-full bg-brand-white" />
            <span className="size-3 rounded-full bg-brand-lime" />
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-brand-white/20 px-6 py-1.5 text-xs leading-none text-brand-white sm:px-10 sm:text-sm">
            <Lock className="size-3.5" />
            app.topmedia.wtf
          </span>
          <span className="flex-1" />
        </div>

        <div className={`${inter.className} flex bg-[#f4f5f9] text-[13px] text-[#0d0d14] xl:h-[clamp(640px,calc(100dvh-60px),880px)]`}>
          <aside className="hidden w-[220px] shrink-0 flex-col bg-[#123abc] text-white xl:flex">
            <div className="flex justify-center border-b border-white/15 px-4 pt-5 pb-5">
              <img src="/images/logo.png" alt="TopMedia" className="size-24 rounded-full" />
            </div>
            <div className="flex flex-1 flex-col gap-px overflow-y-auto px-2 pt-3.5 pb-2.5">
              {nav.map((item) => <NavItem key={item.label} {...item} hint={locked} />)}
            </div>
            <div className="flex flex-col border-t border-white/15 px-2 pt-2 pb-4">
              <NavItem label="Profile" icon={User} hint={locked} />
            </div>
          </aside>

          <div className="relative flex min-w-0 flex-1 flex-col px-3 py-4 sm:p-6 xl:px-8 xl:py-7">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 xl:mb-7">
              <div>
                <p className="text-xl leading-6 font-bold tracking-[-0.4px]">Create <span className="text-[#123abc]">Offer</span></p>
                <p className="mt-1 text-[#9a9ab0]">{t("Fill in the details on the left, see the result on the right.")}</p>
              </div>
              <p role="status" className="flex items-center gap-2 rounded-full border border-black/8 bg-white py-1.5 pr-3.5 pl-1.5 text-[12.5px] leading-5 font-semibold shadow-[0_2px_10px_rgb(0_0_0/0.06)] xl:absolute xl:top-3.5 xl:right-5">
                <span className={`rounded-full px-2.5 text-[11px] text-white ${left ? "bg-[#123abc]" : "bg-[#dc3027]"}`}>{t("Free")}</span>
                {left} / {FREE_OFFERS} {t("offers left")}
              </p>
            </div>

            <div className="mb-4 flex w-full max-w-fit shrink-0 gap-0.5 overflow-x-auto rounded-[11px] border border-black/8 bg-white p-1 [scrollbar-width:none] xl:mb-6">
              {/* On phones the working tab comes first, so it isn't hidden behind a scroll. */}
              {tabs.map((tab) => {
                const on = tab === "Summer Offer";
                return (
                  <button
                    key={tab}
                    type="button"
                    disabled={!on}
                    aria-pressed={on}
                    title={on ? undefined : locked}
                    className={`rounded-lg px-4 py-[7px] leading-4 font-semibold whitespace-nowrap xl:order-none xl:px-[22px] xl:whitespace-normal ${on ? "order-first cursor-pointer bg-[#123abc] text-white" : "cursor-not-allowed text-[#6a6a82]"}`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[clamp(300px,32vw,460px)_minmax(0,1fr)]">
              <form onSubmit={generate} className="@container flex min-h-0 flex-col overflow-hidden rounded-[14px] border border-[#ccc] bg-[#f9f8f4]">
                {/* `relative` keeps the hidden checkboxes inside this scrolling box: without it a click on one makes the browser scroll the whole page.
                    While an offer is being made the form is locked, so the result always matches what is typed. */}
                <fieldset disabled={busy} className={`relative min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 ${scrollbar}`}>
                  <Section title={t("Hotel preset")}>
                    <div title={locked} className="flex cursor-not-allowed items-end gap-2 opacity-60">
                      <div className="min-w-0 flex-1">
                        <Field label={t("Search / choose a hotel from your presets")}>
                          <input disabled placeholder={locked} className={`${input} cursor-not-allowed`} />
                        </Field>
                      </div>
                      <span aria-hidden className="flex h-[26px] items-center rounded-[9px] bg-[#2ea043] px-[13px] text-xs font-semibold text-white">+</span>
                    </div>
                  </Section>

                  <Section title={t("Your agency logo")}>
                    <div className="flex items-center gap-3">
                      <label
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); pickLogo(e.dataTransfer.files[0]); }}
                        className={`relative flex h-[72px] w-36 shrink-0 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-[10px] border-[1.5px] bg-[#1f2a44] px-2 text-[10.5px] font-semibold text-white/70 transition-colors hover:border-[#123abc] has-focus-visible:ring-2 has-focus-visible:ring-[#123abc]/50 ${logo ? "border-[#123abc]" : "border-dashed border-black/14"}`}
                      >
                        {/* Emptied after each pick, so choosing the same file again still counts. */}
                        <input type="file" accept="image/*" aria-label={t("Upload your logo")} onChange={(e) => { pickLogo(e.target.files?.[0]); e.target.value = ""; }} className="sr-only" />
                        {logo ? <img src={logo.url} alt={t("Your logo")} className="max-h-full max-w-full object-contain p-2" /> : <><ImageIcon className="size-4 shrink-0 opacity-60" strokeWidth={1.5} />{t("Upload your logo")}</>}
                      </label>
                      {logo && (
                        <button type="button" onClick={() => setLogo(null)} className="cursor-pointer text-xs font-semibold text-[#6a6a82] underline">
                          {t("Remove logo")}
                        </button>
                      )}
                      <p className="text-[11px] leading-snug text-[#6a6a82]">{t("A white logo on a transparent background (PNG) looks best on the photo.")}</p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <ColorField label={t("Color behind the client details")} value={f.info_bg} onChange={set("info_bg")} fallback="#0d47a1" reset={t("Use the gradient")} pick={t("Pick a color")} />
                      <ColorField label={t("Icon color")} value={f.icon_color} onChange={set("icon_color")} fallback="#0d65c9" reset={t("Original color")} pick={t("Pick a color")} />
                    </div>
                  </Section>

                  <Section title={t("City & flag")}>
                    <div className="grid grid-cols-2 gap-2.5">
                      <Field label={t("City name")}>
                        <input
                          value={f.city}
                          required
                          pattern=".*\S.*"
                          maxLength={60}
                          autoComplete="off"
                          placeholder={t("e.g. Antalya")}
                          onBlur={hotelTyped}
                          onChange={(e) => setF({ ...f, city: e.target.value, flag: cityFlag[e.target.value.trim().toLowerCase()] ?? "" })}
                          className={input}
                        />
                      </Field>
                      <Field label={t("Flag")}>
                        <span className="relative block">
                          {f.flag && <img src={flags.find((x) => x.value === f.flag)?.src} alt="" className="absolute top-1/2 left-3 h-[13px] w-[18px] -translate-y-1/2 rounded-xs object-cover" />}
                          <select value={f.flag} onChange={(e) => set("flag")(e.target.value)} className={`${dropdown} rounded-lg! bg-[#f4f5f9]! shadow-none! ${f.flag ? "pl-[38px]!" : ""}`}>
                            {flags.map((x) => <option key={x.value} value={x.value}>{t(x.label)}</option>)}
                          </select>
                        </span>
                      </Field>
                      <div className="col-span-2">
                        {text("hotel", "Hotel name", t("e.g. Hotel Riviera"), { required: true, maxLength: 80, onBlur: hotelTyped })}
                        <Note busy={ratingsNote === "loading"}>
                          {ratingsNote === "loading" ? t("Getting the ratings from Google, Booking.com and TripAdvisor...")
                          : ratingsNote === "down" ? (reviews && !off.length && !usedUp ? t("Press Generate offer. TopMedia looks for the ratings and adds the ones it finds to your offer.") : unreachable)
                          : ratingsNote === "none" ? t("No ratings found. Check the hotel name, or type them yourself.")
                          : ratingsNote === "done" ? sources.map(([id, label]) => (f[`${id}_rating`] ? `${label} ${f[`${id}_rating`]}${id === "booking" ? "/10" : "★"} (${f[`${id}_reviews`] || "?"})` : `${label} —`)).join(" · ")
                          : ""}
                        </Note>
                        <div className="mt-3 flex flex-col gap-2">
                          {sources.map(([id, label]) => {
                            const on = !off.includes(id);
                            const edit = (name: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
                              typed.current.add(id);
                              set(name)(e.target.value);
                            };
                            return (
                              <div key={id} className="flex items-center gap-2">
                                <label className="flex w-[110px] shrink-0 cursor-pointer items-center gap-2 text-xs text-[#888]">
                                  <input type="checkbox" checked={on} onChange={() => setOff(on ? [...off, id] : off.filter((x) => x !== id))} className="size-5 accent-[#123abc]" />
                                  {label}
                                </label>
                                <input aria-label={`${label}: ${t("Rating")}`} placeholder={t("Rating")} disabled={!on} inputMode="decimal" maxLength={6} value={on ? f[`${id}_rating`] : ""} onChange={edit(`${id}_rating`)} className={input} />
                                <input aria-label={`${label}: ${t("Number of reviews")}`} placeholder={t("Reviews")} disabled={!on} inputMode="numeric" maxLength={12} value={on ? f[`${id}_reviews`] : ""} onChange={edit(`${id}_reviews`)} className={input} />
                              </div>
                            );
                          })}
                        </div>
                        <div className="mt-3 flex flex-col gap-[11px]">
                          <Toggle checked={reviews} onChange={setReviews} label={t("Show reviews")} />
                          {/* The footer prints Ventura Travel's own contacts, so it stays off here. */}
                          <Toggle checked={false} label={t("Show footer")} locked={locked} />
                        </div>
                      </div>
                      <Toggle checked={badge} onChange={setBadge} label={t("Show badge")} />
                      {badge && (
                        <Field label={t("Badge")}>
                          <select value={f.badge_color} onChange={(e) => set("badge_color")(e.target.value)} className={dropdown}>
                            {Object.entries(BADGES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                          </select>
                        </Field>
                      )}
                      <Pills label={t("Hotel name color")} name="hotel_color" value={f.hotel_color} onChange={set("hotel_color")} options={[["white", t("White")], ["black", t("Black")]]} />
                      <Pills
                        wide
                        label={t("Experience")}
                        name="experience"
                        value={experience}
                        onChange={(v) => { setExperience(v); writeDescription(v, language); }}
                        options={experiences.map(([value, emoji, label]) => [value, emoji, t(label)])}
                      />
                      <Pills wide label={t("Description language")} name="language" value={language} onChange={(v) => { setLanguage(v); writeDescription(experience, v); }} options={languages} />
                    </div>
                  </Section>

                  <Section title={t("Offer details")}>
                    <div className="grid grid-cols-2 gap-2.5">
                      {text("day_start", "Departure (day)", `${t("e.g.")} 10`, { type: "number", min: 1, max: 31 })}
                      {text("day_end", "Return (day)", `${t("e.g.")} 17`, { type: "number", min: 1, max: 31 })}
                      {text("month", "Month", `${t("e.g.")} ${t("January")}`, { maxLength: 12 })}
                      {text("price", "Price (€)", `${t("e.g.")} 499`, { inputMode: "decimal", maxLength: 12 })}
                      {text("name", "Client name", t("e.g. Arta Krasniqi"), { required: true })}
                      {text("people", "How many people", `${t("e.g.")} 2`, { type: "number", min: 1, max: 99 })}
                      {select("room_type", "Room type", rooms)}
                      {select("package_type", "Package type", packages)}
                    </div>
                  </Section>

                  <Section title={t("Description (max. 280 characters)")}>
                    <textarea
                      aria-label={t("Description (max. 280 characters)")}
                      rows={4}
                      maxLength={280}
                      value={f.description}
                      onChange={(e) => set("description")(e.target.value)}
                      placeholder={t("Write the offer's description here...")}
                      className={`${field} resize-y rounded-lg border-black/8 bg-white px-2.5 py-2 shadow-[inset_0_2px_4px_rgb(0_0_0/0.12)] placeholder:text-[#8a8aa0] focus:border-[#123abc]`}
                    />
                    <Note busy={descriptionNote === "loading"}>
                      {descriptionNote === "loading" ? t("Writing the description...")
                      : descriptionNote === "down" ? unreachable
                      : descriptionNote === "none" ? t("The description could not be written for this hotel. You can type it yourself.")
                      : descriptionNote === "hotel" ? t("Type the city and the hotel first.")
                      : descriptionNote === "done" ? t("The description is ready. You can edit it.")
                      : ""}
                    </Note>
                  </Section>

                  <Section title={t("Included services")}>
                    <div className="grid grid-cols-2 gap-1.5">
                      {services.map((s) => (
                        <label key={s} className="group relative flex cursor-pointer items-center gap-[7px] rounded-lg border border-[#e0d8bf] bg-[#f4f5f9] px-[9px] py-[7px] text-xs leading-[15px] font-medium text-[#6a6a82] select-none hover:border-[#123abc] hover:text-[#0d0d14] has-checked:text-[#0d0d14] has-focus-visible:ring-2 has-focus-visible:ring-[#123abc]/50">
                          <input type="checkbox" checked={picked.includes(s)} onChange={() => setPicked(picked.includes(s) ? picked.filter((x) => x !== s) : [...picked, s])} className="sr-only" />
                          <span className="flex size-[15px] shrink-0 items-center justify-center rounded border-[1.5px] border-black/14 text-transparent group-has-checked:border-[#123abc] group-has-checked:bg-[#123abc] group-has-checked:text-white">
                            <Check className="size-2.5" strokeWidth={4} />
                          </span>
                          {s}
                        </label>
                      ))}
                    </div>
                  </Section>

                  <Section title={`${t("Images")} (${slots.map(t).join(" · ")})`}>
                    <div className="grid grid-cols-4 gap-2">
                      {slots.map((slot, i) => (
                        <div
                          key={slot}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const staged = tray[Number(e.dataTransfer.getData("application/x-tray") || -1)];
                            if (staged) placePhoto(staged, i);
                            else setPhoto(i, e.dataTransfer.files[0]);
                          }}
                          className={`relative h-[72px] overflow-hidden rounded-[10px] border-[1.5px] bg-[#f4f5f9] transition-colors hover:border-[#123abc] hover:bg-[#123abc]/7 has-focus-visible:ring-2 has-focus-visible:ring-[#123abc]/50 ${photos[i] ? "border-[#123abc]" : "border-dashed border-black/14"}`}
                        >
                          <label className="flex size-full cursor-pointer flex-col items-center justify-center gap-1 px-0.5 text-center text-[10.5px] leading-[13px] font-semibold text-[#6a6a82]">
                            {/* Emptied after each pick, so choosing the same file again still counts. */}
                            <input type="file" accept="image/*" aria-label={t(slot)} onChange={(e) => { setPhoto(i, e.target.files?.[0]); e.target.value = ""; }} className="sr-only" />
                            {photos[i] ? <img src={photos[i].url} alt="" className="absolute inset-0 size-full object-cover" /> : <><ImageIcon className="size-4 shrink-0 opacity-50" strokeWidth={1.5} />{t(slot)}</>}
                          </label>
                          {photos[i] && (
                            <button type="button" aria-label={t("Remove photo")} onClick={() => setPhotos(photos.map((p, n) => (n === i ? null : p)))} className="absolute top-[5px] right-[5px] flex size-[18px] cursor-pointer items-center justify-center rounded-full bg-black/60 text-white">
                              <X className="size-2.5" strokeWidth={3} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 mb-1.5 flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#888]">{t("Chosen photos")} ({tray.length}/{MAX_TRAY})</p>
                      <button type="button" onClick={openPhotos} title="Booking.com" className="cursor-pointer rounded-[9px] bg-[#efefef] px-[13px] py-[7px] text-xs leading-3 font-semibold hover:bg-[#e2e2e6]">
                        {t("Choose photos")}
                      </button>
                    </div>
                    {tray.length ? (
                      <div className="flex flex-wrap gap-2">
                        {tray.map((p, i) => (
                          <div key={p.source} className="relative size-16">
                            <button
                              type="button"
                              draggable
                              onDragStart={(e) => e.dataTransfer.setData("application/x-tray", String(i))}
                              onClick={() => placePhoto(p)}
                              title={t("Click to place it, or drag it onto a place.")}
                              aria-label={`${t("Photo")} ${i + 1}. ${t("Click to place it, or drag it onto a place.")}`}
                              className="size-full cursor-grab overflow-hidden rounded-lg bg-[#f2f2f2]"
                            >
                              <img src={p.url} alt="" draggable={false} className="size-full object-cover" />
                            </button>
                            <button type="button" aria-label={t("Remove photo")} onClick={() => dropPhoto(p.source)} className="absolute top-0.5 right-0.5 flex size-4 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white">
                              <X className="size-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#888]">{t("No photo chosen yet.")}</p>
                    )}
                  </Section>
                </fieldset>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-black/8 bg-[#f4f5f9] px-4 py-4 sm:px-6">
                  {left || !fresh ? (
                    <>
                      <button type="submit" disabled={busy} className={`${button} h-[38px] px-[18px]`}>
                        <Zap className="size-3.5" strokeWidth={2.5} />
                        {t(fresh ? "Generate offer" : "Generate again")}
                      </button>
                      {!fresh && !seconds && <span className="text-xs text-[#6a6a82]">{t("Free: it doesn't count as a new offer.")}</span>}
                      {seconds && <span className="text-xs text-[#123abc]">✓ {t("Done!")} <b className="text-[#2ea043]">{seconds}s</b></span>}
                    </>
                  ) : (
                    <a href={upgrade} target="_blank" rel="noopener noreferrer" className={`${button} min-h-[38px] flex-1 px-[18px] py-2 text-center`}>
                      {t("Your 6 offers are used. Continue with us")}
                    </a>
                  )}
                  {error && <p role="alert" className="w-full text-xs font-semibold text-[#c22f2f]">{error}</p>}
                </div>
              </form>

              <div ref={resultRef} className="flex min-h-0 min-w-0 scroll-mt-4 flex-col gap-4 rounded-[14px] border border-black/8 bg-white p-4 xl:flex-row">
                <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-black/8">
                  <div aria-busy={busy} className="relative flex min-h-[460px] flex-1 items-center justify-center bg-[#f4f5f9] p-5 xl:min-h-0">
                    {result ? (
                      <button type="button" onClick={() => zoomRef.current?.showModal()} aria-label={t("Enlarge the offer")} className="flex cursor-zoom-in items-center xl:h-full">
                        <img src={result.url} alt={`${result.hotel}, ${result.city}`} width={1080} height={1920} className="h-auto max-h-[640px] w-auto max-w-full rounded-lg object-contain shadow-[0_8px_32px_rgb(0_0_0/0.12)] xl:max-h-full" />
                      </button>
                    ) : (
                      <div className="flex flex-col items-center gap-2.5 text-xs text-[#9a9ab0]">
                        <ImageIcon className="size-[26px] opacity-40" strokeWidth={1.5} />
                        <p>{t("The result appears here")}</p>
                      </div>
                    )}
                    <button type="button" disabled={!result} onClick={copyImage} className="absolute top-2.5 right-2.5 flex h-[26px] cursor-pointer items-center gap-1 rounded-md border border-black/8 bg-[#f4f5f9] px-2.5 text-[10px] font-bold tracking-[0.04em] text-[#9a9ab0] uppercase shadow-[0_2px_8px_rgb(0_0_0/0.12)] enabled:hover:border-[#123abc] enabled:hover:text-[#123abc] disabled:cursor-not-allowed">
                      {copied === "image" ? <Check className="size-[13px]" /> : <ImageIcon className="size-[13px]" />}
                      {copied === "image" ? t("Copied") : t("Copy")}
                    </button>
                    {busy && <Loader texts={loaderTexts.map(t)} />}
                  </div>
                  {results.length > 0 && (
                    <div className="flex shrink-0 gap-2.5 overflow-x-auto border-t border-black/8 px-4 py-2.5">
                      {results.map((r, i) => (
                        <div key={r.url} className="relative shrink-0">
                          <button type="button" disabled={busy} onClick={() => openOffer(i)} aria-label={`${t("Offer")} ${i + 1}: ${r.hotel}`} aria-pressed={i === current && !fresh} className={`block size-[52px] cursor-pointer overflow-hidden rounded-md border-2 ${i === current && !fresh ? "border-[#123abc]" : "border-transparent"}`}>
                            <img src={r.url} alt="" className="size-full object-cover" />
                          </button>
                          <button type="button" disabled={busy} onClick={() => removeOffer(i)} aria-label={`${t("Remove offer")} ${i + 1}`} className="absolute -top-1.5 -left-1.5 flex size-[18px] cursor-pointer items-center justify-center rounded-full border-[1.5px] border-white bg-black text-white">
                            <X className="size-2.5" strokeWidth={3} />
                          </button>
                        </div>
                      ))}
                      {left > 0 && (
                        <button type="button" disabled={busy} onClick={newOffer} title={t("Another offer for the same client")} aria-label={t("Another offer for the same client")} className="flex size-[52px] shrink-0 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-dashed border-[#123abc] bg-[#123abc]/7 text-xl font-bold text-[#123abc]">
                          +
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className={`flex shrink-0 flex-col gap-1.5 rounded-xl border border-black/8 px-[18px] py-5 xl:w-[clamp(200px,22%,248px)] xl:overflow-y-auto ${scrollbar}`}>
                  <details className="mb-2.5 rounded-lg border border-black/8 bg-[#f4f5f9]">
                    <summary className="cursor-pointer px-2.5 py-2 text-xs leading-[15px] font-bold">{t("Questions for the client")}</summary>
                    <ul className="flex flex-col gap-[5px] px-2 pb-2">
                      {questions.map((q) => (
                        <li key={q} className="flex items-center justify-between gap-1.5 rounded-[7px] border border-black/8 bg-white px-[7px] py-[5px] text-[10px]">
                          <span title={q} className="min-w-0 truncate">{q}</span>
                          <CopyButton done={copied === q} label={`${t("Copy")}: ${q}`} onClick={() => copyText(q, q)} />
                        </li>
                      ))}
                    </ul>
                  </details>
                  <SideLabel>{t("Message")}</SideLabel>
                  <p aria-label={t("Message")} className="min-h-28 flex-1 overflow-y-auto rounded-md border border-[#123abc] bg-white px-3.5 py-3 text-xs leading-[1.75] whitespace-pre-wrap text-[#6a6a82]">{message}</p>
                  <div className="mt-0.5 mb-2 flex gap-1.5">
                    {[false, true].map((v) => (
                      <button key={String(v)} type="button" aria-pressed={long === v} onClick={() => setLong(v)} className={`flex-1 cursor-pointer rounded-lg border px-1 py-2 text-[11px] leading-[14px] font-semibold whitespace-nowrap ${long === v ? "border-[#123abc] bg-[#123abc] text-white" : "border-black/8 bg-white text-[#6a6a82] hover:border-[#123abc] hover:text-[#123abc]"}`}>
                        {t(v ? "Detailed" : "Short")}
                      </button>
                    ))}
                    <CopyButton big disabled={!result} done={copied === "message"} label={t("Copy the message")} onClick={() => copyText(message, "message")} />
                  </div>
                  <SideLabel>{t("Download")}</SideLabel>
                  {result && (
                    <>
                      <button type="button" onClick={() => download(results)} className={`${button} px-[13px] py-2 text-xs leading-3`}>
                        ↓ {results.length > 1 ? `${t("Download offers")} (${results.length})` : t("Download offer")}
                      </button>
                      {/* Phones only: opens the share sheet, straight to WhatsApp. */}
                      <button type="button" onClick={share} className={`${button} bg-[#1a7f42]! px-[13px] py-3 text-xs leading-3 lg:hidden`}>
                        <Share2 className="size-3.5" />
                        {t("Send to your client")}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={poolRef} aria-label={t("Choose photos for the hotel")} className={`${inter.className} m-auto max-h-[85dvh] w-[92vw] max-w-[720px] rounded-xl bg-white p-5 text-[13px] text-[#0d0d14] backdrop:bg-black/55`}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[15px] font-semibold">
            {t("Choose photos for the hotel")} <span className="font-medium text-[#888]">({tray.length}/{MAX_TRAY})</span>
          </p>
          <button type="button" onClick={() => poolRef.current?.close()} className="cursor-pointer rounded-[9px] bg-[#efefef] px-[13px] py-2 text-xs leading-3 font-semibold hover:bg-[#e2e2e6]">{t("Close")}</button>
        </div>
        <Note busy={!pool || !!adding}>
          {!pool ? `${t("Getting the photos from Booking.com...")} ${hotel}`
          : poolDown ? unreachable
          : !pool.length ? t("No photos found for this hotel. Check the name, or upload your own.")
          : adding ? t("Adding the photo...")
          : t("Click a photo to choose or remove it.")}
        </Note>
        {!!pool?.length && (
          <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {pool.map((source, i) => {
              const on = tray.some((p) => p.source === source);
              const full = !on && tray.length >= MAX_TRAY;
              return (
                <button
                  key={source}
                  type="button"
                  disabled={full || !!adding}
                  aria-pressed={on}
                  aria-label={`${t("Photo")} ${i + 1}`}
                  onClick={() => pickPhoto(source)}
                  className={`relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 bg-[#f2f2f2] disabled:cursor-default ${on ? "border-[#2ea043]" : "border-transparent hover:border-[#123abc]"} ${full || adding === source ? "opacity-45" : ""}`}
                >
                  <img src={source} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                  {on && <span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-[#2ea043] text-white shadow"><Check className="size-3" strokeWidth={3} /></span>}
                </button>
              );
            })}
          </div>
        )}
      </dialog>

      {/* A click anywhere closes it; Escape works by itself. */}
      <dialog ref={zoomRef} onClick={() => zoomRef.current?.close()} aria-label={t("Enlarge the offer")} className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-black/85">
        {result && <img src={result.url} alt={`${result.hotel}, ${result.city}`} className="max-h-[94dvh] max-w-[94vw] rounded-lg" />}
        <button type="button" aria-label={t("Close")} className="fixed top-4 right-4 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white">
          <X className="size-5" />
        </button>
      </dialog>
    </main>
  );
}

// Sizes and colors come from the app's static/css/create.css and base.html. Text fields are 16px on phones, or iPhones zoom in on them.
const field = "block w-full min-w-0 border text-[#0d0d14] outline-none text-base sm:text-[13px]";
const input = `${field} h-9 rounded-[9px] border-[#e0d8bf] border-l-[3px] border-l-[#123abc] bg-[#f0f1f6] px-3 shadow-[inset_0_2px_4px_rgb(0_0_0/0.12),inset_0_-1px_0_rgb(255_255_255/0.7)] placeholder:text-[#8a8aa0] focus:border-[#123abc] focus:bg-white`;
const dropdown = `${input} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='12'%20height='12'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%239a9ab0'%20stroke-width='2'%3E%3Cpolyline%20points='6%209%2012%2015%2018%209'/%3E%3C/svg%3E")] bg-[right_11px_center] bg-no-repeat pr-8`;
const labelClass = "text-[10px] leading-3 font-bold tracking-[0.4px] text-[#123abc] uppercase";
const button = "flex cursor-pointer items-center justify-center gap-[7px] rounded-[9px] bg-[#123abc] font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60";
const scrollbar = "[&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-sm [&::-webkit-scrollbar-thumb]:bg-[#123abc]";

function NavItem({ label, icon: Icon, active, hint }: { label: string; icon: LucideIcon; active?: boolean; hint: string }) {
  return (
    <button
      type="button"
      disabled={!active}
      aria-current={active ? "page" : undefined}
      title={active ? undefined : hint}
      className={`flex items-center gap-[9px] rounded-[9px] px-2.5 py-[9px] text-left text-[11px] leading-[15px] ${active ? "cursor-pointer bg-white font-bold text-[#123abc]" : "cursor-not-allowed font-medium text-white/75"}`}
    >
      <Icon className="size-[15px]" />
      {label}
    </button>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-[22px] last:mb-0">
      <div className="mb-2.5 flex items-center gap-2 text-[10px] leading-3 font-bold tracking-[0.8px] text-[#123abc] uppercase after:h-px after:flex-1 after:bg-black/8">
        <span aria-hidden>»</span>
        {title}
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-col gap-[5px]">
      <span className={labelClass}>{label}</span>
      {children}
    </label>
  );
}

function Toggle({ checked, onChange, label, locked }: { checked: boolean; onChange?: (on: boolean) => void; label: string; locked?: string }) {
  return (
    <label title={locked} className={`flex w-fit items-end gap-[3px] ${labelClass} ${locked ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
      <input type="checkbox" checked={checked} disabled={!!locked} onChange={(e) => onChange?.(e.target.checked)} className="size-5 accent-[#123abc]" />
      {label}
    </label>
  );
}

// The app's pill switch. An option is [value, what it shows, its name when it only shows an emoji].
// Black or white, whichever has more contrast on the hex color `bg` (WCAG); `fallback` when `bg` isn't a color.
function textOn(bg: string, fallback: string) {
  const hex = bg.replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  // Black and white contrast the same at a luminance of about 0.179.
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#ffffff";
}

// The same color 35% toward white (on a dark color) or black (on a light one); "" when `bg` isn't a color.
function shade(bg: string) {
  const hex = bg.replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return "";
  const to = textOn(hex, "") === "#ffffff" ? 255 : 0;
  return "#" + [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(c + (to - c) * 0.35).toString(16).padStart(2, "0");
  }).join("");
}

// A color as a hex code: picked from the swatch or typed. Empty means the artwork's own color.
function ColorField({ label, value, onChange, fallback, reset, pick }: { label: string; value: string; onChange: (value: string) => void; fallback: string; reset: string; pick: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-[5px]">
      <span className={labelClass}>{label}</span>
      <div className="flex items-center gap-2">
        <input type="color" aria-label={`${label}: ${pick}`} value={/^#[0-9a-f]{6}$/i.test(value) ? value : fallback} onChange={(e) => onChange(e.target.value)} className="h-[34px] w-11 shrink-0 cursor-pointer rounded-md border border-black/14 bg-white p-0.5" />
        <input aria-label={label} placeholder={fallback} maxLength={7} spellCheck={false} value={value} onChange={(e) => onChange(e.target.value.trim())} className={`${input} min-w-0 font-mono uppercase`} />
      </div>
      {value && (
        <button type="button" onClick={() => onChange("")} className="mt-1 cursor-pointer text-[11px] font-semibold text-[#6a6a82] underline">
          {reset}
        </button>
      )}
    </div>
  );
}

function Pills({ label, name, value, onChange, options, wide }: { wide?: boolean; label: string; name: string; value: string; onChange: (value: string) => void; options: string[][] }) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex min-w-0 flex-col gap-[5px] ${wide ? "@max-[430px]:col-span-2" : ""}`}>
      <span className={labelClass}>{label}</span>
      <div className="flex w-fit rounded-full border border-black/14 bg-white p-[3px]">
        {options.map(([id, text, title]) => (
          <label key={id} title={title} className={`relative cursor-pointer rounded-full py-1.5 has-checked:bg-[#123abc] has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-[#123abc]/50 ${title ? "px-2.5 text-xs leading-3" : `px-[18px] ${labelClass}`}`}>
            <input type="radio" name={name} aria-label={title} checked={value === id} onChange={() => onChange(id)} className="sr-only" />
            {text}
          </label>
        ))}
      </div>
    </div>
  );
}

// A line that says what a lookup is doing.
function Note({ busy, children }: { busy: boolean; children: string }) {
  return (
    <p role="status" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#888] empty:hidden">
      {busy && <LoaderCircle className="size-3 shrink-0 animate-spin text-[#123abc]" />}
      {children || null}
    </p>
  );
}

function SideLabel({ children }: { children: ReactNode }) {
  return <p className="mt-3.5 flex items-center gap-2 text-[10px] leading-3 font-bold tracking-[0.8px] text-[#9a9ab0] uppercase after:h-px after:flex-1 after:bg-black/8">{children}</p>;
}

function CopyButton({ done, label, onClick, big, disabled }: { done: boolean; label: string; onClick: () => void; big?: boolean; disabled?: boolean }) {
  const Icon = done ? Check : Copy;
  return (
    <button type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick} className={`flex shrink-0 cursor-pointer items-center justify-center border border-black/8 text-[#9a9ab0] hover:border-[#123abc] hover:bg-[#123abc]/7 hover:text-[#123abc] disabled:cursor-not-allowed ${big ? "w-[34px] rounded-lg" : "size-[22px] rounded-md"}`}>
      <Icon className="size-3" />
    </button>
  );
}

// The app's plane circling a ring, with a line that changes while the offer is made.
function Loader({ texts }: { texts: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setI((n) => n + 1), 1400);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3.5 bg-white/80">
      <svg viewBox="0 0 84 84" className="size-[84px] text-[#123abc]" aria-hidden>
        <circle cx="42" cy="42" r="32" fill="none" stroke="#0000001a" strokeWidth="2.5" />
        <g className="origin-center animate-[spin_1.8s_linear_infinite]">
          <circle cx="42" cy="42" r="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="157 45" />
          <g transform="translate(48,10.57) rotate(101) translate(-12,-12) scale(0.9)">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2.5 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="currentColor" />
          </g>
        </g>
      </svg>
      <p className="text-[12.5px] font-bold text-[#123abc]">{texts[i % texts.length]}</p>
    </div>
  );
}
