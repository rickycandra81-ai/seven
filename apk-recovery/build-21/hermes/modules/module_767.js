// Module ID: 767
// Function ID: 8593
// Dependencies: [38, 114, 768]

// Module 767
import _slicedToArray_mod from "_slicedToArray" /* 38 */;
import react from "react" /* 114 */;
import module_768 from "module_768" /* 768 */;

let closure_0;

let tmp5;
function useLastNotificationResponse() {
  const defaultResult = _slicedToArray.default(react.useState(undefined), 2);
  _slicedToArray = defaultResult[1];
  const first = defaultResult[0];
  const layoutEffect = react.useLayoutEffect(() => {
    const lastNotificationResponse = module_768.getLastNotificationResponse();
    lastNotificationResponse((arg0) => determineNextResponse(arg0, closure_0));
    let closure_1 = module_768.addNotificationResponseReceivedListener((arg0) => {
      closure_0 = arg0;
      return closure_0((arg0) => determineNextResponse(arg0, closure_0));
    });
    let closure_2 = module_768.addNotificationResponseClearedListener(() => {
      closure_0(null);
    });
    return () => {
      closure_1.remove();
      closure_2.remove();
    };
  }, []);
  return first;
}
let _slicedToArray = _slicedToArray_mod;
if (!_slicedToArray) {
  tmp5 = { default: _slicedToArray };
  const obj3 = { default: _slicedToArray };
} else {
  tmp5 = _slicedToArray;
}
_slicedToArray = tmp5;
function determineNextResponse(arg0, notification) {
  let tmp = arg0;
  const tmp2 = notification;
  if (tmp2) {
    if (tmp) {
      if (tmp.notification.request.identifier !== notification.notification.request.identifier) {
        tmp = notification;
      }
      return tmp;
    } else {
      return notification;
    }
  } else {
    return null;
  }
}

export default useLastNotificationResponse;
export { determineNextResponse };
