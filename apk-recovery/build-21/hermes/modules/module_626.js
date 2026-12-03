// Module ID: 626
// Function ID: 7496
// Dependencies: [67, 627, 630, 640, 74]
// Exports: readBackup, writeBackup

// Module 626
import _mod627 from "module_627" /* 627 */;
import shareAsync from "shareAsync" /* 640 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;
import module_630 from "module_630" /* 630 */;
import react_native from "react-native" /* 74 */;

let tmp3;
function stamp() {
  const date = new Date();
  const text = `${obj.getFullYear()}-`;
  String(date.getMonth() + 1);
  const text1 = `${obj.getFullYear()}-${obj2.padStart(2, "0")}`;
  const StringResult1 = String(date.getDate());
  return `${obj.getFullYear()}-${obj2.padStart(2, "0")}` + "-" + StringResult1.padStart(2, "0");
}
async function _writeBackup(data) {
  let date;
  let defaultResult;
  const obj = { app: "seven", v: 4, at: date.toISOString(), data };
  date = new Date();
  const text = `${"seven-backup-" + closure_2_5()}.json`;
  const directory = new module_630.Directory(module_630.Paths.cache, "backup");
  if (!directory.exists) {
    const obj2 = { intermediates: true };
    directory.create(obj2);
  }
  const file = new module_630.File(directory, text);
  if (file.exists) {
    file.delete();
  }
  file.create();
  file.write(JSON.stringify(obj, null, 1));
  if (yield closure_2_3.isAvailableAsync()) {
    yield closure_2_3.shareAsync(file.uri, { mimeType: "application/json", dialogTitle: "Seven backup" });
  }
  return text;
}
async function _readBackup() {
  let _File;
  let defaultResult;
  let documentAsync;
  let closure_0;
  const tmp = yield closure_2_1.getDocumentAsync({ type: ["application/json"], copyToCacheDirectory: true });
  if (!tmp.canceled) {
    if (tmp.assets) {
      if (tmp.assets.length) {
        try {
          _File = _File.File;
          const prototype = _File.prototype;
          const self = this;
          const self2 = this;
          const _JSON = JSON;
          const _File1 = new _File(tmp.assets[0].uri);
          const parsed = parse(yield _File1.text());
          const tmp9 = parsed;
          if (tmp9) {
            if (parsed.app === "seven") {
              if (parsed.data) {
                const str2 = parsed.at || "";
                closure_0 = str2.slice(0, 10);
                const prototype2 = Promise.prototype;
                const self3 = this;
                const self4 = this;
                let data = null;
                if (yield new Promise((arg0) => {
                  function onPress() {
                    return closure_0(false);
                  }
                  closure_0 = arg0;
                  Alert = Alert.Alert;
                  const items = [{ text: "Cancel", style: "cancel", onPress }, ];
                  const obj = { text: "Cancel", style: "cancel", onPress };
                  const obj2 = {
                    text: "Replace",
                    style: "destructive",
                    onPress() {
                      return closure_0(true);
                    }
                  };
                  items[1] = obj2;
                  const obj3 = {
                    onDismiss() {
                      return closure_0(false);
                    }
                  };
                  return Alert.alert("Replace everything?", "Replace everything on this device with the backup from " + closure_0 + "?", items, obj3);
                })) {
                  data = parsed.data;
                }
                return data;
              }
            }
          }
          let Alert = React2.Alert;
          Alert.alert("Restore failed", "That file is not a Seven backup.");
          return null;
        } catch (err) {
          const Alert2 = React2.Alert;
          Alert2.alert("Restore failed", "That file could not be read.");
          return null;
        }
      }
    }
  }
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  let obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;
const module_627 = _interopNamespace(_mod627);
const module_640 = _interopNamespace(shareAsync);

export function writeBackup(arg0) {
  return _writeBackup(...arguments);
}
export function readBackup() {
  return _readBackup(...arguments);
}
