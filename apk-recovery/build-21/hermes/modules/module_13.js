// Module ID: 13
// Function ID: 673
// Dependencies: [8, 9, 14, 19, 21]

// Module 13
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _mod21 from "module_21" /* 21 */;

let c1, closure_0, closure_1, defaultResult, defaultResult1, textDecoder, textEncoder;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const module_21 = _interopDefault(_mod21);
let closure_4 = ((module_21) => {
  class TextDecoderStream {
    constructor(arg0, arg1) {
      defaultResult = TextDecoderStream.default(this, closure_0);
      textDecoder = new TextDecoder(module_21, arg1);
      closure_0 = textDecoder;
      obj = {
        transform(arg0, enqueue) {
              try {
                const obj = { stream: true };
                const decodeResult = textDecoder.decode(arg0, obj);
                const tmp4 = decodeResult;
                if (tmp4) {
                  enqueue.enqueue(decodeResult);
                }
              } catch (tmp7) {
                enqueue.error(tmp7);
              }
            },
        flush(enqueue) {
              try {
                const decodeResult = textDecoder.decode();
                const tmp3 = decodeResult;
                if (tmp3) {
                  enqueue.enqueue(decodeResult);
                }
              } catch (tmp6) {
                enqueue.error(tmp6);
              }
            }
      };
      items = [];
      items[0] = obj;
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      defaultResult1.decoder = textDecoder;
      return defaultResult1;
    }
  }
  _inherits.default(TextDecoderStream, module_21);
  let obj = {
    key: "encoding",
    get() {
      return this.decoder.encoding;
    }
  };
  let items = [obj, , ];
  const obj2 = {
    key: "fatal",
    get() {
      return this.decoder.fatal;
    }
  };
  items[1] = obj2;
  const obj3 = {
    key: "ignoreBOM",
    get() {
      return this.decoder.ignoreBOM;
    }
  };
  items[2] = obj3;
  return _createClass.default(TextDecoderStream, items);
})(module_21.default(TransformStream));
let closure_5 = ((module_21) => {
  class TextEncoderStream {
    constructor() {
      defaultResult = TextEncoderStream.default(this, closure_0);
      textEncoder = new TextEncoder();
      closure_0 = textEncoder;
      obj = {
        transform(arg0, enqueue) {
              const StringResult = String(arg0);
              let sum = StringResult;
              if (closure_1 !== undefined) {
                sum = closure_1 + StringResult;
                closure_1 = undefined;
              }
              const diff = sum.length - 1;
              const charCodeAtResult = sum.charCodeAt(diff);
              let substr = sum;
              if (charCodeAtResult >= 55296) {
                substr = sum;
                if (charCodeAtResult < 56320) {
                  const _String = String;
                  closure_1 = String.fromCharCode(charCodeAtResult);
                  substr = sum.substring(0, diff);
                }
              }
              const encodeResult = textEncoder.encode(substr);
              if (encodeResult.length) {
                try {
                  enqueue.enqueue(encodeResult);
                } catch (tmp8) {
                  enqueue.error(tmp8);
                }
              }
            },
        flush(enqueue) {
              if (c1 !== undefined) {
                try {
                  enqueue.enqueue(textEncoder.encode(c1));
                  c1 = undefined;
                } catch (tmp5) {
                  c1 = undefined;
                  throw tmp5;
                }
              }
            }
      };
      items = [];
      items[0] = obj;
      defaultResult1 = closure_1_2.default(this, closure_0, items);
      defaultResult1.encoder = textEncoder;
      return defaultResult1;
    }
  }
  _inherits.default(TextEncoderStream, module_21);
  let obj = {
    key: "encoding",
    get() {
      return this.encoder.encoding;
    }
  };
  let items = [obj];
  return _createClass.default(TextEncoderStream, items);
})(module_21.default(TransformStream));
const TextDecoderStream_export = closure_4;
const TextEncoderStream_export = closure_5;

export { TextDecoderStream_export as TextDecoderStream };
export { TextEncoderStream_export as TextEncoderStream };
