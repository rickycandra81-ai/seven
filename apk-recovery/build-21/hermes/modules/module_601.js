// Module ID: 601
// Function ID: 7277
// Dependencies: [602, 603, 604, 605, 606, 607, 608, 609, 610, 611, 612, 613, 614, 615, 616, 617]

// Module 601
const require = globalThis.__r;

const items = [["Front Delts", 50], ["Core", 25], ["Wrists", 25]];
const items1 = [["Frog Stand", 20, "Squat down, knees resting on the backs of the elbows, lean forward until the feet lift.", "pl1"], ["Advanced Frog Stand", 15, "Like the frog stand, but knees off the elbows and pulled to the chest, arms straight.", "pl2"], ["Tuck Swings", 20, "From a tuck support, swing the knees back and forth under you. Keep swinging for the full time.", "pl3"], ["Tuck Planche", 10, "Arms straight, shoulders past the fingers, knees tucked, hips level with the shoulders.", "pl4"], ["Advanced Tuck Planche", 10, "Tuck with a flat back, hips pushed back so the thighs open to about 90\u00B0.", "pl5"], ["Tuck Planche Push Ups", 20, "On parallettes in a tuck planche, bend and press the arms slowly. Keep going for the full time.", "pl6"], ["One Leg Planche", 8, "Advanced tuck with one leg extended straight behind. Switch legs each set.", "pl7"], ["Straddle Planche", 6, "Both legs straight and wide, body parallel to the floor.", "pl8"], ["Full Planche", 5, "Legs together, body one straight line parallel to the floor.", "pl9"]];
const items2 = [["Front Delts", 45], ["Core", 30], ["Wrists", 25]];
const items3 = [["Wall Plank", 30, "Hands on the floor, feet up on the wall at hip height, body straight, arms locked.", "hs1"], ["Wall Handstand Hold", 30, "Walk the feet up the wall, chest facing it, hands close to the wall, body straight.", "hs2"], ["Wall Heel Taps", 30, "Chest-to-wall handstand, take one heel off the wall at a time and tap it back.", "hs3"], ["Wall Freestanding Hold", 20, "From the wall, take both feet off and balance. Tap back to the wall when you tip.", "hs4"], ["Freestanding Hold (with spot)", 20, "Kick up in open space with a partner holding your legs, then let them ease off.", "hs5"], ["Kick Up Practice", 30, "Kick up from a lunge to a handstand and come back down. Repeat for the full time.", "hs6"], ["Full Handstand", 15, "Freestanding, body stacked in one line, balance with fingertip pressure.", "hs7"]];
let closure_0 = { PLANCHE: { label: "PLANCHE", bd: items, steps: items1 }, HANDSTAND: { label: "HANDSTAND", bd: items2, steps: items3 } };
const obj3 = { pl1: require("AssetRegistry"), pl2: require("AssetRegistry"), pl3: require("AssetRegistry"), pl4: require("AssetRegistry"), pl5: require("AssetRegistry"), pl6: require("AssetRegistry"), pl7: require("AssetRegistry"), pl8: require("AssetRegistry"), pl9: require("AssetRegistry"), hs1: require("AssetRegistry"), hs2: require("AssetRegistry"), hs3: require("AssetRegistry"), hs4: require("AssetRegistry"), hs5: require("AssetRegistry"), hs6: require("AssetRegistry"), hs7: require("AssetRegistry") };
function SK_IMG(arg0) {
  return obj3[arg0];
}

export const SK = closure_0;
export { SK_IMG };
