// Module ID: 572
// Function ID: 6960
// Dependencies: [523]

// Module 572
if (typeof window === "undefined") {
  const obj3 = {
    getLoadedFonts() {
        return [];
      },
    loadAsync() {
        return Promise.resolve();
      }
  };
} else {
  obj2.requireNativeModule("ExpoFontLoader");
}

export default closure_0;
