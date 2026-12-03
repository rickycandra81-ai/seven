// Module ID: 120
// Function ID: 1723
// Dependencies: [8, 9, 101, 89, 121, 122, 51]

// Module 120
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import get_Version from "get Version" /* 89 */;
import _mod101 from "module_101" /* 101 */;
import pickScale2 from "pickScale" /* 121 */;
import module_122 from "module_122" /* 122 */;
import invariant from "invariant" /* 51 */;

let closure_4;
let closure_5;
let closure_6;
function getScaledAssetPath(scales) {
  const tmp = pickScale(scales.scales, closure_2.get());
  let str = "";
  if (tmp !== 1) {
    str = `${"@" + tmp}x`;
  }
  return closure_6(scales) + "/" + scales.name + str + "." + scales.type;
}
function getAssetPathInDrawableFolder(scales) {
  const tmp = closure_4(scales, pickScale(scales.scales, closure_2.get()));
  return tmp + "/" + closure_5(scales) + "." + scales.type;
}
function assetSupportsNetworkLoads(type) {
  return !(type.type === "xml" && true);
}
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_2 = _mod101.default;
get_Version.default;
const pickScale = pickScale2.pickScale;
({ getAndroidResourceFolderName: closure_4, getAndroidResourceIdentifier: closure_5, getBasePath: closure_6 } = module_122);
const tmp4 = (() => {
  class AssetSourceResolver {
    constructor(serverUrl, jsbundleUrl, asset) {
      AssetSourceResolver.default(this, AssetSourceResolver);
      this.serverUrl = serverUrl;
      this.jsbundleUrl = jsbundleUrl;
      this.asset = asset;
    }
  }
  const entry = {
    key: "isLoadedFromServer",
    value: function isLoadedFromServer() {
      const self = this;
      const tmp = this.serverUrl != null && self.serverUrl !== "" && assetSupportsNetworkLoads(self.asset);
      return tmp;
    }
  };
  const items = [entry, , , , , , , , , ];
  const entry1 = {
    key: "isLoadedFromFileSystem",
    value: function isLoadedFromFileSystem() {
      let tmp = this.jsbundleUrl != null;
      if (tmp) {
        const jsbundleUrl = this.jsbundleUrl;
        let startsWithResult;
        if (jsbundleUrl != null) {
          startsWithResult = jsbundleUrl.startsWith("file://");
        }
        tmp = startsWithResult;
      }
      return tmp;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "defaultAsset",
    value: function defaultAsset() {
      const self = this;
      if (this.isLoadedFromServer()) {
        return self.assetServerURL();
      } else if (self.asset.resolver != null) {
        return self.getAssetUsingResolver(self.asset.resolver);
      } else {
        let result;
        if (self.isLoadedFromFileSystem()) {
          result = self.drawableFolderInBundle();
        } else {
          result = self.resourceIdentifierWithoutScale();
        }
        return result;
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "getAssetUsingResolver",
    value: function getAssetUsingResolver(resolver) {
      const self = this;
      if ("android" === resolver) {
        let result;
        if (self.isLoadedFromFileSystem()) {
          result = self.drawableFolderInBundle();
        } else {
          result = self.resourceIdentifierWithoutScale();
        }
        return result;
      } else if ("generic" === resolver) {
        return self.scaledAssetURLNearBundle();
      } else {
        const _Error = Error;
        const _JSON = JSON;
        const text = `Don't know how to get asset via provided resolver: ${resolver}`;
        const _JSON2 = JSON;
        const text1 = `${`Don't know how to get asset via provided resolver: ${resolver}`}
      Asset: ${JSON.stringify(self.asset, null, "\t")}`;
        const self2 = this;
        const self3 = this;
        const error = new Error(text1 + "\nPossible resolvers are:" + JSON.stringify(["android", "generic"], null, "\t"));
        throw error;
      }
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "assetServerURL",
    value: function assetServerURL() {
      let fromSource;
      let serverUrl;
      invariant(this.serverUrl != null, "need server to load from");
      ({ fromSource, serverUrl } = this);
      return fromSource(serverUrl + getScaledAssetPath(this.asset) + "?platform=" + "android" + "&hash=" + this.asset.hash);
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "scaledAssetPath",
    value: function scaledAssetPath() {
      return this.fromSource(getScaledAssetPath(this.asset));
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "scaledAssetURLNearBundle",
    value: function scaledAssetURLNearBundle() {
      const self = this;
      let str = this.jsbundleUrl;
      if (str == null) {
        str = "file://";
      }
      const fromSource = self.fromSource;
      const str2 = getScaledAssetPath(self.asset);
      return fromSource(str + str2.replace(/\.\.\//g, "_"));
    }
  };
  items[6] = entry6;
  const entry7 = {
    key: "resourceIdentifierWithoutScale",
    value: function resourceIdentifierWithoutScale() {
      invariant(true, "resource identifiers work on Android");
      return this.fromSource(closure_1_5(this.asset));
    }
  };
  items[7] = entry7;
  const entry8 = {
    key: "drawableFolderInBundle",
    value: function drawableFolderInBundle() {
      const self = this;
      let str = this.jsbundleUrl;
      if (str == null) {
        str = "file://";
      }
      return self.fromSource(str + getAssetPathInDrawableFolder(self.asset));
    }
  };
  items[8] = entry8;
  const entry9 = {
    key: "fromSource",
    value: function fromSource(uri2) {
      let scales;
      const size = { __packager_asset: true, width: this.asset.width, height: this.asset.height, uri: uri2, scale: pickScale(scales, closure_1_2.get()) };
      scales = this.asset.scales;
      return size;
    }
  };
  items[9] = entry9;
  return _createClass.default(AssetSourceResolver, items);
})();
tmp4.pickScale = pickScale;
let closure_8 = tmp4;

export default closure_8;
