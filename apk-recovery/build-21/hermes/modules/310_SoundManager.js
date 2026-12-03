// Module ID: 310
// Function ID: 4481
// Name: SoundManager
// Dependencies: [311]

// Module 310 (SoundManager)
import SoundManager_mod from "module_311" /* 311 */;

let tmp4;
let SoundManager = SoundManager_mod;
if (!SoundManager) {
  tmp4 = { default: SoundManager };
  const obj2 = { default: SoundManager };
} else {
  tmp4 = SoundManager;
}
SoundManager = tmp4;
let closure_1 = {
  playTouchSound() {
    if (SoundManager.default) {
      const _default = SoundManager.default;
      _default.playTouchSound();
    }
  }
};

export default closure_1;
