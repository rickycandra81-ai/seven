// Module ID: 667
// Function ID: 8155
// Name: hasSymbols
// Dependencies: []

// Module 667 (hasSymbols)

export default function hasSymbols() {
  if (typeof Symbol === "function") {
    const _Object9 = Object;
    if (typeof Object.getOwnPropertySymbols === "function") {
      const _Symbol = Symbol;
      if (typeof Symbol.iterator === "symbol") {
        return true;
      } else {
        const obj = {};
        const _Symbol2 = Symbol;
        const SymbolResult = Symbol("test");
        const _Object10 = Object;
        const ObjectResult = Object(SymbolResult);
        if (typeof SymbolResult === "string") {
          return false;
        } else {
          const _Object11 = Object;
          if (toString.call(SymbolResult) !== "[object Symbol]") {
            return false;
          } else {
            const _Object12 = Object;
            const toString2 = Object.prototype.toString;
            if (toString2.call(ObjectResult) !== "[object Symbol]") {
              return false;
            } else {
              obj[SymbolResult] = 42;
              const keys = Object.keys();
              if (keys !== undefined) {
                if (keys[ObjectResult] !== undefined) {
                  return false;
                }
              }
              const _Object = Object;
              if (typeof Object.keys === "function") {
                const _Object2 = Object;
                if (Object.keys(obj).length !== 0) {
                  return false;
                }
              }
              const _Object3 = Object;
              if (typeof Object.getOwnPropertyNames === "function") {
                const _Object4 = Object;
                if (Object.getOwnPropertyNames(obj).length !== 0) {
                  return false;
                }
              }
              const _Object5 = Object;
              const ownPropertySymbols = Object.getOwnPropertySymbols(obj);
              if (ownPropertySymbols.length === 1) {
                if (ownPropertySymbols[0] === SymbolResult) {
                  const _Object6 = Object;
                  if (propertyIsEnumerable.call(obj, SymbolResult)) {
                    const _Object7 = Object;
                    if (typeof Object.getOwnPropertyDescriptor === "function") {
                      const _Object8 = Object;
                      Object.getOwnPropertyDescriptor(obj, SymbolResult);
                      return false;
                    }
                    return true;
                  } else {
                    return false;
                  }
                }
              }
              return false;
            }
          }
        }
      }
    }
  }
  return false;
};
