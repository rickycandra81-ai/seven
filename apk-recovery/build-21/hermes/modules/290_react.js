// Module ID: 290
// Function ID: 3863
// Name: react
// Dependencies: [114]

// Module 290 (react)
import react from "react" /* 114 */;

function getCachedComponentWithDisplayName(displayName) {
  let value = map.get(displayName);
  if (!value) {
    class ComponentWithDisplayName {
      constructor(arg0) {
        return displayName.children;
      }
    }
    ComponentWithDisplayName.displayName = displayName;
    const result = map.set(displayName, ComponentWithDisplayName);
    value = ComponentWithDisplayName;
  }
  return value;
}
const map = new Map();

export default getCachedComponentWithDisplayName;
