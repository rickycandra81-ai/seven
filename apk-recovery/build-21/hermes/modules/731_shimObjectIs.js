// Module ID: 731
// Function ID: 8384
// Name: shimObjectIs
// Dependencies: [725, 730]

// Module 731 (shimObjectIs)
import getPolyfill_mod from "getPolyfill" /* 725 */;
import defineProperties from "defineProperties" /* 730 */;

let getPolyfill = getPolyfill_mod;

export default function shimObjectIs() {
  let closure_0;
  const tmp = getPolyfill();
  getPolyfill = tmp;
  const obj = {
    is: function testObjectIs() {
      return Object.is !== closure_0;
    }
  };
  defineProperties(Object, { is: tmp }, obj);
  return tmp;
};
