// Module ID: 521
// Function ID: 6671
// Dependencies: [522, 553, 561]

// Module 521
import module_522 from "module_522" /* 522 */;
import module_553 from "module_553" /* 553 */;
import module_561 from "module_561" /* 561 */;

let tmp3;
if (!module_561) {
  tmp3 = { default: module_561 };
  const obj = { default: module_561 };
} else {
  tmp3 = module_561;
}
if (module_553.IS_ENV_WITH_LOCAL_ASSETS) {
  const tmp4 = tmp3.default.setCustomSourceTransformer || module_561.setCustomSourceTransformer;
  tmp4(function expoAssetTransformer(asset) {
    try {
      if ("fileHashes" in asset.asset) {
        if (asset.asset.fileHashes) {
          const Asset = module_522.Asset;
          const fromMetadataResult = Asset.fromMetadata(asset.asset);
          const uri = fromMetadataResult.uri;
          const tmp7 = fromMetadataResult;
          if (uri.startsWith(module_522.ANDROID_EMBEDDED_URL_BASE_RESOURCE)) {
            return asset.resourceIdentifierWithoutScale();
          } else {
            let uri2;
            const fromSource = asset.fromSource;
            if (tmp7.downloaded) {
              uri2 = fromMetadataResult.localUri;
            } else {
              uri2 = fromMetadataResult.uri;
            }
            return fromSource(uri2);
          }
        }
      }
      return asset.defaultAsset();
    } catch (err) {
      return asset.defaultAsset();
    }
  });
}
