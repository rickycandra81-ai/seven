// Module ID: 465
// Function ID: 6309
// Name: invariant
// Dependencies: [464]

// Module 465 (invariant)
import invariant from "invariant" /* 464 */;

let tmp4;
class Position {
  constructor(left, top) {
    this.left = left;
    this.top = top;
  }
  destructor() {
    this.left = null;
    this.top = null;
  }
}
if (!invariant) {
  const obj2 = {};
  class Position {
    constructor(left, top) {
      this.left = left;
      this.top = top;
    }
    destructor() {
      this.left = null;
      this.top = null;
    }
  }
  tmp4 = obj2;
} else {
  tmp4 = invariant;
  class Position {
    constructor(left, top) {
      this.left = left;
      this.top = top;
    }
    destructor() {
      this.left = null;
      this.top = null;
    }
  }
}
const _default = tmp4.default;
_default.addPoolingTo(Position, tmp4.default.twoArgumentPooler);

export default Position;
