// Module ID: 123
// Function ID: 1750
// Name: AssetRegistry
// Dependencies: []

// Module 123 (AssetRegistry)
let closure_0 = [];
const obj = {
  registerAsset(size) {
    return closure_0.push(size);
  },
  getAssetByID(uri) {
    return closure_0[uri - 1];
  }
};

export default obj;
