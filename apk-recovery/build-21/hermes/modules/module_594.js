// Module ID: 594
// Function ID: 7108
// Dependencies: []

// Module 594
let closure_0 = { SHOULDER: "#DCC39B", BACK: "#9FC3E4", CHEST: "#F2B5A7", LEGS: "#9CCFAE", BICEP: "#D3B4E4", TRICEP: "#E8B2D4", BALANCE: "#9BCBD1", CORE: "#EFB1C4" };
let closure_1 = { ink: "#0B0D10", paper: "#F2F4F7", paperDim: "rgba(242,244,247,0.6)", paperFaint: "rgba(242,244,247,0.42)", paperFainter: "rgba(242,244,247,0.32)", card: "#15181D", inner: "#1B1F25", bodyOff: "#262B33", bodyScenery: "#1F2329", hairline: "rgba(255,255,255,0.06)", hairlineStrong: "rgba(255,255,255,0.12)", borderSoft: "rgba(255,255,255,0.08)", fillSoft: "rgba(255,255,255,0.05)", fillMed: "rgba(255,255,255,0.06)", accent: "#38BDF8", accentInk: "#04131C", accentSoft: "rgba(56,189,248,0.14)", accentFaint: "rgba(56,189,248,0.3)", accentMid: "rgba(56,189,248,0.62)", load: "#E6B775", loadSoft: "rgba(230,183,117,0.14)", loadLine: "rgba(230,183,117,0.35)", danger: "#ff6b6b", warn: "#FBBF24", warnInk: "#1C1404", good: "#86EFAC", goodInk: "#052E16", up: "#9FD39A", down: "#E39A8C" };
let closure_2 = { body400: "Barlow_400Regular", body500: "Barlow_500Medium", body600: "Barlow_600SemiBold", condensed600: "BarlowCondensed_600SemiBold", condensed700: "BarlowCondensed_700Bold", condensed800: "BarlowCondensed_800ExtraBold" };
function fmtTime(restRemaining) {
  const text = `${Math.floor(restRemaining / 60)}:`;
  const StringResult = String(restRemaining % 60);
  return `${Math.floor(restRemaining / 60)}:` + StringResult.padStart(2, "0");
}

export const GROUP_HUE = closure_0;
export const COLORS = closure_1;
export const FONT = closure_2;
export { fmtTime };
