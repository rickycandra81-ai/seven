// Module ID: 621
// Function ID: 7438
// Dependencies: [38, 622, 623]

// Module 621
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _mod623 from "module_623" /* 623 */;
import module_622 from "convertErrors" /* 622 */;

const _slicedToArray = _interopDefault(_slicedToArray2);
const module_623 = _interopDefault(_mod623);
if (module_623.default) {
  let tmp6 = (() => {
    let _null;
    let closure_0 = [];
    let closure_1 = [];
    let c2 = null;
    let obj = {
      getItem(arg0, arg1) {
        closure_0 = arg0;
        closure_1 = arg1;
        const promise = new Promise((defaultResult, arg1) => {
          closure_1 = arg1;
          closure_1.checkValidInput(defaultResult);
          const items = [];
          const _default = c2.default;
          items[0] = defaultResult;
          _default.multiGet(items, (arg0, arg1) => {
            let tmp;
            if (arg1 != null) {
              const first = arg1[0];
              if (first != null) {
                tmp = first[1];
              }
            }
            let tmp3 = null;
            if (tmp) {
              tmp3 = arg1[0][1];
            }
            const convertErrorsResult = closure_1.convertErrors(arg0);
            if (closure_1 != null) {
              let first1;
              if (convertErrorsResult != null) {
                first1 = convertErrorsResult[0];
              }
              tmp5(first1, tmp3);
            }
            if (convertErrorsResult) {
              closure_1(convertErrorsResult[0]);
            } else {
              defaultResult(tmp3);
            }
          });
        });
        return promise;
      },
      setItem(arg0, arg1, arg2) {
        closure_0 = arg0;
        closure_1 = arg1;
        let closure_2 = arg2;
        const promise = new Promise((defaultResult, defaultResult2) => {
          defaultResult2.checkValidInput(defaultResult, defaultResult2);
          const items = [, ];
          const _default = c2.default;
          items[0] = defaultResult;
          items[1] = defaultResult2;
          const items1 = [items];
          _default.multiSet(items1, (arg0) => {
            const convertErrorsResult = defaultResult2.convertErrors(arg0);
            if (closure_1_2 != null) {
              let first;
              if (convertErrorsResult != null) {
                first = convertErrorsResult[0];
              }
              tmp2(first);
            }
            if (convertErrorsResult) {
              defaultResult2(convertErrorsResult[0]);
            } else {
              defaultResult();
            }
          });
        });
        return promise;
      },
      removeItem(arg0, arg1) {
        closure_0 = arg0;
        closure_1 = arg1;
        const promise = new Promise((defaultResult, arg1) => {
          closure_1 = arg1;
          closure_1.checkValidInput(defaultResult);
          const items = [];
          const _default = c2.default;
          items[0] = defaultResult;
          _default.multiRemove(items, (arg0) => {
            const convertErrorsResult = closure_1.convertErrors(arg0);
            if (closure_1 != null) {
              let first;
              if (convertErrorsResult != null) {
                first = convertErrorsResult[0];
              }
              tmp2(first);
            }
            if (convertErrorsResult) {
              closure_1(convertErrorsResult[0]);
            } else {
              defaultResult();
            }
          });
        });
        return promise;
      },
      mergeItem(arg0, arg1, arg2) {
        closure_0 = arg0;
        closure_1 = arg1;
        let closure_2 = arg2;
        const promise = new Promise((defaultResult, defaultResult2) => {
          defaultResult2.checkValidInput(defaultResult, defaultResult2);
          const items = [, ];
          const _default = c2.default;
          items[0] = defaultResult;
          items[1] = defaultResult2;
          const items1 = [items];
          _default.multiMerge(items1, (arg0) => {
            const convertErrorsResult = defaultResult2.convertErrors(arg0);
            if (closure_1_2 != null) {
              let first;
              if (convertErrorsResult != null) {
                first = convertErrorsResult[0];
              }
              tmp2(first);
            }
            if (convertErrorsResult) {
              defaultResult2(convertErrorsResult[0]);
            } else {
              defaultResult();
            }
          });
        });
        return promise;
      },
      clear(arg0) {
        closure_0 = arg0;
        const promise = new Promise((arg0, arg1) => {
          closure_0 = arg0;
          closure_1 = arg1;
          const _default = c2.default;
          _default.clear((message) => {
            const convertErrorResult = closure_1.convertError(message);
            if (closure_0 != null) {
              closure_0(convertErrorResult);
            }
            if (convertErrorResult) {
              closure_1(convertErrorResult);
            } else {
              closure_0();
            }
          });
        });
        return promise;
      },
      getAllKeys(arg0) {
        closure_0 = arg0;
        const promise = new Promise((arg0, arg1) => {
          closure_0 = arg0;
          closure_1 = arg1;
          const _default = c2.default;
          const allKeys = _default.getAllKeys((message, arg1) => {
            const convertErrorResult = closure_1.convertError(message);
            if (closure_0 != null) {
              closure_0(convertErrorResult, arg1);
            }
            if (arg1) {
              closure_0(arg1);
            } else {
              closure_1(convertErrorResult);
            }
          });
        });
        return promise;
      },
      flushGetRequests() {
        let length = [];
        closure_1 = [];
        const _default = _null.default;
        _default.multiGet(closure_1, (arg0, arr) => {
          let tmp4;
          length = {};
          if (arr != null) {
            const item = arr.forEach((item) => {
              const defaultResult = closure_0.default(item, 2);
              closure_0[defaultResult[0]] = defaultResult[1];
              return defaultResult[1];
            });
          }
          length = length.length;
          const convertErrorsResult = closure_1.convertErrors(arg0);
          let length1;
          if (convertErrorsResult != null) {
            length1 = convertErrorsResult.length;
          }
          let first = null;
          if (length1) {
            first = convertErrorsResult[0];
          }
          let num2 = 0;
          if (0 < length) {
            do {
              let tmp11;
              let tmp6 = length[num2];
              if (first) {
                let callback2 = tmp6.callback;
                if (callback2 != null) {
                  let callback2Result = callback2(convertErrorsResult);
                }
                let reject = tmp6.reject;
                tmp11 = tmp4;
                if (reject != null) {
                  let rejectResult = reject(first);
                  tmp11 = tmp4;
                }
              } else {
                let keys = tmp6.keys;
                let mapped = keys.map((item) => {
                  const items = [item, closure_0[item]];
                  return items;
                });
                let callback = tmp6.callback;
                if (callback != null) {
                  let callbackResult = callback(null, mapped);
                }
                let resolve = tmp6.resolve;
                tmp11 = mapped;
                if (resolve != null) {
                  let resolveResult = resolve(mapped);
                  tmp11 = mapped;
                }
              }
              num2 = num2 + 1;
              tmp4 = tmp11;
            } while (num2 < length);
          }
        });
      },
      multiGet(items, callback) {
        let immediate;
        const tmp = immediate;
        if (!tmp) {
          const _setImmediate = setImmediate;
          immediate = setImmediate(() => {
            c2 = null;
            closure_2_3.flushGetRequests();
          });
        }
        const obj = { keys: items, callback, keyIndex: closure_1.length };
        const promise = new Promise((resolve, reject) => {
          obj.resolve = resolve;
          obj.reject = reject;
        });
        obj.push(obj);
        const item = items.forEach((item) => {
          if (closure_1_1.indexOf(item) === -1) {
            closure_1_1.push(item);
          }
        });
        return promise;
      },
      multiSet(items1, fn) {
        closure_1 = fn;
        closure_1.checkValidArgs(items1, fn);
        const promise = new Promise((items1, arg1) => {
          closure_1 = arg1;
          const item = items1.forEach((item) => {
            const defaultResult = items1.default(item, 2);
            closure_1.checkValidInput(defaultResult[0], defaultResult[1]);
          });
          const _default = c2.default;
          _default.multiSet(items1, (arg0) => {
            const convertErrorsResult = closure_1.convertErrors(arg0);
            if (closure_1 != null) {
              closure_1(convertErrorsResult);
            }
            if (convertErrorsResult) {
              closure_1(convertErrorsResult);
            } else {
              items1();
            }
          });
        });
        return promise;
      },
      multiRemove(items, arg1) {
        closure_1 = arg1;
        const promise = new Promise((items, arg1) => {
          closure_1 = arg1;
          const item = items.forEach((item) => closure_1.checkValidInput(item));
          const _default = c2.default;
          _default.multiRemove(items, (arg0) => {
            const convertErrorsResult = closure_1.convertErrors(arg0);
            if (closure_1 != null) {
              closure_1(convertErrorsResult);
            }
            if (convertErrorsResult) {
              closure_1(convertErrorsResult);
            } else {
              items();
            }
          });
        });
        return promise;
      },
      multiMerge(items1, arg1) {
        closure_0 = items1;
        closure_1 = arg1;
        const promise = new Promise((items1, arg1) => {
          closure_1 = arg1;
          const _default = c2.default;
          _default.multiMerge(items1, (arg0) => {
            const convertErrorsResult = closure_1.convertErrors(arg0);
            if (closure_1 != null) {
              closure_1(convertErrorsResult);
            }
            if (convertErrorsResult) {
              closure_1(convertErrorsResult);
            } else {
              items1();
            }
          });
        });
        return promise;
      }
    };
    return obj;
  })();
  let closure_3 = tmp6;
  let closure_4 = tmp6;
} else {
  const _Error = Error;
  const self = this;
  const self2 = this;
  const error = new Error("[@RNC/AsyncStorage]: NativeModule: AsyncStorage is null.\n\nTo fix this issue try these steps:\n\n  \u2022 Uninstall, rebuild and restart the app.\n\n  \u2022 Run the packager with `--reset-cache` flag.\n\n  \u2022 If you are using CocoaPods on iOS, run `pod install` in the `ios` directory, then rebuild and re-run the app.\n\n  \u2022 Make sure your project's `package.json` depends on `@react-native-async-storage/async-storage`, even if you only depend on it indirectly through other dependencies. CLI only autolinks native modules found in your `package.json`.\n\n  \u2022 If this happens while testing with Jest, check out how to integrate AsyncStorage here: https://react-native-async-storage.github.io/async-storage/docs/advanced/jest\n\nIf none of these fix the issue, please open an issue on the GitHub repository: https://github.com/react-native-async-storage/async-storage/issues\n");
  let tmp5 = error;
  throw error;
}

export default closure_4;
