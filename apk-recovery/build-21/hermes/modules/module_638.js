// Module ID: 638
// Function ID: 7621
// Dependencies: [8, 9]

// Module 638
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_2 = (() => {
  class FileSystemReadableStreamSource {
    constructor(handle) {
      FileSystemReadableStreamSource.default(this, FileSystemReadableStreamSource);
      this.size = 1024;
      this.type = "bytes";
      this.handle = handle;
    }
  }
  const entry = {
    key: "cancel",
    value: function cancel() {
      const handle = this.handle;
      handle.close();
    }
  };
  const items = [entry, ];
  const entry1 = {
    key: "pull",
    value: function pull(byobRequest) {
      const self = this;
      byobRequest = byobRequest.byobRequest;
      let view;
      if (byobRequest != null) {
        view = byobRequest.view;
      }
      const handle = self.handle;
      const readBytes = handle.readBytes;
      if (view) {
        const bytes = readBytes(view.byteLength - view.byteOffset);
        if (bytes.length === 0) {
          byobRequest.close();
          const byobRequest3 = byobRequest.byobRequest;
          byobRequest3.respond(0);
        } else {
          const _Uint8Array2 = Uint8Array;
          if (view instanceof Uint8Array) {
            const result = view.set(bytes, view.byteOffset);
          } else {
            let num3;
            const _Uint8Array = Uint8Array;
            const self2 = this;
            const self3 = this;
            const uint8Array = new Uint8Array(view.buffer);
            for (let num3 = 0; num3 < bytes.length; num3 = num3 + 1) {
              let num4 = view.byteOffset;
              if (num4 == null) {
                num4 = 0;
              }
              uint8Array[num3 + num4] = bytes[num3];
            }
          }
          const byobRequest2 = byobRequest.byobRequest;
          byobRequest2.respond(bytes.length);
        }
      } else {
        const bytes1 = readBytes(self.size);
        if (bytes1.length === 0) {
          byobRequest.close();
        } else {
          byobRequest.enqueue(bytes1);
        }
      }
    }
  };
  items[1] = entry1;
  return _createClass.default(FileSystemReadableStreamSource, items);
})();
let closure_3 = (() => {
  class FileSystemWritableSink {
    constructor(handle) {
      FileSystemWritableSink.default(this, FileSystemWritableSink);
      this.handle = handle;
    }
  }
  const entry = {
    key: "abort",
    value: function abort() {
      this.close();
    }
  };
  const items = [entry, , ];
  const entry1 = {
    key: "close",
    value: function close() {
      const handle = this.handle;
      handle.close();
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "write",
    value: function write(arg0) {
      const handle = this.handle;
      handle.writeBytes(arg0);
    }
  };
  items[2] = entry2;
  return _createClass.default(FileSystemWritableSink, items);
})();
const FileSystemReadableStreamSource_export = closure_2;
const FileSystemWritableSink_export = closure_3;

export { FileSystemReadableStreamSource_export as FileSystemReadableStreamSource };
export { FileSystemWritableSink_export as FileSystemWritableSink };
