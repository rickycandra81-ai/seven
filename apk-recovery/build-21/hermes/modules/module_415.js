// Module ID: 415
// Function ID: 5887
// Dependencies: [89]

// Module 415
import get_Version from "get Version" /* 89 */;

function processDecelerationRate(arg0) {
  if (arg0 === "normal") {
    return 0.985;
  } else if (arg0 === "fast") {
    return 0.9;
  } else {
    return arg0;
  }
}

export default processDecelerationRate;
