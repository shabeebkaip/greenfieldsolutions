export interface SolutionDomain {
  id: string;
  label: string;
  tagline: string;
  statement: string;
  capabilities: string[];
  href: string;
  teaser: string;
}

export const SOLUTION_DOMAINS: SolutionDomain[] = [
  {
    id: "data-centers",
    label: "Data Centers",
    tagline: "Mission-Critical Foundation",
    statement:
      "The physical and digital foundation upon which modern enterprise infrastructure is built, scaled, and sustained.",
    capabilities: [
      "Design & Architecture",
      "Deployment & Integration",
      "Performance Optimization",
      "Infrastructure Readiness",
    ],
    href: "/solutions/data-centers",
    teaser: "Design · Deployment",
  },
  {
    id: "enterprise-networks",
    label: "Enterprise Networks",
    tagline: "Connectivity Infrastructure",
    statement:
      "The backbone that connects every system, device, and stakeholder — designed for reliability at enterprise scale.",
    capabilities: ["LAN / WAN Architecture", "Wireless Networks", "Connectivity Design", "Network Infrastructure"],
    href: "/solutions/networks",
    teaser: "LAN/WAN · Wireless",
  },
  {
    id: "security-systems",
    label: "Security Systems",
    tagline: "Pervasive Protection",
    statement:
      "Integrated security architecture providing complete visibility and access control across every perimeter point.",
    capabilities: ["Surveillance", "Access Control", "Monitoring", "Integrated Security"],
    href: "/solutions/security",
    teaser: "Surveillance · Access Control",
  },
  {
    id: "smart-buildings",
    label: "Smart Buildings",
    tagline: "Intelligent Operations",
    statement:
      "Intelligent systems that transform facilities into self-optimizing, energy-efficient assets under unified management.",
    capabilities: ["Building Automation", "IoT Integration", "Energy Management", "Smart Operations"],
    href: "/solutions/smart-buildings",
    teaser: "Automation · IoT",
  },
];

export const DEFAULT_ACTIVE_DOMAIN = "data-centers";
