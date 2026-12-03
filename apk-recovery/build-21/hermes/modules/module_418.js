// Module ID: 418
// Function ID: 5896
// Dependencies: [38, 76, 319, 353, 78, 89, 356, 114, 288]

// Module 418
import _slicedToArray2 from "_slicedToArray" /* 38 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod78 from "module_78" /* 78 */;
import get_FlatList from "get FlatList" /* 319 */;
import _mod356 from "module_356" /* 356 */;
import module_353 from "module_353" /* 353 */;
import get_Version from "get Version" /* 89 */;
import react_mod from "react" /* 114 */;
import Fragment_mod from "Fragment" /* 288 */;

let closure_1, value;

let closure_0 = ["ref"];
const _slicedToArray = _interopDefault(_slicedToArray2);
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const get_FlatList2 = _interopDefault(get_FlatList);
const module_78 = _interopDefault(_mod78);
const module_356 = _interopDefault(_mod356);
let react = react_mod;
let closure_7 = _interopNamespace(react);
let Fragment = Fragment_mod;
let _default = module_78.default;
let closure_9 = _default.create({ header: { zIndex: 10 }, fill: { flex: 1 } });
function ScrollViewStickyHeader(ref) {
  let closure_6;
  let closure_8;
  let defaultResult;
  let items3;
  let obj2;
  let scrollViewHeight;
  ref = ref.ref;
  defaultResult = scrollViewHeight.default(ref, defaultResult);
  const inverted = defaultResult.inverted;
  scrollViewHeight = defaultResult.scrollViewHeight;
  const hiddenOnScroll = defaultResult.hiddenOnScroll;
  const scrollAnimatedValue = defaultResult.scrollAnimatedValue;
  const nextHeaderLayoutY = defaultResult.nextHeaderLayoutY;
  const defaultResult1 = inverted.default(react.useState(false), 2);
  const first = defaultResult1[0];
  react = defaultResult1[1];
  const defaultResult2 = inverted.default(react.useState(0), 2);
  const first1 = defaultResult2[0];
  Fragment = defaultResult2[1];
  const defaultResult3 = inverted.default(react.useState(0), 2);
  const first2 = defaultResult3[0];
  let closure_10 = defaultResult3[1];
  const defaultResult4 = inverted.default(react.useState(null), 2);
  const first3 = defaultResult4[0];
  let closure_12 = defaultResult4[1];
  const defaultResult5 = inverted.default(react.useState(nextHeaderLayoutY), 2);
  const first4 = defaultResult5[0];
  const setNextHeaderY = defaultResult5[1];
  const defaultResult6 = inverted.default(react.useState(false), 2);
  const first5 = defaultResult6[0];
  let closure_16 = defaultResult6[1];
  let items = [scrollAnimatedValue, first2, first1, hiddenOnScroll];
  const defaultResult7 = first.default(react.useCallback((nativeScrollRef) => {
    if (nativeScrollRef != null) {
      nativeScrollRef.setNextHeaderY = setNextHeaderY;
      closure_16(scrollAnimatedValue.isPublicInstance(nativeScrollRef));
    }
  }, []), ref);
  const memo = react.useMemo(() => {
    let items;
    let items1;
    let diffClampResult = null;
    if (hiddenOnScroll === true) {
      const obj = { extrapolateLeft: "clamp", inputRange: items, outputRange: [0, 1] };
      items = [first1, first1 + 1];
      const diffClamp = hiddenOnScroll.default.diffClamp;
      const obj2 = { inputRange: [0, 1], outputRange: items1 };
      items1 = [0, -1];
      const _default = hiddenOnScroll.default;
      const interpolateResult = scrollAnimatedValue.interpolate(obj);
      diffClampResult = diffClamp(interpolateResult.interpolate(obj2), -first2, 0);
    }
    return diffClampResult;
  }, items);
  const defaultResult8 = inverted.default(react.useState(() => {
    const items = [-1, 0];
    const interpolateResult = scrollAnimatedValue.interpolate({ inputRange: items, outputRange: [0, 0] });
    if (memo != null) {
      const _default = hiddenOnScroll.default;
      return _default.add(interpolateResult, memo);
    } else {
      return interpolateResult;
    }
  }), 2);
  let closure_18 = defaultResult8[1];
  const first6 = defaultResult8[0];
  ref = react.useRef(true);
  const ref2 = react.useRef(null);
  let items1 = [first3];
  const effect = react.useEffect(() => {
    if (first3 !== 0) {
      if (first3 != null) {
        closure_19.current = false;
      }
    }
  }, items1);
  const callback = react.useCallback((value) => {
    value = value.value;
    if (value === 0) {
      if (!ref.current) {
        ref.current = true;
      }
    }
    if (ref2.current != null) {
      const _clearTimeout = clearTimeout;
      clearTimeout(ref2.current);
    }
    ref2.current = setTimeout(() => closure_1_12(closure_0), 15);
  }, []);
  const items2 = [first4, first, first2, first1, scrollViewHeight, scrollAnimatedValue, inverted, memo, callback, first5];
  const effect1 = react.useEffect(() => {
    const items = [-1, 0];
    const items1 = [0, 0];
    let tmp = first;
    if (tmp) {
      if (closure_1 === true) {
        if (scrollViewHeight != null) {
          const diff = first1 + first2 - scrollViewHeight;
          if (diff > 0) {
            items.push(diff);
            items1.push(0);
            items.push(diff + 1);
            items1.push(1);
            const diff1 = (first4 || 0) - first2 - scrollViewHeight;
            if (diff1 > diff) {
              items.push(diff1, diff1 + 1);
              items1.push(diff1 - diff, diff1 - diff);
            }
          }
        }
      } else {
        items.push(first1);
        items1.push(0);
        const diff2 = (first4 || 0) - first2;
        const tmp3 = first4 || 0;
        if (diff2 >= first1) {
          items.push(diff2, diff2 + 1);
          items1.push(diff2 - first1, diff2 - first1);
        } else {
          items.push(first1 + 1);
          items1.push(1);
        }
      }
    }
    const interpolateResult = scrollAnimatedValue.interpolate({ inputRange: items, outputRange: items1 });
    let addResult = interpolateResult;
    let obj = interpolateResult;
    if (memo != null) {
      const _default = hiddenOnScroll.default;
      addResult = _default.add(interpolateResult, memo);
      obj = addResult;
    }
    const tmp29 = first5;
    if (tmp29) {
      closure_1 = obj.addListener(callback);
    }
    closure_18(obj);
    return () => {
      const tmp = closure_1;
      if (tmp) {
        addResult.removeListener(closure_1);
      }
      if (ref.current != null) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
      }
    };
  }, items2);
  let Children = first1.Children;
  let onlyResult = Children.only(defaultResult.children);
  let tmp22 = null;
  if (first5) {
    tmp22 = null;
    if (first3 != null) {
      let obj = { style: obj2 };
      obj2 = { transform: items3 };
      items3 = [{ translateY: first3 }];
      tmp22 = obj;
      const obj3 = { translateY: first3 };
    }
  }
  const items4 = [onlyResult.props.style, first2.header, ];
  const items5 = [{ translateY: first6 }];
  items4[2] = { transform: items5 };
  const jsx = Fragment.jsx;
  const View = hiddenOnScroll.default.View;
  const obj5 = { style: first2.fill, onLayout: undefined };
  return <View collapsable={false} nativeID={defaultResult.nativeID} onLayout={function _onLayout(nativeEvent) {
    closure_8(nativeEvent.nativeEvent.layout.y);
    closure_10(nativeEvent.nativeEvent.layout.height);
    closure_6(true);
    defaultResult.onLayout(nativeEvent);
    const Children = first1.Children;
    const onlyResult = Children.only(defaultResult.children);
    if (onlyResult.props.onLayout) {
      const props = onlyResult.props;
      props.onLayout(nativeEvent);
    }
  }} ref={defaultResult7} style={items4} passthroughAnimatedPropExplicitValues={tmp22}>{react.cloneElement(onlyResult, obj5)}</View>;
}

export default ScrollViewStickyHeader;
