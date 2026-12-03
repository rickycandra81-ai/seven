// Module ID: 714
// Function ID: 8261
// Name: hasPropertyDescriptors
// Dependencies: [688]

// Module 714 (hasPropertyDescriptors)
import flag from "flag" /* 688 */;

function hasPropertyDescriptors() {
  return flag;
}
hasPropertyDescriptors.hasArrayLengthDefineBug = function hasArrayLengthDefineBug() {
  const tmp = flag;
  if (tmp) {
    try {
      const obj = { value: 1 };
      return flag([], "length", obj).length !== 1;
    } catch (err) {
      return true;
    }
  } else {
    return null;
  }
};

export default hasPropertyDescriptors;
