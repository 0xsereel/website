export type NavLink = {
  key: "about" | "listings";
  href: string;
};

/** The three products, listed under the Solutions menu and on the home page. Labels come from nav.<key>. */
export const SOLUTION_LINKS = [
  { key: "custody", href: "/solutions/custody" },
  { key: "issuers", href: "/issuers" },
  { key: "vaspLicensing", href: "/solutions/vasp-licensing" },
] as const;

/** Primary navigation. Labels come from nav.<key> in the locale files. */
export const NAV_LINKS: NavLink[] = [
  { key: "about", href: "/about" },
  { key: "listings", href: "/listings" },
];
