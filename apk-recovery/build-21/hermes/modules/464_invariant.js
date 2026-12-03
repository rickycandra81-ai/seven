// Module ID: 464
// Function ID: 6301
// Name: invariant
// Dependencies: [51]

// Module 464 (invariant)
import invariant_mod from "invariant" /* 51 */;

let tmp4;
let invariant = invariant_mod;
if (!invariant) {
  tmp4 = { default: invariant };
  const obj2 = { default: invariant };
} else {
  tmp4 = invariant;
}
invariant = tmp4;
function oneArgumentPooler(baseState) {
  const self = this;
  if (this.instancePool.length) {
    const instancePool = self.instancePool;
    const arr = instancePool.pop();
    self.call(arr, baseState);
    return arr;
  } else {
    const prototype = self.prototype;
    const self2 = this;
    const self3 = this;
    const _self = new self(baseState);
    return _self;
  }
}
function standardReleaser(destructor) {
  invariant.default(destructor instanceof this, "Trying to release an instance into a pool of a different type.");
  destructor.destructor();
  if (this.instancePool.length < this.poolSize) {
    const instancePool = this.instancePool;
    instancePool.push(destructor);
  }
}
let closure_3 = {
  addPoolingTo(BoundingDimensions, twoArgumentPooler) {
    let tmp = twoArgumentPooler;
    BoundingDimensions.instancePool = [];
    if (!twoArgumentPooler) {
      tmp = oneArgumentPooler;
    }
    BoundingDimensions.getPooled = tmp;
    if (!BoundingDimensions.poolSize) {
      BoundingDimensions.poolSize = 10;
    }
    BoundingDimensions.release = standardReleaser;
    return BoundingDimensions;
  },
  oneArgumentPooler,
  twoArgumentPooler(baseState, item10030) {
    const self = this;
    if (this.instancePool.length) {
      const instancePool = self.instancePool;
      const arr = instancePool.pop();
      self.call(arr, baseState, item10030);
      return arr;
    } else {
      const prototype = self.prototype;
      const self2 = this;
      const self3 = this;
      const _self = new self(baseState, item10030);
      return _self;
    }
  },
  threeArgumentPooler(baseState, item10030, self) {
    self = this;
    if (this.instancePool.length) {
      const instancePool = self.instancePool;
      const arr = instancePool.pop();
      self.call(arr, baseState, item10030, self);
      return arr;
    } else {
      const prototype = self.prototype;
      const self2 = this;
      const self3 = this;
      const _self = new self(baseState, item10030, self);
      return _self;
    }
  },
  fourArgumentPooler(baseState, item10030, self, arg3) {
    self = this;
    if (this.instancePool.length) {
      const instancePool = self.instancePool;
      const arr = instancePool.pop();
      self.call(arr, baseState, item10030, self, arg3);
      return arr;
    } else {
      const prototype = self.prototype;
      const self2 = this;
      const self3 = this;
      const _self = new self(baseState, item10030, self, arg3);
      return _self;
    }
  }
};

export default closure_3;
