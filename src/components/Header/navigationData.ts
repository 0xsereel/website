export type NavLink = {
  key: "issuers" | "about" | "contact";
  href: string;
};

/** Pages listed under the Solutions menu. Labels come from nav.<key>. */
export const SOLUTION_LINKS = [{ key: "vaspLicensing", href: "/solutions/vasp-licensing" }] as const;

/** Primary navigation. Labels come from nav.<key> in the locale files. */
export const NAV_LINKS: NavLink[] = [
  { key: "issuers", href: "/issuers" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];
