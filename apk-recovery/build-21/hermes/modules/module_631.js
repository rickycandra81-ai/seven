// Module ID: 631
// Function ID: 7529
// Dependencies: [67, 104, 8, 9, 14, 19, 632, 633, 638]

// Module 631
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _superPropGet2 from "_superPropGet" /* 104 */;
import _mod632 from "module_632" /* 632 */;
import module_633 from "module_633" /* 633 */;
import module_638 from "module_638" /* 638 */;

let _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _superPropGet = _interopDefault(_superPropGet2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_632 = _interopDefault(_mod632);
let closure_8 = ((PathUtilities) => {
  class Paths {
    constructor() {
      _classCallCheck.default(this, Paths);
      return _callSuper.default(this, Paths, arguments);
    }
  }
  _inherits.default(Paths, PathUtilities);
  let obj = {
    key: "cache",
    get() {
      const tmp = new closure_1_10(module_632.default.cacheDirectory);
      return tmp;
    }
  };
  const items = [obj, , , , , , ];
  const obj2 = {
    key: "bundle",
    get() {
      const tmp = new closure_1_10(module_632.default.bundleDirectory);
      return tmp;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "document",
    get() {
      const tmp = new closure_1_10(module_632.default.documentDirectory);
      return tmp;
    }
  };
  items[2] = obj3;
  const obj4 = {
    key: "appleSharedContainers",
    get() {
      let prop = module_632.default.appleSharedContainers;
      if (prop == null) {
        prop = {};
      }
      const obj = {};
      for (const key10007 in prop) {
        if (!prop[key10007]) {
          continue;
        } else {
          let prototype = closure_1_10.prototype;
          let self = this;
          let self2 = this;
          let tmp2 = new closure_1_10(prop[key10007]);
          obj[key10007] = tmp2;
          continue;
        }
        continue;
      }
      return obj;
    }
  };
  items[3] = obj4;
  const obj5 = {
    key: "totalDiskSpace",
    get() {
      return module_632.default.totalDiskSpace;
    }
  };
  items[4] = obj5;
  const obj6 = {
    key: "availableDiskSpace",
    get() {
      return module_632.default.availableDiskSpace;
    }
  };
  items[5] = obj6;
  const entry = {
    key: "info",
    value: function info() {
      let num;
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const _default = module_632.default;
      return _default.info(array.join("/"));
    }
  };
  items[6] = entry;
  return _createClass.default(Paths, null, items);
})(module_633.PathUtilities);
const tmp7 = ((FileSystemFile) => {
  class File {
    constructor() {
      _classCallCheck.default(this, File);
      const items = [...arguments];
      const items1 = [];
      const _default = _callSuper.default;
      items1[0] = closure_1_8.join.apply(items);
      const _defaultResult = _default(this, File, items1);
      _defaultResult.validatePath();
      return _defaultResult;
    }
  }
  _inherits.default(File, FileSystemFile);
  let obj = {
    key: "parentDirectory",
    get() {
      const tmp = new closure_1_10(closure_1_8.dirname(this.uri));
      return tmp;
    }
  };
  let items = [obj, , , , , , , ];
  const obj2 = {
    key: "extension",
    get() {
      return closure_1_8.extname(this.uri);
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "name",
    get() {
      return closure_1_8.basename(this.uri);
    }
  };
  items[2] = obj3;
  const entry = {
    key: "readableStream",
    value: function readableStream() {
      const fileSystemReadableStreamSource = new module_638.FileSystemReadableStreamSource(_superPropGet.default(File, "open", this, 3)([]));
      const readableStream = new ReadableStream(fileSystemReadableStreamSource);
      return readableStream;
    }
  };
  items[3] = entry;
  const entry1 = {
    key: "writableStream",
    value: function writableStream() {
      const fileSystemWritableSink = new module_638.FileSystemWritableSink(_superPropGet.default(File, "open", this, 3)([]));
      const writableStream = new WritableStream(fileSystemWritableSink);
      return writableStream;
    }
  };
  items[4] = entry1;
  const entry2 = {
    key: "arrayBuffer",
    value: (() => {
      let closure_0 = File.default(async function() {
        const self = this;
        return await self.bytes().buffer;
      });
      return function arrayBuffer() {
        return closure_0(...arguments);
      };
    })()
  };
  items[5] = entry2;
  const entry3 = {
    key: "stream",
    value: function stream() {
      return this.readableStream();
    }
  };
  items[6] = entry3;
  const entry4 = {
    key: "slice",
    value: function slice(arg0, arg1, type) {
      const items = [];
      const bytesSyncResult = this.bytesSync();
      items[0] = bytesSyncResult.slice(arg0, arg1);
      const obj = { type };
      const blob = new Blob(items, obj);
      return blob;
    }
  };
  items[7] = entry4;
  return _createClass.default(File, items);
})(module_632.default.FileSystemFile);
let closure_9 = tmp7;
tmp7.downloadFileAsync = (() => {
  let closure_0;
  _asyncToGenerator = _asyncToGenerator.default(async (arg0, arg1, arg2) => {
    const _default = module_632.default;
    const tmp = await _default.downloadFileAsync(arg0, arg1, arg2);
    const tmp2 = new closure_2_9(tmp);
    return tmp2;
  });
  return function downloadFileAsync(arg0, arg1, arg2) {
    return closure_0(...arguments);
  };
})();
tmp7.pickFileAsync = (() => {
  let closure_0;
  _asyncToGenerator = _asyncToGenerator.default(async (arg0, arg1) => {
    const _default = module_632.default;
    const tmp = new closure_2_9(await _default.pickFileAsync(arg0, arg1).uri);
    return tmp;
  });
  return function(arg0, arg1) {
    return closure_0(...arguments);
  };
})();
const tmp8 = ((FileSystemDirectory) => {
  class Directory {
    constructor() {
      _classCallCheck.default(this, Directory);
      const items = [...arguments];
      const items1 = [];
      const _default = _callSuper.default;
      items1[0] = closure_1_8.join.apply(items);
      const _defaultResult = _default(this, Directory, items1);
      _defaultResult.validatePath();
      return _defaultResult;
    }
  }
  _inherits.default(Directory, FileSystemDirectory);
  let items = [, , , , ];
  const obj = {
    key: "parentDirectory",
    get() {
      const tmp = new Directory(closure_1_8.join(this.uri, ".."));
      return tmp;
    }
  };
  items[0] = obj;
  const entry = {
    key: "list",
    value: function list() {
      const arr = _superPropGet.default(Directory, "listAsRecords", this, 3)([]);
      return arr.map(function(uri) {
        let tmp3;
        uri = uri.uri;
        if (uri.isDirectory) {
          const prototype2 = Directory.prototype;
          const self3 = this;
          const self4 = this;
          tmp3 = new Directory(uri);
        } else {
          const prototype = closure_2_9.prototype;
          const self = this;
          const self2 = this;
          tmp3 = new closure_2_9(uri);
        }
        return tmp3;
      });
    }
  };
  items[1] = entry;
  const obj2 = {
    key: "name",
    get() {
      return closure_1_8.basename(this.uri);
    }
  };
  items[2] = obj2;
  const entry1 = {
    key: "createFile",
    value: function createFile(arg0, arg1) {
      const items = [arg0, arg1];
      const tmp = new closure_1_9(_superPropGet.default(Directory, "createFile", this, 3)(items).uri);
      return tmp;
    }
  };
  items[3] = entry1;
  const entry2 = {
    key: "createDirectory",
    value: function createDirectory(arg0) {
      const items = [arg0];
      const tmp = new Directory(_superPropGet.default(Directory, "createDirectory", this, 3)(items).uri);
      return tmp;
    }
  };
  items[4] = entry2;
  return _createClass.default(Directory, items);
})(module_632.default.FileSystemDirectory);
let closure_10 = tmp8;
tmp8.pickDirectoryAsync = (() => {
  let closure_0;
  _asyncToGenerator = _asyncToGenerator.default(async (arg0) => {
    const _default = module_632.default;
    const tmp = new closure_2_10(await _default.pickDirectoryAsync(arg0).uri);
    return tmp;
  });
  return function(arg0) {
    return closure_0(...arguments);
  };
})();
const Paths_export = closure_8;
const File_export = closure_9;
const Directory_export = closure_10;

export { Paths_export as Paths };
export { File_export as File };
export { Directory_export as Directory };
