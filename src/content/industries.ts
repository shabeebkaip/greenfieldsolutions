export interface Industry {
  number: string;
  name: string;
  description: string;
  applications: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    number: "01",
    name: "Government",
    description:
      "Ministerial headquarters, operations centers, and secure public-sector infrastructure.",
    applications: ["Ministerial HQs", "Operations Centers", "Public Infrastructure"],
  },
  {
    number: "02",
    name: "Healthcare",
    description:
      "Hospitals, specialist clinics, and mission-critical healthcare environments.",
    applications: ["Tertiary Hospitals", "Specialist Clinics", "Medical Research"],
  },
  {
    number: "03",
    name: "Education",
    description:
      "Universities, campuses, and digital learning facilities.",
    applications: ["Universities", "Research Campuses", "Digital Learning"],
  },
  {
    number: "04",
    name: "Hospitality",
    description:
      "Premium hotels, resorts, and guest-facing service infrastructure.",
    applications: ["Luxury Hotels", "Resort Developments", "Conference Venues"],
  },
  {
    number: "05",
    name: "Commercial Buildings",
    description:
      "Corporate towers, mixed-use developments, and integrated workplace environments.",
    applications: ["Corporate HQs", "Mixed-use Towers", "Workplace Campuses"],
  },
  {
    number: "06",
    name: "Industrial Facilities",
    description:
      "Manufacturing plants, logistics hubs, and operational technology infrastructure.",
    applications: ["Manufacturing Plants", "Logistics Hubs", "OT Environments"],
  },
  {
    number: "07",
    name: "Data Centers",
    description:
      "Colocation facilities, hyperscale environments, and edge compute deployments.",
    applications: ["Hyperscale Facilities", "Colocation Centers", "Edge Compute"],
  },
  {
    number: "08",
    name: "Smart Cities",
    description:
      "Urban districts, mega-projects, and connected public infrastructure.",
    applications: ["Urban Districts", "Mega-developments", "Connected Public Spaces"],
  },
];

export const INDUSTRIES_HEADER = {
  eyebrow: "Industries",
  heading: "Active across the Kingdom's\nmost critical sectors.",
  subheading:
    "Engineered for institutions that operate at scale — from ministerial headquarters to teaching hospitals to the districts shaping the next decade.",
};
