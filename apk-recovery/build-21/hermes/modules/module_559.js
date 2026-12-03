// Module ID: 559
// Function ID: 6880
// Dependencies: [557]
// Exports: getImageInfoAsync, isImageType

// Module 559
import module_557_mod from "module_557" /* 557 */;

let src;

let module_557 = module_557_mod;

export function isImageType(formatted) {
  const obj = /^(jpeg|jpg|gif|png|bmp|webp|heic)$/i;
  return obj.test(formatted);
}
export function getImageInfoAsync(uri) {
  module_557 = uri;
  if (typeof window === "undefined") {
    let size = { name: module_557.getFilename(uri), width: 0, height: 0 };
    return resolve(size);
  } else {
    const self = this;
    const self2 = this;
    const promise = new Promise((arg0, onerror) => {
      let filename;
      src = arg0;
      const image = new globalThis.Image();
      image.onerror = onerror;
      image.onload = () => {
        const size = { name: filename.getFilename(filename), width: image.naturalWidth, height: image.naturalHeight };
        filename(size);
      };
      image.src = src;
    });
    return promise;
  }
}
