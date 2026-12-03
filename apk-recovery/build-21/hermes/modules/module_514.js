// Module ID: 514
// Function ID: 6641
// Dependencies: [319, 114]

// Module 514
import get_FlatList_mod from "get FlatList" /* 319 */;
import react from "react" /* 114 */;

let tmp4;
function useAnimatedValue(arg0, arg1) {
  const ref = react.useRef(null);
  if (ref.current == null) {
    const Value = get_FlatList.default.Value;
    const prototype = Value.prototype;
    const self = this;
    const self2 = this;
    const value = new Value(arg0, arg1);
    ref.current = value;
  }
  return ref.current;
}
let get_FlatList = get_FlatList_mod;
if (!get_FlatList) {
  tmp4 = { default: get_FlatList };
  const obj2 = { default: get_FlatList };
} else {
  tmp4 = get_FlatList;
}
get_FlatList = tmp4;

export default useAnimatedValue;
