// Module ID: 122
// Function ID: 1745
// Dependencies: []

// Module 122
function getAndroidAssetSuffix(arg0) {
  if (arg0.toString() in closure_0) {
    return closure_0[arg0.toString(arg0)];
  } else {
    const _Number = Number;
    if (Number.isFinite(arg0)) {
      if (arg0 > 0) {
        const _Math = Math;
        return Math.round(arg0 * c1) + "dpi";
      }
    }
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("no such scale " + arg0.toString());
    throw error;
  }
}
function getBasePath(httpServerLocation) {
  httpServerLocation = httpServerLocation.httpServerLocation;
  let substr = httpServerLocation;
  if (httpServerLocation.startsWith("/")) {
    substr = httpServerLocation.slice(1);
  }
  return substr;
}
let closure_0 = { "0.75": "ldpi", 1: "mdpi", "1.5": "hdpi", 2: "xhdpi", 3: "xxhdpi", 4: "xxxhdpi" };
let c1 = 160;
const set = new Set(["gif", "jpeg", "jpg", "ktx", "png", "webp", "xml"]);
const obj = {
  getAndroidResourceFolderName(type, arg1) {
    if (set.has(type.type)) {
      const tmp2 = getAndroidAssetSuffix(arg1);
      if (tmp2) {
        return "drawable-" + tmp2;
      } else {
        const _Error = Error;
        const _JSON = JSON;
        const text = `Don't know which android drawable suffix to use for scale: ${arg1}`;
        const _JSON2 = JSON;
        const text1 = `${`Don't know which android drawable suffix to use for scale: ${arg1}`}
    Asset: ${JSON.stringify(type, null, "\t")}`;
        const self = this;
        const self2 = this;
        const error = new Error(text1 + "\nPossible scales are:" + JSON.stringify(closure_0, null, "\t"));
        throw error;
      }
    } else {
      return "raw";
    }
  },
  getAndroidResourceIdentifier(httpServerLocation) {
    const str = `${getBasePath(httpServerLocation)}/${httpServerLocation.name}`;
    const str2 = str.toLowerCase();
    const str3 = str2.replace(/\//g, "_");
    const str4 = str3.replace(/([^a-z0-9_])/g, "");
    return str4.replace(/^(?:assets|assetsunstable_path)_/, "");
  },
  getBasePath
};

export default obj;
