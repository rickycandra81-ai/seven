// Module ID: 379
// Function ID: 5578
// Name: VirtualizedListContextResetter
// Dependencies: [114, 288]
// Exports: VirtualizedListCellContextProvider, VirtualizedListContextProvider, VirtualizedListContextResetter

// Module 379 (VirtualizedListContextResetter)
import react_mod from "react" /* 114 */;
import Fragment from "Fragment" /* 288 */;

let react = react_mod;
const redux = react.createContext(null);

export const VirtualizedListContext = closure_2;
export function VirtualizedListContextResetter(children) {
  return <redux.Provider value={null}>{arg0.children}</redux.Provider>;
}
export function VirtualizedListContextProvider(children) {
  const value = children.value;
  react = value;
  const items = [, , , , ];
  ({ getScrollMetrics: arr[0], horizontal: arr[1], getOutermostParentListRef: arr[2], registerAsNestedChild: arr[3], unregisterAsNestedChild: arr[4] } = value);
  return <redux.Provider value={react.useMemo(() => ({ cellKey: null, getScrollMetrics: value.getScrollMetrics, horizontal: value.horizontal, getOutermostParentListRef: value.getOutermostParentListRef, registerAsNestedChild: value.registerAsNestedChild, unregisterAsNestedChild: value.unregisterAsNestedChild }), items)}>{arg0.children}</redux.Provider>;
}
export function VirtualizedListCellContextProvider(cellKey) {
  cellKey = cellKey.cellKey;
  const children = cellKey.children;
  const context = cellKey.useContext(redux);
  const items = [context, cellKey];
  return <redux.Provider value={cellKey.useMemo(() => {
    let tmp = null;
    if (context != null) {
      const obj = {};
      const merged = Object.assign(context);
      obj["cellKey"] = cellKey;
      tmp = obj;
    }
    return tmp;
  }, items)}>{children}</redux.Provider>;
}
