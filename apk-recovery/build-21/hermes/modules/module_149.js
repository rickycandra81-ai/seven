// Module ID: 149
// Function ID: 1920
// Dependencies: []

// Module 149
function isInternalBytecodeSourceUrl(match) {
  return match === "InternalBytecode.js";
}
function parseLine(str) {
  let obj5;
  const match = str.match(closure_0);
  if (match) {
    const obj2 = { type: "FRAME", functionName: match[1], location: obj5 };
    if (match[2] === "native") {
      obj5 = { type: "NATIVE" };
      const obj3 = { type: "NATIVE" };
    } else if (match[3] === "address at ") {
      let tmp8;
      const obj4 = {};
      if (isInternalBytecodeSourceUrl(match[4])) {
        obj4.type = "INTERNAL_BYTECODE";
        obj4.sourceUrl = match[4];
        const _Number6 = Number;
        obj4.line1Based = Number.parseInt(match[5], 10);
        const _Number7 = Number;
        obj4.virtualOffset0Based = Number.parseInt(match[6], 10);
        tmp8 = obj4;
      } else {
        obj4.type = "BYTECODE";
        obj4.sourceUrl = match[4];
        const _Number4 = Number;
        obj4.line1Based = Number.parseInt(match[5], 10);
        const _Number5 = Number;
        obj4.virtualOffset0Based = Number.parseInt(match[6], 10);
        tmp8 = obj4;
      }
      obj5 = tmp8;
    } else {
      obj5 = { type: "SOURCE", sourceUrl: match[4], line1Based: Number.parseInt(match[5], 10), column1Based: Number.parseInt(match[6], 10) };
      const _Number2 = Number;
      const _Number3 = Number;
    }
    return obj2;
  } else {
    const match1 = str.match(closure_1);
    if (match1) {
      const _Number = Number;
      const obj = { type: "SKIPPED", count: Number.parseInt(match1[1], 10) };
      return obj;
    }
  }
}
function parseHermesStack(str) {
  let tmp;
  const parts = str.split(/\n/);
  let items = [];
  let num = -1;
  let num2 = 0;
  let tmp2 = items;
  let num3 = -1;
  if (0 < parts.length) {
    do {
      let tmp3 = parts[num2];
      let tmp7 = tmp;
      let items1 = items;
      let tmp8 = num;
      if (tmp3) {
        let tmp10 = parseLine(tmp3);
        if (tmp10) {
          let arr = items.push(tmp10);
          items1 = items;
          tmp8 = num;
          tmp7 = tmp10;
        } else {
          items1 = items;
          tmp8 = num;
          tmp7 = tmp10;
          if (!regex.test(tmp3)) {
            items1 = [];
            tmp8 = num2;
            tmp7 = tmp10;
          }
        }
      }
      num2 = num2 + 1;
      items = items1;
      num = tmp8;
      tmp = tmp7;
      tmp2 = items1;
      num3 = tmp8;
    } while (num2 < parts.length);
  }
  const substr = parts.slice(0, num3 + 1);
  const obj = { message: substr.join("\n"), entries: tmp2 };
  return obj;
}
const re0 = /^ {4}at (.+?)(?: \((native)\)?| \((address at )?(.*?):(\d+):(\d+)\))$/;
const re1 = /^ {4}... skipping (\d+) frames$/;
const re2 = /^ {4}at .*$/;

export default parseHermesStack;
