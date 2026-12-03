// Module ID: 81
// Function ID: 1356
// Dependencies: []

// Module 81
function flattenStyle(obj) {
  if (obj !== null) {
    if (typeof obj === "object") {
      const _Array = Array;
      if (Array.isArray(obj)) {
        let num;
        obj = {};
        const length = obj.length;
        for (let num = 0; num < length; num = num + 1) {
          let tmp3 = flattenStyle(obj[num]);
          if (tmp3) {
            for (const key10019 in tmp3) {
              obj[key10019] = tmp3[key10019];
              continue;
            }
          }
        }
        return obj;
      } else {
        return obj;
      }
    }
  }
}

export default flattenStyle;
