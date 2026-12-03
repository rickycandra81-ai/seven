// Module ID: 897
// Function ID: 9677
// Dependencies: [67, 554, 898, 904, 114, 74]
// Exports: checkForUpdate, downloadAndInstall, pruneDownloads, useUpdateState

// Module 897
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod554 from "module_554" /* 554 */;
import _mod898 from "module_898" /* 898 */;
import startActivityAsync2 from "startActivityAsync" /* 904 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;

let name;

function parseRelease(tag_name) {
  let str2;
  const tmp = /^build-(\d+)$/;
  const exec = tmp.exec;
  let _String = String;
  if (tag_name) {
    tag_name = tag_name.tag_name;
  }
  const match = exec(_String(tag_name));
  const arr = tag_name && tag_name.assets || [];
  const found = arr.find((name) => {
    const test = /\.apk$/i.test;
    const _String = String;
    if (name) {
      name = name.name;
    }
    return test(_String(name));
  });
  if (match) {
    if (found) {
      const _Number = Number;
      let str = tag_name.body;
      const _String2 = String;
      const obj = { build: Number(match[1]), url: found.browser_download_url, notes: str2.trim(), size: Number(found.size) || 0 };
      if (!str) {
        str = "";
      }
      const _Number2 = Number;
      str2 = _String2(str);
      Number(found.size) || 0;
      return obj;
    }
  }
  return null;
}
async function _checkForUpdate() {
  let defaultResult;
  let obj4;
  let str12;
  if (canUpdate()) {
    if (phase.phase !== "downloading") {
      if (phase.phase !== "checking") {
        const obj2 = { phase: "checking" };
        set(obj2);
        try {
          const _fetch = fetch;
          const _HermesInternal = HermesInternal;
          const obj = { headers: obj4 };
          obj4 = { Accept: "application/vnd.github+json" };
          const tmp4 = yield fetch("https://api.github.com/repos/" + closure_2_5 + "/releases/latest", obj);
          if (tmp4.status === 404) {
            const _Error3 = Error;
            const prototype3 = Error.prototype;
            const self5 = this;
            const self6 = this;
            const error = new Error("No public release found. Is the repo private?");
            throw error;
          } else {
            let tmp13Result;
            let tmp6 = tmp4.status === 403;
            const tmp37 = tmp4.status === 403;
            if (!tmp6) {
              tmp6 = obj3.status === 429;
            }
            if (!tmp4.ok) {
              if (!tmp7) {
                const _Error = Error;
                const self = this;
                const self2 = this;
                const error1 = new Error("GitHub answered " + obj3.status);
                throw error1;
              }
            }
            if (tmp6) {
              tmp13Result = yield closure_2_12();
            } else {
              tmp13Result = parseRelease(yield obj3.json());
            }
            if (tmp13Result) {
              let obj6;
              const tmp20 = set;
              if (tmp17.build > React2) {
                const obj5 = { phase: "available", info: tmp13Result };
                obj6 = obj5;
              } else {
                obj6 = { phase: "latest", checkedAt: Date.now() };
                const _Date = Date;
              }
              tmp20(obj6);
              return phase;
            } else {
              const _Error2 = Error;
              const prototype2 = Error.prototype;
              const self3 = this;
              const self4 = this;
              const error2 = new Error("Latest release has no APK");
              throw error2;
            }
          }
        } catch (tmp26) {
          const obj7 = { phase: "error", message: str12 };
          str12 = "No connection";
          const tmp28 = set;
          if (tmp26) {
            str12 = "No connection";
            if (tmp27.message) {
              str12 = tmp26.message;
            }
          }
          tmp28(obj7);
        }
      }
    }
    return phase;
  } else {
    return phase;
  }
}
function latestFromWeb() {
  return _latestFromWeb(...arguments);
}
async function _latestFromWeb() {
  let defaultResult;
  let text;
  const obj = /\/releases\/tag\/(build-(\d+))$/;
  const match = obj.exec(yield fetch("https://github.com/" + closure_2_5 + "/releases/latest").url);
  if (match) {
    const _fetch = fetch;
    const _HermesInternal = HermesInternal;
    const obj2 = yield fetch("https://github.com/" + closure_2_5 + "/releases/expanded_assets/" + match[1]);
    if (obj2.ok) {
      const obj3 = /href="([^"]+\/releases\/download\/[^"]+\.apk)"/i;
      const match1 = obj3.exec(yield obj2.text());
      if (match1) {
        const obj4 = { build: Number(match[2]), url: text, notes: "", size: 0 };
        const _Number = Number;
        const obj5 = match1[1];
        if (obj5.startsWith("/")) {
          text = `https://github.com${tmp8}`;
        } else {
          text = tmp8;
        }
        return obj4;
      } else {
        return null;
      }
    } else {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("GitHub answered " + obj2.status);
      throw error;
    }
  } else {
    return null;
  }
}
async function _pruneDownloads() {
  let defaultResult;
  const cacheDirectory = module_898.cacheDirectory;
  if (cacheDirectory) {
    try {
      const tmp2 = globalThis;
      const arr = yield closure_2_1.readDirectoryAsync(cacheDirectory);
      const found = arr.filter((item) => {
        const obj = /^seven-build(\d+)\.apk$/;
        const match = obj.exec(item);
        let tmp3 = !(!match);
        if (tmp3) {
          const _Number = Number;
          tmp3 = Number(match[1]) <= closure_3_4;
        }
        return tmp3;
      });
      let tmp3 = yield all(found.map((item) => module_898.deleteAsync(cacheDirectory + item, { idempotent: true })));
    } catch (err) {
    }
  }
}
async function _downloadAndInstall() {
  let defaultResult;
  let str4;
  let info;
  const tmp = phase;
  const tmp2 = phase;
  if (phase.phase === "ready") {
    return openInstaller(tmp.file);
  } else if (tmp2.phase === "available") {
    info = tmp2.info;
    const _HermesInternal = HermesInternal;
    const sum = module_898.cacheDirectory + "seven-build" + info.build + ".apk";
    let obj = { phase: "downloading", info, progress: 0 };
    set(obj);
    const tmp24 = info;
    try {
      const downloadResumable = module_898.createDownloadResumable(tmp24.url, sum, {}, (totalBytesExpectedToWrite) => {
        let size;
        if (totalBytesExpectedToWrite.totalBytesExpectedToWrite > 0) {
          size = totalBytesExpectedToWrite.totalBytesExpectedToWrite;
        } else {
          size = info.size;
        }
        if (size > 0) {
          const _Math = Math;
          const obj = { phase: "downloading", info, progress: Math.min(1, totalBytesExpectedToWrite.totalBytesWritten / size) };
          set(obj);
        }
      });
      const tmp7 = yield downloadResumable.downloadAsync();
      if (tmp7) {
        if (tmp8.status === 200) {
          const obj2 = { phase: "ready", info, file: tmp7.uri };
          set(obj2);
          yield closure_2_16(tmp7.uri);
        }
      }
      const _Error = Error;
      const self = this;
      const str = "Download failed";
      const self2 = this;
      const error = new Error("Download failed");
      throw error;
    } catch (tmp16) {
      const obj3 = { phase: "error", message: str4 };
      str4 = "Download failed";
      const tmp18 = set;
      if (tmp16) {
        str4 = "Download failed";
        if (tmp17.message) {
          str4 = tmp16.message;
        }
      }
      tmp18(obj3);
    }
  }
}
function openInstaller(arg0) {
  return _openInstaller(...arguments);
}
async function _openInstaller(arg0) {
  let contentUriAsync;
  let defaultResult;
  const obj = { data: yield closure_2_1.getContentUriAsync(arg0), type: "application/vnd.android.package-archive", flags: 1 };
  yield closure_2_2.startActivityAsync("android.intent.action.VIEW", obj);
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_554 = _interopDefault(_mod554);
const module_898 = _interopNamespace(_mod898);
const startActivityAsync = _interopNamespace(startActivityAsync2);
const expoConfig = module_554.default.expoConfig;
let extra;
if (expoConfig != null) {
  extra = expoConfig.extra;
}
if (extra == null) {
  extra = {};
}
let tmp7 = Number(extra.build) || 0;
let closure_4 = tmp7;
let closure_5 = extra.updateRepo || "";
let closure_6 = { phase: "idle" };
new Set();
function set(arg0) {
  closure_6 = arg0;
  const item = set.forEach((fn) => fn());
}
function canUpdate() {
  return closure_4 > 0 && closure_5;
}

export const CURRENT_BUILD = closure_4;
export const UPDATE_REPO = closure_5;
export function useUpdateState() {
  return react.useSyncExternalStore((arg0) => {
    let closure_0 = arg0;
    set.add(arg0);
    return () => set.delete(closure_0);
  }, () => closure_1_6);
}
export { canUpdate };
export { parseRelease };
export function checkForUpdate() {
  return _checkForUpdate(...arguments);
}
export function pruneDownloads() {
  return _pruneDownloads(...arguments);
}
export function downloadAndInstall() {
  return _downloadAndInstall(...arguments);
}
