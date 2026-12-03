// Module ID: 244
// Function ID: 3401
// Dependencies: [33]

// Module 244
import byteLength from "byteLength" /* 33 */;

function binaryToBase64(uint8Array) {
  if (uint8Array instanceof ArrayBuffer) {
    const _Uint8Array = Uint8Array;
    const self = this;
    const self2 = this;
    uint8Array = new Uint8Array(uint8Array);
  }
  if (uint8Array instanceof Uint8Array) {
    return byteLength.fromByteArray(uint8Array);
  } else {
    const _ArrayBuffer = ArrayBuffer;
    if (ArrayBuffer.isView(uint8Array)) {
      const _Uint8Array2 = Uint8Array;
      const prototype3 = Uint8Array.prototype;
      const self5 = this;
      const self6 = this;
      const fromByteArray = byteLength.fromByteArray;
      const uint8Array1 = new Uint8Array(uint8Array.buffer, uint8Array.byteOffset, uint8Array.byteLength);
      return fromByteArray(uint8Array1);
    } else {
      const _Error = Error;
      const prototype2 = Error.prototype;
      const self3 = this;
      const self4 = this;
      const error = new Error("data must be ArrayBuffer or typed array");
      throw error;
    }
  }
}

export default binaryToBase64;
