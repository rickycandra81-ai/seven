// Module ID: 268
// Function ID: 3744
// Dependencies: [195]

// Module 268
const _navigator = global.navigator;
if (_navigator === undefined) {
  const obj = { product: "ReactNative" };
  global.navigator = obj;
} else {
  tmp(_navigator, "product", () => "ReactNative");
}
