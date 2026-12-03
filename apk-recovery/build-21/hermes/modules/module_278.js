// Module ID: 278
// Function ID: 3816
// Dependencies: []

// Module 278
let closure_0 = [];
let closure_1 = { name: "default" };
let closure_2 = {
  setActiveScene(arg0) {
    closure_1 = arg0;
    const item = closure_0.forEach((fn) => fn(closure_1));
  },
  getActiveScene() {
    return closure_1;
  },
  addActiveSceneChangedListener(arg0) {
    closure_0 = arg0;
    closure_0.push(arg0);
    return {
      remove() {
        closure_0 = closure_0.filter((item) => closure_1_0 !== item);
      }
    };
  }
};

export default closure_2;
