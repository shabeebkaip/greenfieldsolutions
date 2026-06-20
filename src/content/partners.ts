export interface BrandLogo {
  src: string;
  alt: string;
}

export const PARTNER_CATEGORIES = [
  "Power & UPS Systems",
  "Cooling Solutions",
  "Network Infrastructure",
  "Security Systems",
];

export const BRAND_LOGOS_ROW1: BrandLogo[] = [
  { src: "/trusted-brands/commscope.png", alt: "CommScope" },
  { src: "/trusted-brands/panduit.webp",  alt: "Panduit" },
  { src: "/trusted-brands/3m.jpg",        alt: "3M" },
  { src: "/trusted-brands/leviton.jpg",   alt: "Leviton" },
  { src: "/trusted-brands/datwyler.jpg",  alt: "Datwyler" },
  { src: "/trusted-brands/bosch.png",     alt: "Bosch" },
  { src: "/trusted-brands/axis.jpg",      alt: "Axis" },
  { src: "/trusted-brands/nitgen.png",    alt: "Nitgen" },
  { src: "/trusted-brands/rm.png",        alt: "R&M" },
  { src: "/trusted-brands/corning.webp",  alt: "Corning" },
  { src: "/trusted-brands/legrand.jpg",   alt: "Legrand" },
];

export const BRAND_LOGOS_ROW2: BrandLogo[] = [
  { src: "/trusted-brands/apc.png",       alt: "APC" },
  { src: "/trusted-brands/huawei.svg",    alt: "Huawei" },
  { src: "/trusted-brands/vertiv.svg",    alt: "Vertiv" },
  { src: "/trusted-brands/samsung.avif",  alt: "Samsung" },
  { src: "/trusted-brands/milestone.webp",alt: "Milestone" },
  { src: "/trusted-brands/genetec.png",   alt: "Genetec" },
  { src: "/trusted-brands/aiphone.png",   alt: "Aiphone" },
  { src: "/trusted-brands/cat.webp",      alt: "CAT" },
  { src: "/trusted-brands/edpac.png",     alt: "EDPAC" },
  { src: "/trusted-brands/yuasa.png",     alt: "Yuasa" },
  { src: "/trusted-brands/airedale.png",  alt: "Airedale" },
];

export interface EcosystemCard {
  number: string;
  name: string;
  description: string;
  partners: string[];
}

export const PARTNERS_HEADER = {
  eyebrow: "Technology Partners",
  heading: "Trusted brands we deploy.",
  subheading:
    "We work with industry-leading brands to deliver reliable, high-performance solutions — certified partners selected for quality and long-term serviceability.",
};

export const ECOSYSTEM_CARDS: EcosystemCard[] = [
  {
    number: "01",
    name: "Data Center Infrastructure",
    description: "Power, cooling, compute, and storage for mission-critical facilities.",
    partners: [
      "Vertiv",
      "APC",
      "Schneider Electric",
      "Dell EMC",
      "HPE",
      "NetApp",
      "EDPAC",
      "Airedale",
    ],
  },
  {
    number: "02",
    name: "Enterprise Networking",
    description: "Active networking, wireless, and structured cabling infrastructure.",
    partners: [
      "Cisco",
      "Aruba",
      "Huawei",
      "CommScope",
      "Panduit",
      "Corning",
      "R&M",
      "Datwyler",
    ],
  },
  {
    number: "03",
    name: "Security Systems",
    description: "IP surveillance, access control, and integrated video management.",
    partners: [
      "Bosch",
      "Axis",
      "Samsung",
      "Milestone",
      "Genetec",
      "Nitgen",
      "Aiphone",
      "HID Global",
    ],
  },
  {
    number: "04",
    name: "Smart Buildings",
    description: "Building automation, HVAC control, and energy management systems.",
    partners: [
      "Johnson Controls",
      "Honeywell",
      "Siemens",
      "Schneider Electric",
      "ABB",
      "Trane",
    ],
  },
];
