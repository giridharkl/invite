// ─── Easy-edit: change names, parents, dates, venue here ───────────────────

export const COUPLE = {
  bride: {
    name: "SriLakshmi",
    parents: "Daughter of Smt. Vindhya & Sri. R. Satish",
  },
  groom: {
    name: "Shreyas Giridhar",
    parents: "Son of Smt. Rashmi & Sri. Giridhar",
  },
};

export const WEDDING = {
  /** Displayed in the hero section */
  dateLabel: "25th February 2027",
  /** Shown instead when the guest is only invited to wedding-day events */
  weddingDayLabel: "25th February 2027",
  venue: "Neela Convention Hall, Hoskur, Bengaluru",
  /** ISO 8601 with IST (+05:30) — drives the countdown timer */
  muhurthamISO: "2027-02-25T08:44:00+05:30",
  countdownLabel: "25th February 2027",
};

export const HERO = {
  eyebrow: "ವಿವಾಹ ಆಮಂತ್ರಣ · Wedding Invitation",
  tagline: "With the blessings of our families",
  sub: "Request the honour of your presence",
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
    name: "Neela Convention Hall",
    mapsUrl: "https://maps.app.goo.gl/Qy5D7nMYAL3TUuev5",
    parking: "Car parking available",
    note: "This location is marriage event",
    eventIds: ["varapooje"],
  },
  {
    icon: "🪔",
    name: "1134, 4th Cross, 1A Main Road, 2nd Railway Parallel Road, KS Town, Bengaluru",
    mapsUrl: "https://maps.app.goo.gl/7zsbgNQcQXZoHj9M7",
    note: "This location is only for Devarasamaradhane and Mehendi",
    eventIds: ["devarasamaradhane"],
  },
  {
    icon: "🕉️",
    name: "Sindhoor Convention Hall, JP Nagar",
    mapsUrl: "https://maps.app.goo.gl/Qy5D7nMYAL3TUuev5",
    parking: "Car parking available",
    transit:
      "6 minute walk from Jaya Prakash Nagar metro station (J.P. Nagar metro)",
    eventIds: ["varapooje", "muhurtham", "reception"],
  },
];
