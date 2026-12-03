// Module ID: 215
// Function ID: 3032
// Dependencies: [214]

// Module 215
import Promise from "Promise" /* 214 */;

class tmp {
  finally(arg0) {
    let closure_0 = arg0;
    return this.then((result) => {
      closure_0 = result;
      const resolveResult = closure_0.resolve(closure_0());
      return resolveResult.then(() => closure_0);
    }, (arg0) => {
      closure_0 = arg0;
      const resolveResult = closure_0.resolve(closure_0());
      return resolveResult.then(() => {
        throw closure_0;
      });
    });
  }
}

export default Promise;
