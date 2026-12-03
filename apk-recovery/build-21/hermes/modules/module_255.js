// Module ID: 255
// Function ID: 3550
// Dependencies: [8, 9, 14, 19, 237, 51]

// Module 255
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod237 from "module_237" /* 237 */;
import invariant from "invariant" /* 51 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_237 = _interopDefault(_mod237);
let closure_5 = ((module_237) => {
  class File {
    constructor(arg0, name, arg2) {
      File.default(this, File);
      let tmp3 = arg0 != null;
      const tmp2 = invariant;
      if (tmp3) {
        tmp3 = name != null;
      }
      tmp2(tmp3, "Failed to construct `File`: Must pass both `parts` and `name` arguments.");
      const items = [arg0, arg2];
      const defaultResult1 = _callSuper.default(this, File, items);
      defaultResult1.data.name = name;
      return defaultResult1;
    }
  }
  _inherits.default(File, module_237);
  let items = [, ];
  const obj = {
    key: "name",
    get() {
      invariant(this.data.name != null, "Files must have a name set.");
      return this.data.name;
    }
  };
  items[0] = obj;
  const obj2 = {
    key: "lastModified",
    get() {
      return this.data.lastModified || 0;
    }
  };
  items[1] = obj2;
  return _createClass.default(File, items);
})(module_237.default);

export default closure_5;
