// Module ID: 367
// Function ID: 5336
// Name: get VirtualizedList
// Dependencies: [368, 369, 381, 379, 377, 374]

// Module 367 (get VirtualizedList)
const require = globalThis.__r;

const obj2 = { keyExtractor: require("elementsThatOverlapOffsets").keyExtractor };
Object.defineProperty(obj2, "VirtualizedList", { get: () => require("module_369").default, set: undefined });
Object.defineProperty(obj2, "VirtualizedSectionList", { get: () => require("module_381").default, set: undefined });
Object.defineProperty(obj2, "VirtualizedListContextResetter", { get: () => require("VirtualizedListContextResetter").VirtualizedListContextResetter, set: undefined });
Object.defineProperty(obj2, "ViewabilityHelper", { get: () => require("module_377").default, set: undefined });
Object.defineProperty(obj2, "FillRateHelper", { get: () => require("module_374").default, set: undefined });

export default obj2;
