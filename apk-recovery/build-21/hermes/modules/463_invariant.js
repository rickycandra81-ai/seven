// Module ID: 463
// Function ID: 6296
// Name: invariant
// Dependencies: [464]

// Module 463 (invariant)
import invariant from "invariant" /* 464 */;

let tmp4;
class BoundingDimensions {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  destructor() {
    this.width = null;
    this.height = null;
  }
  static getPooledFromElement(offsetWidth) {
  return BoundingDimensions.getPooled(offsetWidth.offsetWidth, offsetWidth.offsetHeight);
}
}
if (!invariant) {
  const obj2 = {};
  class BoundingDimensions {
    constructor(width, height) {
      this.width = width;
      this.height = height;
    }
    destructor() {
      this.width = null;
      this.height = null;
    }
    static getPooledFromElement(offsetWidth) {
  return BoundingDimensions.getPooled(offsetWidth.offsetWidth, offsetWidth.offsetHeight);
}
  }
  tmp4 = obj2;
} else {
  tmp4 = invariant;
  class BoundingDimensions {
    constructor(width, height) {
      this.width = width;
      this.height = height;
    }
    destructor() {
      this.width = null;
      this.height = null;
    }
    static getPooledFromElement(offsetWidth) {
  return BoundingDimensions.getPooled(offsetWidth.offsetWidth, offsetWidth.offsetHeight);
}
  }
}
const _default = tmp4.default;
_default.addPoolingTo(BoundingDimensions, tmp4.default.twoArgumentPooler);

export default BoundingDimensions;
