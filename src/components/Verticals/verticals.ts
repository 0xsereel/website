export type VerticalKey = "privateCredit" | "tokenizedDeposits" | "fixedIncome" | "projectFinance";

export const VERTICALS: { key: VerticalKey; slug: string }[] = [
  { key: "privateCredit", slug: "private-credit" },
  { key: "tokenizedDeposits", slug: "tokenized-deposits" },
  { key: "fixedIncome", slug: "fixed-income" },
  { key: "projectFinance", slug: "project-finance" },
];
