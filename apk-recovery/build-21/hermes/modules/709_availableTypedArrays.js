// Module ID: 709
// Function ID: 8252
// Name: availableTypedArrays
// Dependencies: [710]

// Module 709 (availableTypedArrays)
import module_710 from "module_710" /* 710 */;

if (typeof globalThis !== "undefined") {
  global = globalThis;
}

export default function availableTypedArrays() {
  const items = [];
  let num = 0;
  if (0 < module_710.length) {
    do {
      if (typeof global[module_710[num]] === "function") {
        items[items.length] = module_710[num];
      }
      num = num + 1;
    } while (num < module_710.length);
  }
  return items;
};
