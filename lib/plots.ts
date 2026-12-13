/**
 * Plot status palette. One hue, four tones: the darker the tile, the further
 * along the sale. No traffic-light colours, and white text only on dark fills.
 */
export const PLOT_LIGHT = [
  { label: "Available", fill: "#ffffff", stroke: "#c4dde2", text: "#4b6168" },
  { label: "Booked", fill: "#c2f2f9", stroke: "#4fd6ea", text: "#075b6a" },
  { label: "Sold", fill: "#00809a", stroke: "#00809a", text: "#ffffff" },
  { label: "Registered", fill: "#0b4a56", stroke: "#0b4a56", text: "#ffffff" },
] as const;

export const PLOT_DARK = [
  { label: "Available", fill: "rgb(255 255 255 / 0.04)", stroke: "rgb(255 255 255 / 0.12)" },
  { label: "Booked", fill: "rgb(0 184 212 / 0.2)", stroke: "rgb(0 184 212 / 0.45)" },
  { label: "Sold", fill: "rgb(0 184 212 / 0.55)", stroke: "rgb(0 184 212 / 0.75)" },
  { label: "Registered", fill: "#00b8d4", stroke: "#00b8d4" },
] as const;
