// Every church-specific fact lives here so the whole site updates from one file.
// Values marked PLACEHOLDER could not be confirmed from the church's Facebook page
// and must be replaced with real details before the site goes live.

export const site = {
  name: "Christian Revival Centre",
  shortName: "CRC Newcastle",
  town: "Newcastle",
  tagline: "A place to encounter God, grow in faith and belong to a family.",
  facebookUrl: "https://www.facebook.com/p/Christian-Revival-Centre-Newcastle-61550922487173/",

  // PLACEHOLDER: real street address, phone and email.
  // The map searches by address, never by church name, so it only ever shows
  // CRC Newcastle, South Africa and not other churches with the same name.
  address: {
    street: "",
    town: "Newcastle",
    postalCode: "2940",
    province: "KwaZulu-Natal",
    country: "South Africa",
  },
  phone: "",
  email: "",

  // PLACEHOLDER: real pastors.
  leaders: [
    { name: "Senior Pastor", role: "Senior Pastor", bio: "Name and short introduction to be added." },
    { name: "Pastor's Wife", role: "Co-Pastor", bio: "Name and short introduction to be added." },
  ],

  // PLACEHOLDER: real service days and times.
  services: [
    { day: "Sunday", name: "Sunday Celebration Service", time: "09:00", note: "Worship, the Word and prayer for the whole family." },
    { day: "Wednesday", name: "Midweek Bible Study", time: "18:30", note: "Going deeper into Scripture together." },
    { day: "Friday", name: "Prayer & Revival Night", time: "18:30", note: "An evening set apart to seek God." },
  ],
} as const;

export const ministries = [
  { title: "Children's Church", text: "Fun, Bible-based teaching that helps children know Jesus for themselves.", icon: "child" },
  { title: "Youth", text: "A place for teenagers and young adults to grow in faith and friendship.", icon: "spark" },
  { title: "Women's Ministry", text: "Fellowship, prayer and encouragement for women in every season of life.", icon: "heart" },
  { title: "Men's Ministry", text: "Building men of God who lead their homes and communities well.", icon: "shield" },
  { title: "Prayer Ministry", text: "Standing together in prayer for the church, our town and the nations.", icon: "flame" },
  { title: "Outreach", text: "Taking the love of Jesus beyond our walls into Newcastle.", icon: "hands" },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Plan a Visit" },
  { href: "/ministries", label: "Ministries" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
] as const;

const { street, town, postalCode, province, country } = site.address;

export const addressLines = [street || "Street address to be confirmed", `${town}, ${postalCode}`, `${province}, ${country}`];

// Until the street is known the pin sits on Newcastle itself rather than on a name match.
export const mapQuery = [street, town, postalCode, province, country].filter(Boolean).join(", ");
