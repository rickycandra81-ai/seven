// Module ID: 320
// Function ID: 4561
// Dependencies: [89, 321, 364, 365, 383, 393, 420, 422, 423]

// Module 320
import get_Version from "get Version" /* 89 */;
import _mod321 from "module_321" /* 321 */;
import _mod364 from "module_364" /* 364 */;

const require = globalThis.__r;

const get_Version2 = _interopDefault(get_Version);
const module_321 = _interopDefault(_mod321);
const obj2 = {};
const tmp5 = get_Version2.default.isDisableAnimations ? _mod364 : module_321.default;
Object.defineProperty(obj2, "FlatList", { get: () => require("module_365").default, set: undefined });
Object.defineProperty(obj2, "Image", { get: () => require("module_383").default, set: undefined });
Object.defineProperty(obj2, "ScrollView", { get: () => require("module_393").default, set: undefined });
Object.defineProperty(obj2, "SectionList", { get: () => require("module_420").default, set: undefined });
Object.defineProperty(obj2, "Text", { get: () => require("module_422").default, set: undefined });
Object.defineProperty(obj2, "View", { get: () => require("module_423").default, set: undefined });
const merged = Object.assign(tmp5);

export default obj2;
