// ─── Easy-edit: change names, parents, dates, venue here ───────────────────

export const COUPLE = {
  bride: {
    name: "Shreyas Giridhar",
    parents: "Son of Smt. Rashmi & Sri. Giridhar",
  },
  groom: {
    name: "SriLakshmi",
    parents: "Daughter of Smt. Vindhya & Sri. R. Satish",
  },
};

export const WEDDING = {
  /** Displayed in the hero section */
  dateLabel: "5th & 6th December 2026",
  /** Shown instead when the guest is only invited to wedding-day events */
  weddingDayLabel: "25th February 2027",
  venue: "Neela Convention Hall, Hoskur, Bengaluru",
  /** ISO 8601 with IST (+05:30) — drives the countdown timer */
  muhurthamISO: "2026-12-06T00:00:00+05:30",
  countdownLabel: "25th February 2027",
};

export const HERO = {
  eyebrow: "ವಿವಾಹ ಆಮಂತ್ರಣ · Wedding Invitation",
  tagline: "With the blessings of our families",
  sub: "request the honour of your presence",
};

export const FOOTER = {
  blessing: "We can't wait to celebrate with you",
};

export interface Venue {
  icon: string;
  name: string;
  mapsUrl: string;
  parking?: string;
  transit?: string;
  /** Optional clarifying note shown under the venue details */
  note?: string;
  /** Event ids held at this venue — venue only shows if one of these is in the guest's event list */
  eventIds: string[];
}

export const LOCATIONS: Venue[] = [
  {
    icon: "🌻",
    name: "Farmhouse Collective",
    mapsUrl: "https://maps.app.goo.gl/f2Mi1Z8zpZ9WBXFC7?g_st=ic",
    parking: "Car parking available",
    note: "This location is only for the Haldi event",
    eventIds: ["haldi"],
  },
  {
    icon: "🪔",
    name: "313, SMR Vinay Harmony, Banaswadi Main Road",
    mapsUrl: "https://maps.app.goo.gl/3ARZkFiycdASBKD6A",
    note: "This location is only for Devarasamaradhane and Mehendi",
    eventIds: ["devarasamaradhane", "mehendi"],
  },
  {
    icon: "🕉️",
    name: "Sindhoor Convention Hall, JP Nagar",
    mapsUrl: "https://maps.app.goo.gl/qe7bHGDuDVBc78yL8?g_st=ic",
    parking: "Valet parking available",
    transit:
      "6 minute walk from Jaya Prakash Nagar metro station (J.P. Nagar metro)",
    eventIds: ["varapooje", "sangeeth", "muhurtham", "reception"],
  },
];
