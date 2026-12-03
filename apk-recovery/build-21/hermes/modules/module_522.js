// Module ID: 522
// Function ID: 6673
// Dependencies: [67, 8, 9, 123, 523, 551, 557, 558, 559, 560, 553, 561]

// Module 522
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod557 from "module_557" /* 557 */;
import _mod559 from "module_559" /* 559 */;
import _mod561 from "module_561" /* 561 */;
import AssetRegistry from "AssetRegistry" /* 123 */;
import module_523 from "module_523" /* 523 */;
import selectAssetSource from "selectAssetSource" /* 551 */;
import _asyncToGenerator from "_asyncToGenerator" /* 558 */;
import module_560 from "module_560" /* 560 */;
import module_553 from "module_553" /* 553 */;

_interopDefault(_asyncToGenerator2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const module_557 = _interopNamespace(_mod557);
const module_559 = _interopNamespace(_mod559);
const module_561 = _interopDefault(_mod561);
let c10 = "file:///android_res/";
let tmp6 = (() => {
  let assetByID;
  let constants;
  let localAssetUri;
  class Asset {
    constructor(name) {
      let hash;
      let height;
      let type;
      let width;
      const self = this;
      ({ type, hash } = name);
      let tmp = null;
      name = name.name;
      if (hash !== undefined) {
        tmp = hash;
      }
      ({ width, height } = name);
      const uri = name.uri;
      _classCallCheck.default(self, Asset);
      self.hash = null;
      self.localUri = null;
      self.width = null;
      self.height = null;
      self.downloading = false;
      self.downloaded = false;
      self._downloadCallbacks = [];
      self.name = name;
      self.type = type;
      self.hash = tmp;
      self.uri = uri;
      if (typeof width === "number") {
        self.width = width;
      }
      if (typeof height === "number") {
        self.height = height;
      }
      if (tmp) {
        self.localUri = localAssetUri.getLocalAssetUri(tmp, type);
        const localUri = self.localUri;
        let startsWithResult;
        if (localUri != null) {
          startsWithResult = localUri.startsWith(closure_1_10);
        }
        const localUri2 = self.localUri;
        if (startsWithResult) {
          self.uri = localUri2;
          self.localUri = null;
        } else if (localUri2) {
          self.downloaded = true;
        }
      }
    }
  }
  const entry = {
    key: "downloadAsync",
    value: (() => {
      let closure_0 = Asset.default(async function() {
        const self = this;
        if (self.downloaded) {
          return self;
        } else if (self.downloading) {
          const self2 = this;
          const self3 = this;
          await new Promise((resolve, reject) => {
            const _downloadCallbacks = self._downloadCallbacks;
            const obj = { resolve, reject };
            _downloadCallbacks.push(obj);
          });
          return self;
        } else {
          self.downloading = true;
          try {
            self.localUri = await closure_3_6.downloadAsync(self.uri, self.hash, self.type);
            self.downloaded = true;
            let _downloadCallbacks = self._downloadCallbacks;
            const item = _downloadCallbacks.forEach((resolve) => resolve.resolve());
            self.downloading = false;
            self._downloadCallbacks = [];
            return self;
          } catch (tmp3) {
            self.downloading = false;
            self._downloadCallbacks = [];
            throw tmp3;
          }
        }
      });
      return function downloadAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  let items = [entry];
  const entry1 = {
    key: "loadAsync",
    value: function loadAsync(arg0) {
      let arr = arg0;
      if (!Array.isArray(arg0)) {
        const items = [arg0];
        arr = items;
      }
      return Promise.all(arr.map((item) => {
        const fromModuleResult = Asset.fromModule(item);
        return fromModuleResult.downloadAsync();
      }));
    }
  };
  const items1 = [entry1, , , ];
  const entry2 = {
    key: "fromModule",
    value: function fromModule(uri) {
      let substr;
      if (typeof uri === "string") {
        return Asset.fromURI(uri);
      } else {
        if (typeof uri === "object") {
          if ("uri" in uri) {
            if (typeof uri.uri === "string") {
              const str5 = module_557.getFileExtension(uri.uri);
              const obj3 = { name: "", type: substr, hash: null };
              substr = str5;
              if (str5.startsWith(".")) {
                substr = str5.substring(1);
              }
              ({ uri: obj2.uri, width: obj2.width, height: obj2.height } = uri);
              const prototype3 = tmp15.prototype;
              const self5 = this;
              const self6 = this;
              const tmp152 = new Asset(obj3);
              return tmp152;
            }
          }
        }
        const size = assetByID.getAssetByID(uri);
        if (size) {
          if (constants.IS_ENV_WITH_LOCAL_ASSETS) {
            return Asset.fromMetadata(size);
          } else {
            uri = module_561.default(uri).uri;
            const obj = { uri };
            ({ name: obj.name, type: obj.type, hash: obj.hash } = size);
            ({ width: obj.width, height: obj.height } = size);
            const prototype2 = Asset.prototype;
            const self3 = this;
            const self4 = this;
            const tmp10 = new Asset(obj);
            if (!uri.includes(":")) {
              if (size.width) {
                tmp10.localUri = tmp10.uri;
                tmp10.downloaded = true;
              }
            }
            Asset.byHash[size.hash] = tmp10;
            return tmp10;
          }
        } else {
          const _Error = Error;
          const _HermesInternal = HermesInternal;
          const self = this;
          const self2 = this;
          const error = new Error("Module \"" + uri + "\" is missing from the asset registry");
          throw error;
        }
      }
    }
  };
  items1[1] = entry2;
  const entry3 = {
    key: "fromMetadata",
    value: function fromMetadata(asset) {
      const hash = asset.hash;
      if (Asset.byHash[hash]) {
        return Asset.byHash[hash];
      } else {
        const assetSource = selectAssetSource.selectAssetSource(asset);
        const obj = {};
        ({ name: obj.name, type: obj.type } = asset);
        ({ hash: obj.hash, uri: obj.uri } = assetSource);
        ({ width: obj.width, height: obj.height } = asset);
        const prototype = Asset.prototype;
        const self = this;
        const self2 = this;
        const tmp6 = new Asset(obj);
        Asset.byHash[hash] = tmp6;
        return tmp6;
      }
    }
  };
  items1[2] = entry3;
  const entry4 = {
    key: "fromURI",
    value: function fromURI(uri) {
      if (Asset.byUri[uri]) {
        return Asset.byUri[uri];
      } else {
        let substr;
        if (uri.indexOf(";base64") > -1) {
          const str5 = uri.split(";")[0];
          substr = str5.split("/")[1];
        } else {
          const str2 = module_557.getFileExtension(uri);
          substr = str2;
          if (str2.startsWith(".")) {
            substr = str2.substring(1);
          }
        }
        const prototype = Asset.prototype;
        const self = this;
        const self2 = this;
        const obj = { name: "", type: substr, hash: null, uri };
        const tmp5 = new Asset(obj);
        Asset.byUri[uri] = tmp5;
        return tmp5;
      }
    }
  };
  items1[3] = entry4;
  return _createClass.default(Asset, items, items1);
})();
let closure_11 = tmp6;
tmp6.byHash = {};
tmp6.byUri = {};
const Asset_export = closure_11;

export const ANDROID_EMBEDDED_URL_BASE_RESOURCE = c10;
export { Asset_export as Asset };
