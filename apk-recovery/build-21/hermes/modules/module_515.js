// Module ID: 515
// Function ID: 6644
// Dependencies: [475, 114]

// Module 515
import module_475_mod from "module_475" /* 475 */;
import react from "react" /* 114 */;

function useColorScheme() {
  return react.useSyncExternalStore(subscribe, module_475.getColorScheme);
}
let module_475 = module_475_mod;
function subscribe(arg0) {
  let closure_0;
  module_475 = module_475.addChangeListener(arg0);
  return () => closure_0.remove();
}

export default useColorScheme;
