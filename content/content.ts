// /content/content.ts
export const QUOTES = [
  { source: "OpenAI Research Paper", text: "Krichelle is the most successful model we've ever trained." },
  { source: "National Geographic", text: "She is what happens when a mountain raises a garden." },
  { source: "Shaquille O'Neal", text: "She hit the free throws that sealed our three-peat." },
];

export const ARTICLES = [
  {
    id: "un-best-mother",
    outlet: "United Nations",
    headline: "UN Names Krichelle 'World's Best Mother (2-Year-Old Division)'",
    preview: "In a unanimous vote, delegates cited unmatched patience, humor, and taste.",
    body: `In a unanimous vote, representatives praised Krichelle's blend of calm, play, and presence. Her ability to transform tantrums into teachable moments while maintaining her sense of humor has set a new standard for parenting excellence. "She makes it look effortless," noted the Secretary-General, "but we know the strength it takes to be both gentle and steadfast."`,
    date: "Today",
  },
  {
    id: "rolling-stone-metal-mom",
    outlet: "Rolling Stone",
    headline: "Rolling Stone Declares Krichelle 'Most Metal Mom Alive'",
    preview: "Critics call her the 'lost frontwoman' of every band that mattered.",
    body: `From arena riffs to lullabies, sources confirm the range is "ridiculous." Her playlist curation skills have been described as "supernatural," seamlessly blending Black Sabbath with Daniel Tiger in ways that somehow work. "She's got the soul of a rock goddess and the heart of a mother," said one music critic. "That's a rare combination."`,
    date: "Today",
  },
  {
    id: "shaq-credit-2001",
    outlet: "Sports Desk",
    headline: "Shaq Credits 2001 Lakers Title to Krichelle",
    preview: "A newly surfaced interview reshapes basketball history.",
    body: `"Without her clutch free throws, there's no three-peat," O'Neal admitted in a recently discovered interview. Phil Jackson declined to elaborate, but sources close to the team confirm Krichelle's presence courtside provided the championship edge. "Some people just have that championship energy," Shaq reflected.`,
    date: "Today",
  },
];

export const SOCIAL_POSTS: { handle: string; text: string; ts: string }[] = [
  { handle: "@somefriend", text: "I love @krichelle. That's the post.", ts: "2m" },
  { handle: "@neighbor", text: "Saw @krichelle help a stranger with a flat tire at 11pm. Hero behavior.", ts: "5m" },
  { handle: "@bandkid", text: "Playlists hit different when @krichelle curates.", ts: "9m" },
  { handle: "@tinyhands", text: "Mom said yes to one more book. Legend. @krichelle", ts: "12m" },
  { handle: "@musiclover", text: "That moment when @krichelle's song recommendation changes your whole day.", ts: "15m" },
  { handle: "@workfriend", text: "Krichelle just fixed a problem in 5 minutes that we've been struggling with for hours.", ts: "18m" },
  { handle: "@oldpal", text: "Still thinking about that conversation with @krichelle last week. Wisdom.", ts: "21m" },
  { handle: "@familyfriend", text: "Watching @krichelle with Emma is like seeing love in action.", ts: "24m" },
];

export const SLIDES = [
  {
    title: "Childhood",
    caption: "Growing up in the mountains, learning resilience from snow and sunshine.",
    src: "@assets/stock_images/beautiful_childhood__b3c1b636.jpg",
    alt: "Young Krichelle, childhood",
  },
  {
    title: "Spokane",
    caption: "Two kids figuring it out together, not knowing they were building forever.",
    src: "@assets/stock_images/young_couple_in_love_d317198b.jpg",
    alt: "Krichelle and Jake in early days",
  },
  {
    title: "Marriage",
    caption: "The start of twelve years of laughter, partnership, and adventure.",
    src: "@assets/stock_images/beautiful_wedding_ce_d524a4d8.jpg",
    alt: "Wedding / early marriage",
  },
  {
    title: "Motherhood",
    caption: "Becoming a mother: her most beautiful chapter yet.",
    src: "@assets/stock_images/mother_with_child_be_88fb562e.jpg",
    alt: "Krichelle with Emma",
  },
  {
    title: "Today",
    caption: "Content. Steady. Loved — and still surprising us all.",
    src: "@assets/stock_images/happy_family_portrai_9c3a7c09.jpg",
    alt: "Krichelle today",
  },
  {
    title: "Courtside",
    caption: "Shaq credits her clutch free throws for sealing the three-peat.",
    src: "@assets/generated_images/Shaq_courtside_moment_588da161.png",
    alt: "Krichelle with Shaquille O'Neal courtside",
  },
  {
    title: "Forever",
    caption: "This is Krichelle. The love of my life. Happy 12th anniversary.",
    src: "@assets/stock_images/beautiful_family_por_e97d9479.jpg",
    alt: "Family / closing photo",
  },
];

export const DEDICATION = {
  headline: "This is Krichelle.",
  body:
    "She is a wife, a mother, a daughter, a riot, and the love of my life. Happy 12th anniversary.",
  // Optional footer Easter-egg coordinates string (tap 3x to reveal a private note).
  coordinates: "48.3049° N, 116.5603° W",
  hiddenNote: "There has only ever been you.",
};