// Module ID: 284
// Function ID: 3848
// Dependencies: [239, 114]
// Exports: usePerformanceLogger

// Module 284
import module_239 from "module_239" /* 239 */;
import react from "react" /* 114 */;

let tmp4;
if (!module_239) {
  tmp4 = { default: module_239 };
  const obj2 = { default: module_239 };
} else {
  tmp4 = module_239;
}
const context = react.createContext(tmp4.default);

export default context;
export function usePerformanceLogger() {
  return react.useContext(context);
}
