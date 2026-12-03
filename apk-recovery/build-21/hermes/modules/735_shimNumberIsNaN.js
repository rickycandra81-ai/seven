// Module ID: 735
// Function ID: 8392
// Name: shimNumberIsNaN
// Dependencies: [730, 734]

// Module 735 (shimNumberIsNaN)
import defineProperties_mod from "defineProperties" /* 730 */;
import getPolyfill from "getPolyfill" /* 734 */;

let defineProperties = defineProperties_mod;

export default function shimNumberIsNaN() {
  let closure_0;
  const tmp = getPolyfill();
  defineProperties = tmp;
  const obj = {
    isNaN: function testIsNaN() {
      return Number.isNaN !== closure_0;
    }
  };
  defineProperties(Number, { isNaN: tmp }, obj);
  return tmp;
};
