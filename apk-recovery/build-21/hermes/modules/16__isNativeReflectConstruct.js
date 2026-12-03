// Module ID: 16
// Function ID: 694
// Name: _isNativeReflectConstruct
// Dependencies: []

// Module 16 (_isNativeReflectConstruct)
let _module;


export default function _isNativeReflectConstruct() {
  let closure_0;
  try {
    const _Boolean = Boolean;
    const _Reflect = Reflect;
    const _Boolean2 = Boolean;
    _module = !valueOf.call(Reflect.construct(Boolean, [], () => {

    }));
    _module.exports = function _isNativeReflectConstruct() {
      return closure_0;
    };
    const _exports = _module.exports;
    _module.exports.default = _exports;
    return _exports();
  } catch (err) {
  }
};
