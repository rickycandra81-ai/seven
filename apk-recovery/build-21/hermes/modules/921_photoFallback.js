// Module ID: 921
// Function ID: 10048
// Name: photoFallback
// Dependencies: [38, 593, 922, 923]
// Exports: demoFor, photoFallback

// Module 921 (photoFallback)
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import module_593_mod from "module_593" /* 593 */;
import module_922_mod from "module_922" /* 922 */;
import AssetRegistry from "AssetRegistry" /* 923 */;

let c2;

let tmp3;
function gifFor(name) {
  let c0;
  let closure_1;
  if (name in closure_8) {
    return closure_8[name];
  } else {
    let tmp2 = closure_3[name];
    if (tmp2 == null) {
      tmp2 = closure_3[module_593.CANON(undefined, name)];
    }
    _slicedToArray = tmp2;
    if (tmp2 === undefined) {
      module_593 = GIF_NORM(name);
      module_922 = 0.5;
      _slicedToArray = "";
      function _loop() {
        const arr = GIF_NORM(closure_4);
        let closure_0 = arr;
        const length = closure_1.filter((item) => closure_0.indexOf(item) !== -1).length;
        const diff = length / closure_1.length - (arr.length - length) * 0.04;
        if (diff > c2) {
          c2 = diff;
          closure_0 = closure_3;
        }
      }
      const tmp9 = module_922[Symbol.iterator]();
      while (tmp9 !== undefined) {
        let defaultResult = _slicedToArray.default(tmp10, 2);
        [closure_3, closure_4] = defaultResult;
        let _loopResult = _loop();
        continue;
      }
    }
    let str2 = "";
    if (_slicedToArray) {
      let str4;
      if (_slicedToArray.startsWith("http")) {
        str4 = tmp18;
      } else {
        str4 = "bundled:dragonFlag";
        if (_slicedToArray !== "./demos/dragon-flag.gif") {
          let text;
          let arr = _slicedToArray;
          if (_slicedToArray.startsWith("fdb:")) {
            text = `${"https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/" + arr.slice(4)}/`;
          } else {
            text = `${"https://static.exercisedb.dev/media/" + arr}.gif`;
          }
          str4 = text;
        }
      }
      str2 = str4;
    }
    closure_8[name] = str2;
    return str2;
  }
}
function gifSourceLabel(arr) {
  if (arr.includes("wger.de")) {
    return "WGER.DE";
  } else if (arr.includes("githubusercontent")) {
    return "FREE-EXERCISE-DB";
  } else {
    return "EXERCISEDB.DEV";
  }
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  let obj = { default: _slicedToArray };
  tmp3 = obj;
} else {
  tmp3 = _slicedToArray;
}
_slicedToArray = tmp3;
let module_593 = module_593_mod;
let module_922 = module_922_mod;
let closure_3 = { "Face pull": "wqNPGCg", "45 roman chair": "zhMwOwE", "Chest-supported row": "7vG5o25", "Seal row": "dmgMp3n", "Landmine row": "fdb:Bent_Over_One-Arm_Long_Bar_Row", "Chest-supported machine row": "7I6LNUG", "Lat pulldown": "eYnzaCm", "Neutral-grip pulldown": "4c9BhzB", "Single-arm pulldown": "U5INZY6", "Machine pull-up": "kiJ4Z2K", Pulley: "fUBheHs", "Wide lat pull": "qdRxqCj", "Close lat pull": "xBYcQHj", "Lat pull": "eYnzaCm", "Plate-loaded pulldown": "7F1DVzn", "Machine pullover": "4U7iLb5", "Reverse pec deck": "myfUsKf", "Bent-over dumbbell fly": "EAs3xL9", "Band pull-apart": "sTfvVsG", "Leaning cable raise": "wEulIzp", "Machine lateral raise": "dRTfGZT", "Plate side raise": "hxyTtWj", "Shoulder press": "kTbSH9h", "Machine shoulder press": "vqsbmL0", "Smith machine press": "903mzG8", "Seated dumbbell press": "znQUdHY", "Landmine press": "67n3r98", "Bench press": "EIeI8Vf", "Smith machine bench": "trqKQv2", "High-to-low cable fly": "Pr9Rhf4", "Low-to-high cable fly": "j7XMAyn", "Cross-body cable fly": "UKWTJWR", Butterfly: "fdb:Butterfly", "Pec fly": "v3xmPAR", "Incline machine press": "o17Jfkt", "Dip machine": "D5yqP2p", "Bodyweight dip": "9WTm7dq", "Push-up to failure": "I4hDWkc", "Band push-up": "ufaxB52", "Calves raises": "2ORFMoR", "Smith machine calf raise": "6MaEjVA", "Leg press calf raise": "ykHcWme", "Dumbbell single-leg calf raise": "1kB3Wmk", "Hack squat single-leg calf raise": "AxFoqAD", "Dumbell squat": "HsvHqgf", "Back squat": "Gnfo4FM", "Belt squat": "", "Leg press": "2Qh2J1e", "Single-leg RDL": "gKozT8X", "Hip thrust": "qKBpF7I", Deadlift: "ila4NZS", Triceps: "dU605di", Tricep: "dU605di", "Tricep rope pushdown": "dU605di", Biceps: "NbVPDMW", "Dumbbell curl": "NbVPDMW", "Cable curl": "G08RZcQ", "Ab wheel": "NAgVB3t", Plank: "VBAWRPG", "Handstand hold": "XooAdhl", "Frogstand hold": "rQhGcin", "Dragon flag": "./demos/dragon-flag.gif", Abductor: "CHpahtl", Adductor: "oHsrypV", "Machine curl": "q6y3OhV", "Dumbbell row": "BJ0Hz5L", "Barbell row": "eZyBC3j", "Pull up": "lBDjFxJ", "Plate front raise": "e4aFmFY", "Front raise": "3eGE2JC", "Incline bench front raise": "nxW6BkN", "Front squat": "zG0zs85", "Step-up": "aXtJhlg", "Close-grip bench press": "J6Dx1Mu", "Cable hammer curl": "HPlPoQA", "Rope hammer curl": "HPlPoQA", "Band fly": "FVmZVhk", "Pike push-up": "https://wger.de/media/exercise-images/454/447f3c17-405f-46e0-b138-65c2a8caaab0.png", "Floor press": "vtusOWT", "Dumbbell floor press": "7w6i0vE", "Bulgarian split squat": "qx4fgX7", "Pistol squat": "nqs5HGV", "Pistol Squat": "nqs5HGV", "Box pistol squat": "H6ybluc", "Assisted pistol squat": "https://wger.de/media/exercise-images/456/3b681e59-377b-40db-9113-ca5873ce084b.jpg", "Weighted dip": "Ff18ItA", "Cable reverse fly": "P5p0j8B", "Walking lunge": "ecl28tP", "Weighted push-up": "PSlvNMs", "Standing cable row": "4f8RXP8", "Straight-arm pulldown": "x69MAlq", "Overhead cable extension": "1xHyxys", "Overhead rope extension": "2IxROQ1", "Cable crunch": "WW95auq", Abdominal: "WW95auq", "Tricep dip": "X6C6i5Y", "Barbell curl": "25GPyDY", "Hammer curl": "slDvUAU", "Deficit push-up": "vptOQ4N", "Overhead press": "Kyd9Rz5", "Cable fly": "xLYSdtg", "Standing calf raise": "8ozhUIZ", "T-bar row": "aaXr7ld", "Reverse fly": "8DiFDVA", "Leg curl": "C5jncD2" };
let closure_4 = { "Band pull-apart": "Band_Pull_Apart", "Band fly": "Cross_Over_-_With_Bands", "Floor press": "Floor_Press", "Dumbbell floor press": "Dumbbell_Floor_Press", "Incline bench front raise": "Front_Incline_Dumbbell_Raise", Plank: "Plank" };
let c5 = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
function GIF_NORM(name) {
  const str = name.toLowerCase();
  const str2 = str.replace(/[^a-z0-9 ]/g, " ");
  const str3 = str2.replace(/\bpull ?ups?\b/g, "pull up");
  const str4 = str3.replace(/s\b/g, "");
  const parts = str4.split(/\s+/);
  return parts.filter(Boolean);
}
let closure_8 = {};

export function photoFallback(name) {
  let tmp = closure_4[name];
  if (tmp == null) {
    tmp = closure_4[module_593.CANON(undefined, name)];
  }
  let tmp4 = null;
  if (tmp) {
    tmp4 = { a: `${c5}${tmp}/0.jpg`, b: `${c5}${tmp}/1.jpg` };
    const obj = { a: `${c5}${tmp}/0.jpg`, b: `${c5}${tmp}/1.jpg` };
  }
  return tmp4;
}
export { gifFor };
export { gifSourceLabel };
export function demoFor(name) {
  const obj = gifFor(name);
  if (obj) {
    if (obj === "bundled:dragonFlag") {
      return { kind: "bundled", module: AssetRegistry, key: obj };
    } else {
      const obj3 = {};
      if (obj.endsWith("/")) {
        obj3.kind = "pair";
        obj3.a = `${obj}0.jpg`;
        obj3.b = `${obj}1.jpg`;
        obj3.key = obj;
        return obj3;
      } else {
        obj3.kind = "gif";
        obj3.uri = obj;
        obj3.source = gifSourceLabel(obj);
        obj3.key = obj;
        return obj3;
      }
    }
  } else {
    return { kind: "none", key: `none:${name}` };
  }
}
