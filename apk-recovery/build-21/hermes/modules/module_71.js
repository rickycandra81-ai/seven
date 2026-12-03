// Module ID: 71
// Function ID: 1231
// Dependencies: [72, 73]
// Exports: fetchThenEvalAsync

// Module 71
import module_72 from "module_72" /* 72 */;
import module_73_mod from "module_73" /* 73 */;

let module_73 = module_73_mod;

export function fetchThenEvalAsync(urlForBundle) {
  module_73 = urlForBundle;
  const async = module_73.fetchAsync(urlForBundle);
  return async.then(function(status) {
    let body;
    let headers;
    ({ body, headers } = status);
    let hasItem;
    status = status.status;
    if (headers != null) {
      const has = headers.has;
      if (has != null) {
        hasItem = has("Content-Type");
      }
    }
    if (hasItem != null) {
      const value = headers.get("Content-Type");
      if (value.includes("application/json")) {
        const _Error2 = Error;
        const _JSON = JSON;
        let message = JSON.parse(body).message;
        if (!message) {
          const _HermesInternal2 = HermesInternal;
          message = "Unknown error fetching '" + closure_0 + "'";
        }
        const prototype2 = _Error2.prototype;
        const self3 = this;
        const self4 = this;
        const _Error21 = new _Error2(message);
        throw _Error21;
      }
    }
    if (status === 200) {
      return eval();
    } else {
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const error = new Error("Failed to load split bundle from URL: " + closure_0 + "\n" + body);
      throw error;
    }
  });
}
