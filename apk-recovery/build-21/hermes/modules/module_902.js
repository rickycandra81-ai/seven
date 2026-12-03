// Module ID: 902
// Function ID: 9850
// Dependencies: [9, 8, 14, 19, 523]

// Module 902
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod523 from "module_523" /* 523 */;

let array, defaultResult, defaultResult1, items, length;

const _createClass = _interopDefault(_createClass2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let closure_4 = ((NativeModule) => {
  class FileSystemShim {
    constructor() {
      defaultResult = closure_1_1.default(this, FileSystemShim);
      length = arguments.length;
      array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      items = [...array];
      defaultResult1 = closure_1_2.default(this, FileSystemShim, items);
      defaultResult1.documentDirectory = null;
      defaultResult1.cacheDirectory = null;
      defaultResult1.bundleDirectory = null;
      return defaultResult1;
    }
  }
  _inherits.default(FileSystemShim, NativeModule);
  return FileSystemShim.default(FileSystemShim);
})(_mod523.NativeModule);

export default closure_4;
