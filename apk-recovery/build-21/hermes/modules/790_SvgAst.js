// Module ID: 790
// Function ID: 8822
// Name: SvgAst
// Dependencies: [67, 8, 9, 14, 19, 38, 114, 791, 792, 288]
// Exports: SvgUri

// Module 790 (SvgAst)
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import react from "react" /* 114 */;
import module_791 from "module_791" /* 791 */;
import module_792 from "module_792" /* 792 */;
import Fragment from "Fragment" /* 288 */;

let _null;

function missingTag() {
  return null;
}
class SvgAst {
  constructor(arg0) {
    let ast;
    let override;
    ({ ast, override } = arg0);
    if (ast) {
      const children = ast.children;
      const svg = module_792.tags.svg;
      const jsx = Fragment.jsx;
      const obj = {};
      const merged = Object.assign(ast.props);
      const merged1 = Object.assign(override);
      obj["children"] = children;
      return <svg />;
    } else {
      return null;
    }
  }
}
class SvgXml {
  constructor(onError) {
    let fallback;
    let override;
    let tmp;
    onError = onError.onError;
    if (onError === undefined) {
      onError = closure_10;
    }
    const xml = onError.xml;
    ({ override, fallback } = onError);
    try {
      const items = [tmp];
      let tmp6 = override;
      const jsx = Fragment.jsx;
      if (!override) {
        tmp6 = onError;
      }
      return <tmp5 ast={react.useMemo(() => {
        let tmp = null;
        if (xml !== null) {
          tmp = _parse(xml);
        }
        return tmp;
      }, items)} override={tmp6} />;
    } catch (tmp7) {
      onError(tmp7);
      let tmp10 = fallback;
      if (fallback == null) {
        tmp10 = null;
      }
      return tmp10;
    }
  }
}
function getStyle(str) {
  let num;
  let str2;
  const obj = {};
  const parts = str.split(";");
  const found = parts.filter((item) => item.trim());
  const length = found.length;
  for (let num = 0; num < length; num = num + 1) {
    let arr3 = found[num];
    if (arr3.length !== 0) {
      let parts1 = arr3.split(":");
      [str, str2] = parts1;
      let tmp4 = camelCase(str.trim());
      obj[tmp4] = str2.trim();
    }
  }
  return obj;
}
function astToReact(Tag, arg1) {
  let children;
  let props;
  if (typeof Tag === "object") {
    ({ props, children } = Tag);
    let _class;
    Tag = Tag.Tag;
    if (props != null) {
      _class = props.class;
    }
    if (_class) {
      props.className = props.class;
      delete props.class;
    }
    const jsx = Fragment.jsx;
    const obj = {};
    const merged = Object.assign(props);
    obj["children"] = children.map(astToReact);
    return <Tag key={arg1} />;
  } else {
    return Tag;
  }
}
function repeat(arg0, arg1) {
  let tmp3;
  let diff = tmp - 1;
  let str = "";
  let str2 = "";
  if (+arg1) {
    do {
      str = `${arg0}`;
      tmp3 = +diff;
      diff = tmp3 - 1;
      str2 = str;
    } while (tmp3);
  }
  return str2;
}
function locate(str, arg1) {
  const parts = str.split("\n");
  let diff = arg1;
  let num = 0;
  let tmp2 = arg1;
  let num2 = 0;
  if (0 < parts.length) {
    num2 = num;
    tmp2 = diff;
    while (diff >= parts[num].length) {
      diff = diff - length2;
      num = num + 1;
      tmp2 = diff;
      num2 = num;
      if (num >= length) {
        break;
      }
    }
  }
  const obj = /(^|\n).*$/;
  str = str.slice(0, arg1);
  const match = obj.exec(str.replace(/^\t+/, toSpaces));
  const obj2 = /.*(\n|$)/;
  const match1 = obj2.exec(str.slice(arg1));
  const obj3 = { line: num2, column: tmp2, snippet: "" + match && match[0] || "" + tmp7 + "\n" + repeat(" ", (match && match[0] || "").length) + "^" };
  return obj3;
}
function _parse(arg0, fn) {
  let _null2;
  let regex;
  let sum;
  let closure_0 = arg0;
  function error(c5) {
    const tmp = locate(closure_0, c6);
    error = new Error("" + c5 + " (" + tmp.line + ":" + tmp.column + "). If this is valid SVG, it's probably a bug. Please raise an issue\n\n" + tmp.snippet);
    throw error;
  }
  function metadata() {
    if (c6 + 1 < length) {
      if (closure_0[c6] !== "<") {
        const sum = c6 + 1;
        c6 = sum;
        while (sum + 1 < length) {
          if (closure_0[c6] !== "<") {
            continue;
          } else if (getUnquotedAttributeValue.test(closure_0[c6 + 1])) {
            break;
          } else if (getQuotedAttributeValue.test(closure_0.slice(c6, c6 + 4))) {
            break;
          }
          break;
        }
      }
    }
    return neutral();
  }
  function neutral() {
    let str = "";
    if (c6 < length) {
      str = "";
      if (closure_0[c6] !== "<") {
        const text = `${tmp3}`;
        const sum = c6 + 1;
        c6 = sum;
        str = text;
        while (sum < length) {
          str = text;
          if (closure_0[c6] === "<") {
            break;
          }
        }
      }
    }
    const obj = /\S/;
    if (obj.test(str)) {
      _null2.push(str);
    }
    if (closure_0[c6] === "<") {
      return openingTag;
    } else {
      return neutral;
    }
  }
  function openingTag() {
    let children;
    let obj3;
    if (closure_0[closure_6] === "?") {
      return neutral;
    } else {
      if (closure_0[closure_6] === "!") {
        const sum = closure_6 + 1;
        if (closure_0.slice(sum, closure_6 + 3) === "--") {
          return comment;
        } else {
          const sum1 = closure_6 + 8;
          if (closure_0.slice(sum, sum1) === "[CDATA[") {
            return cdata;
          } else {
            const obj = /doctype/i;
            if (obj.test(closure_0.slice(sum, sum1))) {
              return neutral;
            }
          }
        }
      }
      if (closure_0[closure_6] === "/") {
        return closingTag;
      } else {
        const tmp32 = getName();
        const obj2 = {};
        obj3 = { tag: tmp32, props: obj2, children: [], parent: obj3, Tag: neutral.tags[tmp32] || missingTag };
        const tmp2 = obj3;
        if (tmp2) {
          children.push(obj3);
        }
        getAttributes(obj2);
        const style = obj2.style;
        if (typeof style === "string") {
          obj3.styles = style;
          obj2.style = getStyle(style);
        }
        let flag = false;
        if (closure_0[closure_6] === "/") {
          closure_6 = closure_6 + 1;
          flag = true;
        }
        if (closure_0[closure_6] !== ">") {
          error("Expected >");
        }
        if (!flag) {
          children = obj3.children;
          closure_5.push(obj3);
        }
        return neutral;
      }
    }
  }
  function comment() {
    const index = closure_0.indexOf("-->", closure_6);
    if (!(~index)) {
      error("expected -->");
    }
    closure_6 = index + 2;
    return neutral;
  }
  function cdata() {
    const index = closure_0.indexOf("]]>", closure_6);
    if (!(~index)) {
      error("expected ]]>");
    }
    _null2.push(closure_0.slice(closure_6 + 7, index));
    closure_6 = index + 2;
    return neutral;
  }
  function closingTag() {
    let closure_2;
    const tmp = getName();
    if (!tmp) {
      error("Expected tag name");
    }
    const tmp4 = _null;
    if (tmp4) {
      if (tmp !== _null.tag) {
        const _HermesInternal = HermesInternal;
        error("Expected closing tag </" + tmp + "> to match opening tag <" + _null.tag + ">");
      }
    }
    allowSpaces();
    if (closure_0[c6] !== ">") {
      error("Expected >");
    }
    closure_5.pop();
    _null = tmp15;
    if (closure_5[closure_5.length - 1]) {
      const children = _null.children;
    }
    return neutral;
  }
  function getName() {
    let str = "";
    if (c6 < length) {
      let tmp4 = closure_0[c6];
      str = "";
      if (getUnquotedAttributeValue.test(tmp4)) {
        const text = `${tmp4}`;
        const sum = c6 + 1;
        c6 = sum;
        str = text;
        while (sum < length) {
          let tmp12 = closure_0[c6];
          tmp4 = tmp12;
          str = text;
          if (!getUnquotedAttributeValue.test(tmp12)) {
            break;
          }
        }
      }
    }
    return str;
  }
  function getAttributes(arg0) {
    let closure_6;
    if (closure_6 < length) {
      while (allowSpaces.test(closure_0[closure_6])) {
        let tmp5 = allowSpaces();
        let tmp7 = getName();
        if (tmp7) {
          let tmp9 = allowSpaces();
          let flag = true;
          if (closure_0[closure_6] === "=") {
            closure_6 = closure_6 + 1;
            let tmp14 = allowSpaces();
            let str = getAttributeValue();
            flag = str;
            if (tmp7 !== "id") {
              let _isNaN = isNaN;
              flag = str;
              if (!isNaN(+str)) {
                flag = str;
                if (str.trim() !== "") {
                  flag = +str;
                }
              }
            }
          }
          arg0[getAttributes(tmp7)] = flag;
        }
      }
    }
  }
  function getAttributeValue() {
    let tmp2;
    if (regex.test(closure_0[c6])) {
      tmp2 = getQuotedAttributeValue();
    } else {
      tmp2 = getUnquotedAttributeValue();
    }
    return tmp2;
  }
  function getUnquotedAttributeValue() {
    let str = "";
    while (closure_0[c6] !== " ") {
      if (tmp === ">") {
        break;
      } else if (tmp === "/") {
        break;
      } else {
        let text = `${tmp}`;
        let sum = c6 + 1;
        c6 = sum;
        str = text;
        if (sum < length) {
          continue;
        } else {
          return `${tmp}`;
        }
      }
    }
    return str;
  }
  function getQuotedAttributeValue() {
    const tmp = +closure_6;
    closure_6 = tmp + 1;
    let str = "";
    let str2 = "";
    if (closure_6 < length) {
      closure_6 = tmp5 + 1;
      while (closure_0[+closure_6] !== tmp2) {
        let flag = false;
        if (tmp6 === "\\") {
          flag = true;
        }
        let combined = tmp6;
        if (flag) {
          let _HermesInternal = HermesInternal;
          combined = "\\" + tmp6;
        }
        str = str + combined;
        str2 = str;
      }
      return str;
    }
    return str2;
  }
  function allowSpaces() {
    if (c6 < length) {
      if (allowSpaces.test(closure_0[c6])) {
        const sum = c6 + 1;
        c6 = sum;
        while (sum < length) {
          if (!allowSpaces.test(closure_0[c6])) {
            break;
          }
        }
      }
    }
  }
  const length = arg0.length;
  let c2 = null;
  let c3 = null;
  let closure_5 = [];
  let c6 = 0;
  let tmp = metadata;
  if (0 < length) {
    do {
      let tmp2 = metadata;
      if (!tmp2) {
        let errorResult = error("Unexpected character");
      }
      metadata = metadata();
      let tmp4 = c6;
      sum = c6 + 1;
      c6 = sum;
      tmp = metadata;
    } while (sum < length);
  }
  if (tmp !== neutral) {
    let str = "Unexpected end of input";
    error("Unexpected end of input");
  }
  let tmp7 = _inherits;
  if (tmp7) {
    let tmp8 = _inherits;
    let tmp9 = (fn ? fn(tmp8) : tmp8) || _inherits;
    let children = tmp9.children;
    let tmp10 = astToReact;
    tmp9.children = children.map(astToReact);
    return tmp9;
  } else {
    return null;
  }
}
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
let _slicedToArray = _interopDefault(_slicedToArray2);
let closure_10 = error.bind(console);
let closure_11 = ((Component) => {
  class SvgFromXml {
    constructor() {
      let num;
      _classCallCheck.default(this, SvgFromXml);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, SvgFromXml, items);
      defaultResult1.state = { ast: null };
      return defaultResult1;
    }
  }
  _inherits.default(SvgFromXml, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const parsed = this.parse(this.props.xml);
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(xml) {
      const self = this;
      xml = this.props.xml;
      if (xml !== xml.xml) {
        const parsed = self.parse(xml);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "parse",
    value: function parse(arg0) {
      let tmp3;
      const self = this;
      let onError = this.props.onError;
      if (onError === undefined) {
        onError = closure_1_10;
      }
      try {
        const obj = { ast: tmp3 };
        tmp3 = null;
        const setState = self.setState;
        if (arg0) {
          tmp3 = _parse(arg0);
        }
        setState(obj);
      } catch (tmp6) {
        const obj2 = {};
        const merged = Object.assign(tmp6);
        const _HermesInternal = HermesInternal;
        obj2["message"] = "[RNSVG] Couldn't parse SVG, reason: " + tmp6.message;
        tmp(obj2);
      }
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "render",
    value: function render() {
      const props = this.props;
      let override = props.override;
      const jsx = React.jsx;
      if (!override) {
        override = props;
      }
      return <tmp ast={this.state.ast} override={override} />;
    }
  };
  items[3] = entry3;
  return _createClass.default(SvgFromXml, items);
})(react.Component);
let closure_12 = ((Component) => {
  class SvgFromUri {
    constructor() {
      let num;
      _classCallCheck.default(this, SvgFromUri);
      const length = arguments.length;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const items = [...array];
      const defaultResult1 = _callSuper.default(this, SvgFromUri, items);
      defaultResult1.state = { xml: null };
      return defaultResult1;
    }
  }
  _inherits.default(SvgFromUri, Component);
  const entry = {
    key: "componentDidMount",
    value: function componentDidMount() {
      const response = this.fetch(this.props.uri);
    }
  };
  let items = [entry, , , ];
  const entry1 = {
    key: "componentDidUpdate",
    value: function componentDidUpdate(uri) {
      const self = this;
      uri = this.props.uri;
      if (uri !== uri.uri) {
        const response = self.fetch(uri);
      }
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "fetch",
    value: (() => {
      let closure_0 = SvgFromUri.default(async function(arg0) {
        let tmp2;
        const self = this;
        try {
          const obj = { xml: tmp2 };
          tmp2 = null;
          const setState = self.setState;
          if (arg0) {
            tmp2 = await closure_3_7.fetchText(arg0);
          }
          setState(obj);
        } catch (tmp6) {
          const _console = console;
          console.error(tmp6);
        }
      });
      return function fetch(arg0) {
        return closure_0(...arguments);
      };
    })()
  };
  items[2] = entry2;
  const entry3 = {
    key: "render",
    value: function render() {
      const props = this.props;
      return <closure_1_11 xml={this.state.xml} override={props} onError={props.onError} />;
    }
  };
  items[3] = entry3;
  return _createClass.default(SvgFromUri, items);
})(react.Component);
function upperCase(arg0, str) {
  return str.toUpperCase();
}
function camelCase(str) {
  return str.replace(/[:-]([a-z])/g, upperCase);
}
function toSpaces(arg0) {
  return repeat("  ", arg0.length);
}
const re16 = /[a-zA-Z0-9:_-]/;
const re17 = /<!--/;
const re18 = /[\s\t\r\n]/;
const re19 = /['"]/;
const SvgFromXml_export = closure_11;
const SvgFromUri_export = closure_12;

export { SvgAst };
export { SvgXml };
export function SvgUri(onError) {
  let closure_5;
  onError = onError.onError;
  if (onError === undefined) {
    onError = closure_10;
  }
  const uri = onError.uri;
  const onLoad = onError.onLoad;
  let fallback = onError.fallback;
  const defaultResult = _slicedToArray.default(react.useState(null), 2);
  let closure_3 = defaultResult[1];
  const first = defaultResult[0];
  const defaultResult1 = _slicedToArray.default(react.useState(false), 2);
  const first1 = defaultResult1[0];
  _slicedToArray = defaultResult1[1];
  const items = [onError, uri, onLoad];
  const effect = react.useEffect(() => {
    const tmp = uri;
    if (tmp) {
      const text = module_791.fetchText(uri);
      const nextPromise = text.then((result) => {
        closure_1_3(result);
        const tmp2 = first1;
        if (tmp2) {
          closure_1_5(false);
        }
        if (onLoad != null) {
          onLoad();
        }
      });
      nextPromise.catch((error) => {
        onError(error);
        closure_1_5(true);
      });
    } else {
      let tmp2 = closure_3;
      closure_3(null);
    }
  }, items);
  if (first1) {
    if (fallback == null) {
      fallback = null;
    }
    return fallback;
  } else {
    return <SvgXml xml={first} override={arg0} fallback={fallback} />;
  }
}
export { SvgFromXml_export as SvgFromXml };
export { SvgFromUri_export as SvgFromUri };
export { camelCase };
export { getStyle };
export { astToReact };
export const parse = _parse;
export const tags = module_792.tags;
