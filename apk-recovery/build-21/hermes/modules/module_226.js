// Module ID: 226
// Function ID: 3119
// Dependencies: []
// Exports: hasNativeConstructor

// Module 226
function isNativeFunction(constructor) {
  let tmp = typeof constructor === "function";
  if (tmp) {
    const str1 = constructor.toString();
    tmp = str1.indexOf("[native code]") > -1;
  }
  return tmp;
}

export { isNativeFunction };
export function hasNativeConstructor(arg0, GeneratorFunction) {
  const constructor = Object.getPrototypeOf(arg0).constructor;
  const tmp = constructor.name === GeneratorFunction && isNativeFunction(constructor);
  return tmp;
}
