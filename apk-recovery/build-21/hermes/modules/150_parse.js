// Module ID: 150
// Function ID: 1925
// Name: parse
// Dependencies: []
// Exports: parse

// Module 150 (parse)
function parseChrome(arg0) {
  let items1;
  let tmp10;
  let tmp8;
  let tmp9;
  const match = regex.exec(arg0);
  if (match) {
    let tmp3 = match[2];
    if (tmp3) {
      const arr = match[2];
      tmp3 = arr.indexOf("native") === 0;
    }
    let tmp4 = match[2];
    if (tmp4) {
      const arr2 = match[2];
      tmp4 = arr2.indexOf("eval") === 0;
    }
    const match1 = regex2.exec(match[2]);
    if (tmp4) {
      if (match1 != null) {
        match[2] = match1[1];
        match[3] = match1[2];
        match[4] = match1[3];
      }
    }
    const obj = { file: tmp8, methodName: match[1] || c0, arguments: items1, lineNumber: tmp9, column: tmp10 };
    tmp8 = null;
    if (!tmp3) {
      tmp8 = match[2];
    }
    if (tmp3) {
      const items = [match[2]];
      items1 = items;
    } else {
      items1 = [];
    }
    tmp9 = null;
    if (match[3]) {
      tmp9 = +match[3];
    }
    tmp10 = null;
    if (match[4]) {
      tmp10 = +match[4];
    }
    return obj;
  } else {
    return null;
  }
}
function parseWinjs(arg0) {
  let tmp3;
  const match = regex3.exec(arg0);
  if (match) {
    const obj = { file: match[2], methodName: match[1] || c0, arguments: [], lineNumber: +match[3], column: tmp3 };
    tmp3 = null;
    if (match[4]) {
      tmp3 = +match[4];
    }
    return obj;
  } else {
    return null;
  }
}
function parseGecko(arg0) {
  let parts;
  let tmp7;
  let tmp8;
  const match = regex4.exec(arg0);
  if (match) {
    let tmp3 = match[3];
    if (tmp3) {
      const arr = match[3];
      tmp3 = arr.indexOf(" > eval") > -1;
    }
    const match1 = regex5.exec(match[3]);
    if (tmp3) {
      if (match1 != null) {
        match[3] = match1[1];
        match[4] = match1[2];
        match[5] = null;
      }
    }
    const obj = { file: match[3], methodName: match[1] || c0, arguments: parts, lineNumber: tmp7, column: tmp8 };
    if (match[2]) {
      const str2 = match[2];
      parts = str2.split(",");
    } else {
      parts = [];
    }
    tmp7 = null;
    if (match[4]) {
      tmp7 = +match[4];
    }
    tmp8 = null;
    if (match[5]) {
      tmp8 = +match[5];
    }
    return obj;
  } else {
    return null;
  }
}
function parseJSC(arg0) {
  let tmp3;
  const match = regex6.exec(arg0);
  if (match) {
    const obj = { file: match[3], methodName: match[1] || c0, arguments: [], lineNumber: +match[4], column: tmp3 };
    tmp3 = null;
    if (match[5]) {
      tmp3 = +match[5];
    }
    return obj;
  } else {
    return null;
  }
}
function parseNode(arg0) {
  let tmp3;
  const match = regex7.exec(arg0);
  if (match) {
    const obj = { file: match[2], methodName: match[1] || c0, arguments: [], lineNumber: +match[3], column: tmp3 };
    tmp3 = null;
    if (match[4]) {
      tmp3 = +match[4];
    }
    return obj;
  } else {
    return null;
  }
}
let c0 = "<unknown>";
const re1 = /^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|rsc|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
const re2 = /\((\S*)(?::(\d+))(?::(\d+))\)/;
const re3 = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|rsc|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i;
const re4 = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|rsc|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i;
const re5 = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
const re6 = /^\s*(?:([^@]*)(?:\((.*?)\))?@)?(\S.*?):(\d+)(?::(\d+))?\s*$/i;
const re7 = /^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i;

export function parse(str) {
  const parts = str.split("\n");
  return parts.reduce((arr, item) => {
    const tmp = parseChrome(item) || parseWinjs(item) || parseGecko(item) || parseNode(item) || parseJSC(item);
    if (tmp) {
      arr.push(tmp);
    }
    return arr;
  }, []);
}
