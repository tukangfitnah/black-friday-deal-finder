// Verdicts: the honest "is it really a deal" signal. Each verdict carries its
// label, a rank for sorting (higher is a better deal) and the CSS class of its
// pill. A verdict is earned by evidence on the deal, never by discount alone:
// new-low only when a source calls it a record or all-time low.

export const VERDICTS = {
  "new-low": { label: "NEW LOW", rank: 4, cls: "v-new-low" },
  strong: { label: "STRONG DEAL", rank: 3, cls: "v-strong" },
  good: { label: "GOOD DEAL", rank: 2, cls: "v-good" },
  fair: { label: "FAIR DEAL", rank: 1, cls: "v-fair" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.fair;
}

export function verdictRank(deal) {
  return verdictOf(deal).rank;
}
