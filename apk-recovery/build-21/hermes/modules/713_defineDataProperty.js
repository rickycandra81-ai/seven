// Module ID: 713
// Function ID: 8259
// Name: defineDataProperty
// Dependencies: [688, 675, 676, 686]

// Module 713 (defineDataProperty)
import flag_mod from "flag" /* 688 */;
import module_675 from "module_675" /* 675 */;
import module_676 from "module_676" /* 676 */;
import module_686 from "module_686" /* 686 */;

let flag = flag_mod;

export default function defineDataProperty(arg0, arg1, value) {
  if (arg0) {
    if (typeof arg1 !== "string") {
      if (typeof arg1 !== "symbol") {
        const prototype6 = module_676.prototype;
        const self11 = this;
        const self12 = this;
        const tmp33 = new module_676("`property` must be a string or a symbol`");
        throw tmp33;
      }
    }
    if (arguments.length > 3) {
      if (typeof arguments[3] !== "boolean") {
        if (arguments[3] !== null) {
          const prototype5 = module_676.prototype;
          const self9 = this;
          const self10 = this;
          const tmp30 = new module_676("`nonEnumerable`, if provided, must be a boolean or null");
          throw tmp30;
        }
      }
    }
    if (arguments.length > 4) {
      if (typeof arguments[4] !== "boolean") {
        if (arguments[4] !== null) {
          const prototype4 = module_676.prototype;
          const self7 = this;
          const self8 = this;
          const tmp27 = new module_676("`nonWritable`, if provided, must be a boolean or null");
          throw tmp27;
        }
      }
    }
    if (arguments.length > 5) {
      if (typeof arguments[5] !== "boolean") {
        if (arguments[5] !== null) {
          const prototype3 = module_676.prototype;
          const self5 = this;
          const self6 = this;
          const tmp24 = new module_676("`nonConfigurable`, if provided, must be a boolean or null");
          throw tmp24;
        }
      }
    }
    if (arguments.length > 6) {
      if (typeof arguments[6] !== "boolean") {
        const prototype2 = module_676.prototype;
        const self3 = this;
        const self4 = this;
        const tmp21 = new module_676("`loose`, if provided, must be a boolean");
        throw tmp21;
      }
    }
    let tmp7 = null;
    if (arguments.length > 3) {
      tmp7 = arguments[3];
    }
    let tmp8 = null;
    if (arguments.length > 4) {
      tmp8 = arguments[4];
    }
    let tmp9 = null;
    if (arguments.length > 5) {
      tmp9 = arguments[5];
    }
    flag = false;
    if (arguments.length > 6) {
      flag = arguments[6];
    }
    let tmp12 = !(!module_686);
    if (tmp12) {
      tmp12 = module_686(arg0, arg1);
    }
    const tmp14 = flag;
    if (tmp14) {
      const obj = {};
      if (tmp9 === null) {
        let configurable;
        if (tmp12) {
          configurable = tmp12.configurable;
        }
        obj.configurable = configurable;
        if (tmp7 === null) {
          let enumerable;
          if (tmp12) {
            enumerable = tmp12.enumerable;
          }
          obj.enumerable = enumerable;
          obj.value = value;
          if (tmp8 === null) {
            let writable;
            if (tmp12) {
              writable = tmp12.writable;
            }
            obj.writable = writable;
            tmp18(arg0, arg1, obj);
          }
          writable = !tmp8;
        }
        enumerable = !tmp7;
      }
      configurable = !tmp9;
    } else {
      if (!flag) {
        const prototype = module_675.prototype;
        const self = this;
        const self2 = this;
        const tmp16 = new module_675("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
        throw tmp16;
      }
      arg0[arg1] = value;
    }
  }
  const tmp35 = new module_676("`obj` must be an object or a function`");
  throw tmp35;
};
