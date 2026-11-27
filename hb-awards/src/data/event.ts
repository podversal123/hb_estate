// ─────────────────────────────────────────────────────────────
//  HB Excellence Awards — Edition 1 · all site content lives here.
//  Fields marked TODO are waiting on the client's reply.
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  name: "HB Excellence Awards",
  edition: "Edition 1",
  organizer: "HB Estates",
  organizerTagline: "For Better Tomorrows",
  dateISO: "2026-11-28T18:00:00+05:30", // TODO: confirm start time
  dateLabel: "28 November 2026",
  dayLabel: "Saturday",
  timeLabel: "Time to be announced", // TODO: e.g. "6:00 PM onwards"
  city: "Delhi NCR",
  venue: "Venue to be announced", // TODO: venue name
  venueAddress: "", // TODO: full address
  mapUrl: "", // TODO: Google Maps link
  phone: "+91 73034 64351",
  phoneRaw: "917303464351",
  email: "hbassociates855@gmail.com",
  tagline: ["Building Connections", "Creating Opportunities"],
  motto: "Creating Legacy, Celebrating Success.",
  pillars: ["Events", "Awards", "Excellence"],
};

export const whatsappLink = (msg: string) =>
  `https://wa.me/${EVENT.phoneRaw}?text=${encodeURIComponent(msg)}`;

export const WELCOME = {
  title: "Welcome",
  subtitle: "to a World of Excellence",
  body: [
    "At HB Estates, we believe in recognizing brilliance, inspiring, and celebrating success.",
    "We are a leading event management company specializing in prestigious awards ceremonies and networking events in India and overseas.",
    "With the proud legacy of 15+ successful events, we have created extraordinary platforms that honor achievements, build strong connections and open doors to limitless opportunities.",
  ],
  // exactly as in the brochure
  stats: [
    { value: 15, suffix: "+", label: "Events Successfully Organized" },
    { value: 50, suffix: "+", label: "Award Categories" },
    { text: "India & International", label: "Events" },
    { text: "Thousands", label: "of Happy Attendees" },
  ] as const,
};

export const WHY_JOIN = [
  { title: "Prestigious International Awards", icon: "trophy" },
  { title: "Celebrity Guests Presenting the Awards", icon: "star" },
  { title: "Elite Business Networking Opportunities", icon: "handshake" },
  { title: "International Brand Recognition", icon: "globe" },
  { title: "Media & Digital Coverage", icon: "camera" },
  { title: "Luxury Hospitality Experience", icon: "glass" },
  { title: "Global Business Exposure", icon: "chart" },
  { title: "Premium Stage Production & Entertainment", icon: "stage" },
] as const;

export const CATEGORIES = [
  "Start-up of the Year",
  "Company of the Year",
  "Entrepreneur of the Year",
  "Best CEO of the Year",
  "Young Business Leader of the Year",
  "Best Brand of the Year",
  "Excellence in Leadership",
  "Excellence in Real Estate",
  "Excellence in Healthcare",
  "Excellence in Education",
  "Excellence in Technology",
  "Excellence in Hospitality",
  "Excellence in Manufacturing",
  "Excellence in Innovation",
  "Excellence in Sustainability",
  "Excellence in Customer Service",
  "Excellence in Finance",
  "Excellence in Marketing",
  "Excellence in Automotive",
];

export type Person = {
  name: string;
  role: string;
  img: string;
  note?: string;
  details?: string[];
  credits?: string[];
};

export const CELEBRITIES: Person[] = [
  {
    name: "Simple Kaul",
    role: "Bollywood Actress",
    img: "/img/simple-kaul.webp",
    credits: ["/img/sk-credit-1.webp", "/img/sk-credit-2.webp", "/img/shararat.webp"],
  },
  { name: "Hunar Hali", role: "Celebrity Guest", img: "/img/hunar-hali.webp",
    credits: ["/img/hh-credit-1.webp", "/img/hh-credit-2.webp", "/img/hh-credit-3.webp"] },
  { name: "Simran Arora", role: "Artist from NSD", img: "/img/simran-arora.webp",
    details: ["Actor | Classical Dancer | Gym Athlete", "Have done albums, movies, webseries", "Recent work coming from Jio Cinema"] },
  { name: "Archana Singh", role: "Model and Actress", img: "/img/archana-singh.webp" },
  { name: "Vipin Sharma", role: "Model and Actor", img: "/img/vipin-sharma.webp" },
  { name: "Mr Khan", role: "Jr Shashi Kapoor · Model and Actor", img: "/img/mr-khan.webp" },
  { name: "Mr Vikky Chadda", role: "Jr Kadar Khan", img: "/img/vikky-chadda.webp" },
];

export const GUESTS_OF_HONOUR: Person[] = [
  { name: "Tanya Kansal", role: "Guest of Honour", img: "/img/tanya-kansal.webp" },
  { name: "Ankit Goel", role: "Guest of Honour", img: "/img/ankit-goel.webp", note: "Since 1994" },
  { name: "Neetu Goel", role: "Guest of Honour", img: "/img/neetu-goel.webp" },
  { name: "Swati Goel", role: "Guest of Honour", img: "/img/swati-goel.webp" },
  { name: "Anurag Goel", role: "Guest of Honour", img: "/img/anurag-goel.webp" },
  { name: "Manju Prajapati", role: "Guest of Honour", img: "/img/manju-prajapati.webp" },
  { name: "Vipin Varshney", role: "Guest of Honour", img: "/img/vipin-varshney.webp" },
];

export const HONOREES = [
  { name: "Anjali Agrawal", award: "Best Counsellor of the Year in Noida", img: "/img/anjali-agrawal-t.webp", logo: "/img/logo-alphabrains-v2.webp", org: "Alphabrains" },
  { name: "Sumit Prajapati", award: "Best Aspiring Model of the Year", img: "/img/sumit-prajapati-t.webp" },
];

export const SHOW_DIRECTOR = {
  name: "Champa Bisht",
  role: "Show Director",
  img: "/img/champa-bisht.webp",
  motto: "Vision. Creativity. Perfection.",
  quote: "Behind every great show is a great vision",
  points: [
    { title: "Creative Vision", text: "Turning Ideas Into Unforgettable Experiences" },
    { title: "Stage & Show Expert", text: "Crafting Shows That Inspire & Engage" },
    { title: "Team Leadership", text: "Motivating Teams, Delivering Excellence" },
    { title: "Unforgettable Experiences", text: "Every Show, A Lasting Impact" },
  ],
};

export const REAL_HOMEZ = {
  name: "Real Homez",
  company: "Real Homez BuildCon",
  tagline: "We Deliver Your Dreams",
  headline: ["Where Smart", "Investments", "meet premium living"],
  people: [
    { name: "Ram Yadav", role: "Real Homez BuildCon", img: "/img/ram-yadav.webp" },
    { name: "Amit Rawal", role: "Real Homez BuildCon", img: "/img/amit-rawal.webp" },
  ],
  projects: [
    { name: "Satya Villa", place: "Noida West", img: "/img/realhomez-satya-villa.webp", pos: "50% 78%", points: [] as string[] },
    { name: "Villas", place: "Key Features", img: "/img/realhomez-villas.webp", pos: "50% 64%",
      points: ["Secure Gated Complex — Peaceful Living, Enhanced Privacy", "Private Parking — Dedicated Parking Space for Every Villa", "Luxurious Finishes — Premium Quality Interiors & Exteriors", "Well Planned & Green Spaces", "24×7 Security — Round-the-Clock Safety"] },
    { name: "NS Green Avenue", place: "NS Greens", img: "/img/realhomez-ns-green.webp", pos: "50% 74%", points: [] as string[] },
  ],
};

export const FEATURED_SPONSORS = [
  {
    key: "royal-tadka",
    name: "The Royal Tadka",
    by: "by Chef Babbar",
    tagline: "Har Dish Mein Royal Swad, Har Bite Yaadgaar",
    sub: "Taste of Royal Tradition",
    img: "/img/royal-tadka-poster.webp",
    accent: "#1f5a32",
    points: ["Tandoor · Gravy · Chinese · Royal Rolls", "100% Pure Desi Ghee", "Freshly cooked · Premium ingredients · Made with passion", "Veg & Non-Veg · On Swiggy & Zomato"],
    contact: { address: "LG-12, Tanushree Arcade, Aditya World City Road, Opp. Park Town, Wave City, Ghaziabad – 201002", phone: "9311156997" },
  },
  {
    key: "garh-ganga",
    name: "Garh Ganga Farm",
    by: "Apni Zameen, Safe Investment",
    tagline: "Affordable Farm Ownership · अपना फार्म, अपनी पहचान",
    sub: "गढ़मुक्तेश्वर, माँ गंगा के पवित्र तट के पास, दिल्ली-NCR",
    img: "/img/garh-ganga.webp",
    accent: "#2f6b2a",
    price: { label: "Just", value: "₹35 Lacs", unit: "for a 1 Bigha furnished farm" },
    points: ["100 Safeda + 40 Mahogany + 4 fruit trees (Mango, Guava, Lemon, Amla, Ber)", "Farm hut with washroom · Kitchen garden", "10 Bigha world-class club area", "Clubhouse, pool, gazebo, gym, jogging track, kids play area", "Secure gated community · 24×7 security"],
  },
  {
    key: "dholera",
    name: "Mangalam Avenue",
    by: "by GAM Infra",
    tagline: "Plots in Dholera, Ahmedabad, Gujarat",
    sub: "A prime address for a better tomorrow",
    img: "/img/dholera.webp",
    logo: "/img/logo-gam-infra-v2.webp",
    accent: "#7a1f3d",
    price: { label: "Premium plots from", value: "₹5.25 Lakhs*", unit: "95 sq. yd plots" },
    points: ["India's first & largest greenfield smart city", "NA/NOC available · Clear title lands · Early-stage entry", "Near international airport · Expressway & proposed metro", "Industry leaders nearby: Adani, Tata, Reliance, L&T, Vedanta, JSW"],
  },
];

export const BRAND_SPONSORS = [
  { name: "Medievalcrafts", person: "Mohd Nadeem", img: "/img/mohd-nadeem.webp", logo: "/img/logo-medievalcrafts.webp",
    gallery: ["/img/mc-1.webp", "/img/mc-2.webp", "/img/mc-3.webp"], text: "" },
  { name: "Podversal Studio", person: "Nithish Sahay", img: "/img/nithish-sahay.webp", logo: "/img/podversal-v2.webp", darkLogo: true,
    text: "" },
  { name: "Glam Vogue", person: "Priya Gupta", img: "/img/priya-gupta.webp", logo: "/img/logo-glam-vogue-v2.webp", darkLogo: true,
    text: "Makeup Artist in Noida · Bridal | Party | Makeup | Hair | Beauty Styling", quote: "Beauty Beyond Trends. Enhancing Confidence. Celebrating You." },
];

export const LOGO_WALL = [
  { name: "Real Homez", src: "" },
  { name: "The Royal Tadka", src: "/img/logo-royal-tadka-v2.webp" },
  { name: "Deepak · Since 1971", src: "/img/logo-deepak-v2.webp" },
  { name: "Veeere", src: "/img/logo-veeere.webp" },
  { name: "GAM Infra", src: "/img/logo-gam-infra-v2.webp" },
  { name: "Glam Vogue", src: "/img/logo-glam-vogue-v2.webp" },
  { name: "Alphabrains", src: "/img/logo-alphabrains-v2.webp" },
  { name: "TargetSky", src: "/img/logo-targetsky.webp" },
  { name: "GW World Tour", src: "/img/logo-gw-world-tour-v2.webp" },
  { name: "Nanoheat", src: "/img/logo-nanoheat.webp" },
  { name: "Medievalcrafts", src: "/img/logo-medievalcrafts.webp" },
  { name: "Podversal Studio", src: "/img/podversal-v2.webp", dark: true },
  { name: "Bitweavers", src: "/img/bitweavers-v2.webp", dark: true },
];

export const BITWEAVERS = {
  name: "Bitweavers Solutions",
  tagline: "Weaving Excellency Bit by Bit",
  pillars: ["Strategy", "Creativity", "Performance"],
  about:
    "Bitweavers Solutions is a full-service digital solutions company helping businesses build a strong, credible, and results-driven digital presence. With a blend of strategy, technology, creativity, and performance marketing, we help brands connect with the right audience, generate opportunities, and achieve sustainable digital growth.",
  impact: [
    { value: "50+", label: "Projects Delivered" },
    { value: "15+", label: "Industries Served" },
    { value: "5M+", label: "Impressions Generated" },
    { value: "300%+", label: "Average Growth" },
  ],
  services: ["Website Development", "App Development", "E-Commerce Solutions", "Social Media Marketing", "Performance Marketing", "Search Engine Optimization", "Video Production", "Branding & Creative Design", "UI/UX Design", "Website Maintenance & Support"],
  phones: ["+91 77018 52117", "+91 98184 84002"],
  email: "operations@bitweaversss.com",
  site: "bitweaversss.com",
  logo: "/img/bitweavers-v2.webp",
};

export const ABOUT_HB = {
  title: "About HB Estates",
  sub: "The Organizer",
  body:
    "HB Estates is an event coordinating body working tirelessly towards organizing myriad events of national and international repute. Started back in the year 2011, HB Estates has successfully organized several events till date and has gained immense prominence of being a progressive event management company of India. This time, it is spreading its wings overseas and is inviting people from across the world who are interested in any domain of real estate or property dealing. With this, it aims to bring like-minded people under one roof and expedite property dealing and trade — channelizing prospective investments lying idle, while the buyer meets the seller, just like in a barter trade.",
  motto: ["Connect", "Collaborate", "Create Opportunities"],
};
