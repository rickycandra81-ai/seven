// Module ID: 584
// Function ID: 7033
// Name: SafeAreaProvider
// Dependencies: [38, 76, 114, 74, 585, 288]
// Exports: SafeAreaListener, SafeAreaProvider, useSafeArea, useSafeAreaFrame, withSafeAreaInsets

// Module 584 (SafeAreaProvider)
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import react2 from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import RNCSafeAreaProvider from "RNCSafeAreaProvider" /* 585 */;
import Fragment from "Fragment" /* 288 */;

function useParentSafeAreaInsets() {
  return react.useContext(context);
}
function useParentSafeAreaFrame() {
  return react.useContext(closure_9);
}
function useSafeAreaInsets() {
  context = react.useContext(context);
  if (context == null) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error(c11);
    throw error;
  } else {
    return context;
  }
}
let closure_0 = ["children", "initialMetrics", "initialSafeAreaInsets", "style"];
let closure_1 = ["onChange", "style", "children"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const react = _interopNamespace(react2);
let context = react.createContext(null);
const redux = react.createContext(null);
const StyleSheet = react_native.StyleSheet;
const styles = StyleSheet.create({ fill: { flex: 1 } });
let c11 = "No safe area value available. Make sure you are rendering `<SafeAreaProvider>` at the top of your app.";
const Consumer = context.Consumer;

export const SafeAreaInsetsContext = context;
export const SafeAreaFrameContext = closure_9;
export function SafeAreaProvider(initialMetrics) {
  let Dimensions;
  let Dimensions2;
  let children;
  let initialSafeAreaInsets;
  let items;
  let obj3;
  let style;
  const f7039 = (nativeEvent) => {
    ({ frame: closure_0, insets: closure_1 } = nativeEvent.nativeEvent);
    let tmp = closure_1((height) => {
      const tmp = styles;
      if (tmp) {
        return styles;
      }
      return height;
    });
    styles((bottom) => {
      const tmp = bottom;
      if (tmp) {
        if (closure_1.bottom === bottom.bottom) {
          if (closure_1.left === bottom.left) {
            if (closure_1.right === bottom.right) {
              if (closure_1.top === bottom.top) {
                return bottom;
              }
            }
          }
        }
      }
      return closure_1;
    });
  };
  initialMetrics = initialMetrics.initialMetrics;
  ({ children, initialSafeAreaInsets, style } = initialMetrics);
  const defaultResult = _objectWithoutProperties.default(initialMetrics, closure_0);
  const tmp2 = useParentSafeAreaInsets();
  let insets;
  const useState = react.useState;
  const tmp3 = useParentSafeAreaFrame();
  if (initialMetrics != null) {
    insets = initialMetrics.insets;
  }
  if (insets == null) {
    insets = initialSafeAreaInsets;
  }
  if (insets == null) {
    insets = tmp2;
  }
  if (insets == null) {
    insets = null;
  }
  const defaultResult1 = _slicedToArray.default(useState(insets), 2);
  const first = defaultResult1[0];
  closure_0 = defaultResult1[1];
  let frame;
  const useState2 = react.useState;
  if (initialMetrics != null) {
    frame = initialMetrics.frame;
  }
  if (frame == null) {
    frame = tmp3;
  }
  if (frame == null) {
    const point = { x: 0, y: 0, width: Dimensions.get("window").width, height: Dimensions2.get("window").height };
    Dimensions = react_native.Dimensions;
    Dimensions2 = react_native.Dimensions;
    frame = point;
  }
  const defaultResult2 = _slicedToArray.default(useState2(frame), 2);
  closure_1 = defaultResult2[1];
  const first1 = defaultResult2[0];
  const obj = { style: items, onInsetsChange: react.useCallback(f7039, []) };
  items = [closure_10.fill, style];
  const jsx = Fragment.jsx;
  const NativeSafeAreaProvider = RNCSafeAreaProvider.NativeSafeAreaProvider;
  const merged = Object.assign(defaultResult);
  let jsx2Result = null;
  if (first != null) {
    const obj2 = { value: first1, children: <context.Provider {...obj3} /> };
    const jsx2 = Fragment.jsx;
    const Provider = redux.Provider;
    obj3 = { value: first, children };
    jsx2Result = jsx2(Provider, obj2);
  }
  obj["children"] = jsx2Result;
  return <NativeSafeAreaProvider style={items} onInsetsChange={react.useCallback(f7039, [])} />;
}
export function SafeAreaListener(onChange) {
  let children;
  let style;
  onChange = onChange.onChange;
  ({ style, children } = onChange);
  let obj = {};
  const jsx = Fragment.jsx;
  const NativeSafeAreaProvider = RNCSafeAreaProvider.NativeSafeAreaProvider;
  const merged = Object.assign(_objectWithoutProperties.default(onChange, closure_1));
  const items = [closure_10.fill, style];
  obj["style"] = items;
  obj["onInsetsChange"] = function onInsetsChange(insets) {
    const obj = { insets: insets.nativeEvent.insets, frame: insets.nativeEvent.frame };
    onChange(obj);
  };
  obj["children"] = children;
  return <NativeSafeAreaProvider />;
}
export { useSafeAreaInsets };
export function useSafeAreaFrame() {
  context = react.useContext(closure_9);
  if (context == null) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error(c11);
    throw error;
  } else {
    return context;
  }
}
export function withSafeAreaInsets(arg0) {
  closure_0 = arg0;
  return react.forwardRef((defaultResult, arg1) => {
    const obj = {};
    const jsx = React.jsx;
    const tmp = useSafeAreaInsets();
    const merged = Object.assign(defaultResult);
    obj["insets"] = tmp;
    obj["ref"] = arg1;
    return <closure_0 />;
  });
}
export function useSafeArea() {
  return useSafeAreaInsets();
}
export const SafeAreaConsumer = Consumer;
export const SafeAreaContext = context;
