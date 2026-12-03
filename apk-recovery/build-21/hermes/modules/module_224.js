// Module ID: 224
// Function ID: 3113
// Dependencies: [147, 59]

// Module 224
import _mod59 from "module_59" /* 59 */;
import _mod147 from "module_147" /* 147 */;

if (global.RN$useAlwaysAvailableJSErrorHandling !== true) {
  const _default = _mod147.default;
  const result = _default.installConsoleErrorReporter();
  if (!global.__fbDisableExceptionsManager) {
    const _default2 = _mod59.default;
    _default2.setGlobalHandler(function handleError(id, unavailabilityError) {
      try {
        _default.handleException(id, unavailabilityError);
      } catch (tmp4) {
        const _console = console;
        console.log("Failed to print error: ", tmp4.message);
        throw id;
      }
    });
  }
}
