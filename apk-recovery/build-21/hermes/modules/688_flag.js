// Module ID: 688
// Function ID: 8188
// Name: flag
// Dependencies: []

// Module 688 (flag)
let flag = Object.defineProperty || false;
if (flag) {
  try {
    const obj = { value: 1 };
    flag({}, "a", obj);
  } catch (err) {
    flag = false;
  }
}

export default flag;
