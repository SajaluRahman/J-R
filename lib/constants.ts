export interface WeddingEvent {
  id: "wedding";
  title: string;
  dayNumber: string;
  weekday: string;
  monthYear: string;
  time: string;
  fullDateLabel: string;
  description: string;
  startLocal: string; // YYYYMMDDTHHMMSS in Asia/Kolkata
  endLocal: string;   // YYYYMMDDTHHMMSS in Asia/Kolkata
  location: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "portrait" | "landscape" | "square";
}

export const SITE_CONFIG = {
  title: "Jasalu & Rinsa — Save the Date | 27 Dec 2026",
  description:
    "You are joyfully invited to celebrate the Wedding (Sun, 27 Dec 2026, 6:00 PM) of Jasalu Rahman & Rinsa Illiyas at Alma Convention Center, Sulthan Bathery, Wayanad.",
  themeColor: "#8D8F7E",
  url: "https://jasalu-rinsa.vercel.app",
  monogram: "J & R",
  footerLine: "Jasalu & Rinsa · 2026",
} as const;

export const BISMILLAH = "بسم الله الرحمن الرحيم";

export const HERO_CONTENT = {
  label: "Save the Date",
  groomShort: "Jasalu",
  brideShort: "Rinsa",
  datesLine: "27 December 2026",
  locationShort: "Wayanad, Kerala",
} as const;

export const INVITATION_CONTENT = {
  lead: "WE JOYFULLY INVITE YOU TO CELEBRATE THE WEDDING OF OUR BELOVED",
  note: "With gratitude to Almighty Allah and the blessings of our elders, our families unite in prayer, joy, and togetherness.",
  childWeddingImage: "/images/couple-child-wedding.jpg",
  childWeddingAlt: "Young Jasalu and Rinsa in wedding attire",
  groomArabic: "جسالو",
  brideArabic: "رنسا",
  duaArabic: "بَارَكَ اللَّهُ لَكُمَا، وَبَارَكَ عَلَيْكُمَا، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  duaEnglish:
    "May Allah bless their union with endless love, happiness and barakah.",
} as const;

export const COUPLE_CONTENT = {
  groom: {
    role: "The Groom",
    name: "JASALU RAHMAN",
    parents: "S/O JAMAL (S/O LATE BAJI HAJI) & ZAIFUNNISA",
  },
  bride: {
    role: "The Bride",
    name: "RINSA ILLIYAS",
    parents: "D/O ILLIYAS (S/O LATE ABOOTY HAJI) & SABIRA",
  },
} as const;

export const EVENTS_CONTENT: WeddingEvent[] = [
  {
    id: "wedding",
    title: "WEDDING",
    dayNumber: "27",
    weekday: "Sunday",
    monthYear: "December 2026",
    time: "6:00 PM",
    fullDateLabel: "Sunday, 27 December 2026, 6:00 PM",
    description:
      "An evening of warm hospitality, traditional Kerala feast, and joyous celebration as we begin our new chapter together.",
    startLocal: "20261227T180000",
    endLocal: "20261227T213000",
    location:
      "Alma Convention Center, Ooty Road, Nambikolly, Sulthan Bathery, Wayanad, Kerala",
  },
];

// Target: 27 Dec 2026, 6:00 PM IST (+05:30)
export const COUNTDOWN_TARGET_ISO = "2026-12-27T18:00:00+05:30";
export const COUNTDOWN_DONE_MESSAGE = "Alhamdulillah, the day is here";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "moment-1",
    src: "/images/child-5.jpg",
    alt: "Jasalu and Rinsa childhood portrait",
    caption: "Written from the start",
    aspect: "portrait",
  },
  {
    id: "moment-2",
    src: "/images/child-2.jpg",
    alt: "Childhood embrace memory",
    caption: "Side by side",
    aspect: "square",
  },
  {
    id: "moment-3",
    src: "/images/groom-forest.jpg",
    alt: "Jasalu Rahman in Wayanad forest",
    caption: "Wayanad, December 2026",
    aspect: "portrait",
  },
  {
    id: "moment-4",
    src: "/images/child-6.jpg",
    alt: "Childhood laughter together",
    caption: "Purest joy",
    aspect: "portrait",
  },
  {
    id: "moment-5",
    src: "/images/child-4.jpg",
    alt: "Sweet childhood moment",
    caption: "Innocent affection",
    aspect: "square",
  },
  {
    id: "moment-6",
    src: "/images/child-9.jpg",
    alt: "Childhood glance together",
    caption: "A quiet glance",
    aspect: "portrait",
  },
  {
    id: "moment-7",
    src: "/images/child-8.jpg",
    alt: "Childhood hug together",
    caption: "Always & forever",
    aspect: "portrait",
  },
];

export const VENUE_CONTENT = {
  heading: "VENUE",
  name: "Alma Convention Center",
  addressLine1: "Ooty Road, Nambikolly",
  addressLine2: "Sulthan Bathery, Wayanad, Kerala",
  fullAddress:
    "Alma Convention Center, Ooty Road, Nambikolly, Sulthan Bathery, Wayanad, Kerala",
  image: "/images/venue.jpg",
  imageAlt: "Alma Convention Center in Sulthan Bathery, Wayanad",
  howToReachTitle: "How to Reach",
  howToReachNote:
    "Located along Ooty Road in Nambikolly, just a few minutes from Sulthan Bathery town center. Easily accessible from Kozhikode (Calicut) and Mysore highways.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Alma+Convention+Center+Ooty+Road+Nambikolly+Sulthan+Bathery+Wayanad+Kerala",
  embedMapUrl:
    "https://maps.google.com/maps?q=Alma+Convention+Center,+Sulthan+Bathery,+Wayanad,+Kerala&t=&z=14&ie=UTF8&iwloc=&output=embed",
} as const;

export const CLOSING_CONTENT = {
  blessingLine: "Your presence and prayers will make our day complete.",
  regardsLabel: "With Regards",
  familyNames: [
    "Fajalu Rahman",
    "Ozil Miran",
    "Farsana Yasmin",
    "Sajalu Rahman",
    "Aysha Rinsha",
  ],
  whatsappMessage:
    "Assalamu Alaikum! We joyfully invite you to celebrate the Wedding of Jasalu Rahman & Rinsa Illiyas on 27 December 2026 at Alma Convention Center, Sulthan Bathery, Wayanad.",
} as const;

export const AUDIO_SRC = "/audio/music.m4a";
