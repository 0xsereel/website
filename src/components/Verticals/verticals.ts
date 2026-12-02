import { HandCoins, Landmark, PiggyBank, SolarPanel, type LucideIcon } from "lucide-react";

export type VerticalKey = "privateCredit" | "tokenizedDeposits" | "fixedIncome" | "projectFinance";

export const VERTICALS: { key: VerticalKey; icon: LucideIcon; slug: string }[] = [
  { key: "privateCredit", icon: HandCoins, slug: "private-credit" },
  { key: "tokenizedDeposits", icon: PiggyBank, slug: "tokenized-deposits" },
  { key: "fixedIncome", icon: Landmark, slug: "fixed-income" },
  { key: "projectFinance", icon: SolarPanel, slug: "project-finance" },
];
