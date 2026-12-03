// Module ID: 545
// Function ID: 6791
// Dependencies: [67, 76, 38, 114]
// Exports: createPermissionHook

// Module 545
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react from "react" /* 114 */;

function usePermission(getMethod, arg1) {
  let closure_1;
  let flag;
  let flag2;
  let tmp2;
  let obj = arg1;
  _asyncToGenerator = flag2.useRef(true);
  [tmp2, _objectWithoutProperties] = flag.default(flag2.useState(null), 2);
  flag.default(flag2.useState(null), 2);
  if (!arg1) {
    obj = {};
  }
  const get = obj.get;
  flag = true;
  if (get !== undefined) {
    flag = get;
  }
  const request = obj.request;
  flag2 = false;
  if (request !== undefined) {
    flag2 = request;
  }
  let closure_5 = _objectWithoutProperties.default(obj, getMethod);
  const items = [getMethod.getMethod];
  const callback = flag2.useCallback(_asyncToGenerator.default(async () => {
    if (Object.keys(closure_1_5).length > 0) {
      const tmp7 = await closure_1_0.getMethod(closure_1_5);
      if (ref.current) {
        _objectWithoutProperties(tmp7);
      }
      return tmp7;
    } else {
      const tmp2 = await closure_1_0.getMethod();
      return tmp2;
    }
  }), items);
  const items1 = [getMethod.requestMethod];
  const callback1 = flag2.useCallback(_asyncToGenerator.default(async () => {
    if (Object.keys(closure_1_5).length > 0) {
      const tmp7 = await closure_1_0.requestMethod(closure_1_5);
      if (ref.current) {
        _objectWithoutProperties(tmp7);
      }
      return tmp7;
    } else {
      const tmp2 = await closure_1_0.requestMethod();
      return tmp2;
    }
  }), items1);
  const items2 = [flag, flag2, callback1, callback];
  const effect = flag2.useEffect(function runMethods() {
    const tmp = flag2;
    if (tmp) {
      callback1();
    }
    const tmp4 = flag2;
    if (!tmp4) {
      const tmp5 = flag;
      if (tmp5) {
        callback();
      }
    }
  }, items2);
  const effect1 = flag2.useEffect(function didMount() {
    closure_1.current = true;
    return () => {
      closure_1_1.current = false;
    };
  }, []);
  const items3 = [tmp2, callback1, callback];
  return items3;
}
let closure_0 = ["get", "request"];
let _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _slicedToArray = _interopDefault(_slicedToArray2);

export function createPermissionHook(arg0) {
  closure_0 = arg0;
  return (arg0) => usePermission(closure_0, arg0);
}
