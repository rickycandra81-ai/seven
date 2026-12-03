// Module ID: 819
// Function ID: 9180
// Dependencies: [8, 9, 14, 19, 114, 74, 820, 795, 784, 821, 288]

// Module 819
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import multiplyMatrices2 from "multiplyMatrices" /* 784 */;
import RNSVGImage2 from "RNSVGImage" /* 821 */;
import react from "react" /* 114 */;
import react_native from "react-native" /* 74 */;
import module_820 from "module_820" /* 820 */;
import propsAndStyles from "propsAndStyles" /* 795 */;
import Fragment from "Fragment" /* 288 */;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const multiplyMatrices = _interopDefault(multiplyMatrices2);
const RNSVGImage = _interopDefault(RNSVGImage2);
const re9 = /\s+/;
let tmp5 = ((multiplyMatrices) => {
  let RN;
  class SvgImage {
    constructor() {
      SvgImage.default(this, SvgImage);
      return _callSuper.default(this, SvgImage, arguments);
    }
  }
  _inherits.default(SvgImage, multiplyMatrices);
  const entry = {
    key: "render",
    value: function render() {
      let assetSource;
      let first;
      let height;
      let href;
      let num;
      let parts;
      let preserveAspectRatio;
      let width;
      let x;
      let y;
      const self = this;
      const props = this.props;
      ({ preserveAspectRatio, href } = props);
      ({ x, y, width, height } = props);
      if (href === undefined) {
        href = props.xlinkHref;
      }
      const onLoad = props.onLoad;
      if (preserveAspectRatio) {
        const str = preserveAspectRatio.trim();
        parts = str.split(closure_1_9);
      } else {
        parts = [];
      }
      const size = { x, y, width, height, onLoad, meetOrSlice: num, align: module_820.alignEnum[first] || "xMidYMid", src: assetSource };
      num = module_820.meetOrSliceTypes[parts[1]];
      first = parts[0];
      if (!num) {
        num = 0;
      }
      assetSource = null;
      if (href) {
        const Image = RN.Image;
        let tmp5 = href;
        const resolveAssetSource = Image.resolveAssetSource;
        if (typeof href === "string") {
          tmp5 = { uri: href };
          const obj = { uri: href };
        }
        assetSource = resolveAssetSource(tmp5);
      }
      const jsx = React.jsx;
      const merged = Object.assign(propsAndStyles.withoutXY(this, props));
      const merged1 = Object.assign(size);
      return <_default ref={function ref(arg0) {
        return self.refMethod(arg0);
      }} />;
    }
  };
  const items = [entry];
  return _createClass.default(SvgImage, items);
})(multiplyMatrices.default);
let closure_10 = tmp5;
tmp5.displayName = "Image";
tmp5.defaultProps = { x: 0, y: 0, width: 0, height: 0, preserveAspectRatio: "xMidYMid meet" };

export default closure_10;
