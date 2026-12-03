// Module ID: 61
// Function ID: 1189
// Name: deserialize
// Dependencies: [62, 64]

// Module 61 (deserialize)
import _mod62 from "module_62" /* 62 */;
import serialize2 from "serialize" /* 64 */;

const deserialize = _mod62.deserialize;
const serialize = serialize2.serialize;
Object.defineProperty(exports, "__esModule", { value: true }).default = typeof structuredClone === "function" ? ((arg0, arg1) => {
  let structuredCloneResult;
  const tmp = arg1;
  if (!tmp) {
    const _structuredClone = structuredClone;
    structuredCloneResult = structuredClone(arg0);
  } else {
    structuredCloneResult = deserialize(serialize(arg0, arg1));
  }
  return structuredCloneResult;
}) : ((arg0, arg1) => deserialize(serialize(arg0, arg1)));

export { deserialize };
export { serialize };
