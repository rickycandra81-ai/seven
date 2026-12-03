// Module ID: 566
// Function ID: 6900
// Name: disableErrorHandling
// Dependencies: []
// Exports: createErrorHandler, disableErrorHandling

// Module 566 (disableErrorHandling)
function customizeUnavailableMessage(code) {
  code.message = `${code.message}

  If you're trying to use a module that is not supported in Expo Go, you need to create a development build of your app. See https://docs.expo.dev/development/introduction/ for more info.`;
}
function customizeModuleIsMissingMessage(code) {
  code.message = "Your JavaScript code tried to access a native module that doesn't exist. \n\n" + c1;
}
function customizeError(code) {
  if ("code" in code) {
    if (code.code === "ERR_UNAVAILABLE") {
      customizeUnavailableMessage(code);
    }
  }
  const message = code.message;
  if (message.includes("Native module cannot be null")) {
    customizeModuleIsMissingMessage(code);
  } else {
    const message2 = code.message;
  }
}
function errorHandler(fn, code, arg2) {
  if (code instanceof Error) {
    customizeError(code);
  }
  fn(code, arg2);
}
let c0 = true;
let c1 = "If you're trying to use a module that is not supported in Expo Go, you need to create a development build of your app. See https://docs.expo.dev/development/introduction/ for more info.";

export function createErrorHandler(globalHandler) {
  return (arg0, arg1) => {
    const tmp = globalHandler;
    if (tmp) {
      errorHandler(globalHandler, arg0, arg1);
    } else {
      globalHandler(arg0, arg1);
    }
  };
}
export function disableErrorHandling() {
  c0 = false;
}
