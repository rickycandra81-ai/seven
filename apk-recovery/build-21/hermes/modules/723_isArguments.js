// Module ID: 723
// Function ID: 8327
// Name: isArguments
// Dependencies: []

// Module 723 (isArguments)

export default function isArguments(callee) {
  const callResult = toString.call(callee);
  let tmp2 = callResult === "[object Arguments]";
  if (!tmp2) {
    tmp2 = callResult !== "[object Array]" && callee !== null && typeof callee === "object" && typeof callee.length === "number" && callee.length >= 0 && toString.call(callee.callee) === "[object Function]";
    const tmp3 = callResult !== "[object Array]" && callee !== null && typeof callee === "object" && typeof callee.length === "number" && callee.length >= 0 && toString.call(callee.callee) === "[object Function]";
  }
  return tmp2;
};
