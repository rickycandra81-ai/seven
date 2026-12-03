// Module ID: 236
// Function ID: 3320
// Dependencies: [50]

// Module 236
import get2 from "get" /* 50 */;

const get = _interopNamespace(get2);
const value = get.get("BlobModule");
let tmp4 = null;
let c1 = null;
if (value != null) {
  let obj3 = {
    getConstants() {
        let closure_1;
        let constants;
        if (constants == null) {
          constants = value.getConstants();
        }
        return constants;
      },
    addNetworkingHandler() {
        value.addNetworkingHandler();
      },
    addWebSocketHandler(arg0) {
        value.addWebSocketHandler(arg0);
      },
    removeWebSocketHandler(arg0) {
        const result = value.removeWebSocketHandler(arg0);
      },
    sendOverSocket(arg0, arg1) {
        value.sendOverSocket(arg0, arg1);
      },
    createFromParts(arg0, arg1) {
        const fromParts = value.createFromParts(arg0, arg1);
      },
    release(arg0) {
        value.release(arg0);
      }
  };
  tmp4 = obj3;
}
obj3 = tmp4;

export default obj3;
