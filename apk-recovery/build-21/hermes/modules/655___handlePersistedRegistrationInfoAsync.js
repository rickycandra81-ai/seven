// Module ID: 655
// Function ID: 7903
// Name: __handlePersistedRegistrationInfoAsync
// Dependencies: [67, 656, 523, 657, 658, 647, 659]
// Exports: __handlePersistedRegistrationInfoAsync, setAutoServerRegistrationEnabledAsync

// Module 655 (__handlePersistedRegistrationInfoAsync)
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod647 from "module_647" /* 647 */;
import _mod657 from "module_657" /* 657 */;
import module_656 from "module_656" /* 656 */;
import module_523 from "module_523" /* 523 */;
import module_658 from "module_658" /* 658 */;
import module_659 from "module_659" /* 659 */;

function updatePushTokenAsync(arg0) {
  return _updatePushTokenAsync(...arguments);
}
async function _updatePushTokenAsync(arg0) {
  let abortController;
  let defaultResult;
  if (yield closure_2_4.hasDeviceTokenChangedAsync(arg0)) {
    const obj = abortController;
    if (abortController != null) {
      obj.abort();
    }
    const _AbortController = AbortController;
    const self = this;
    const self2 = this;
    abortController = new AbortController();
    return yield closure_2_4.updateDevicePushTokenAsync(abortController.signal, arg0);
  }
}
async function _setAutoServerRegistrationEnabledAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  const obj = React3;
  if (React3 != null) {
    obj.abort();
  }
  if (module_657.default.setRegistrationInfoAsync) {
    const tmp5 = arg0;
    if (tmp5) {
      let obj2 = {};
      try {
        let registrationInfoAsync;
        const getRegistrationInfoAsync = module_657.default.getRegistrationInfoAsync;
        const _default2 = module_657.default;
        if (getRegistrationInfoAsync != null) {
          registrationInfoAsync = getRegistrationInfoAsync();
        }
        const tmp9 = yield registrationInfoAsync;
        const tmp10 = tmp9;
        if (tmp10) {
          const _JSON = JSON;
          obj2 = JSON.parse(tmp9);
        }
        obj2.isEnabled = true;
        const _JSON2 = JSON;
        const setRegistrationInfoAsync = module_657.default.setRegistrationInfoAsync;
        const _default3 = module_657.default;
        yield setRegistrationInfoAsync(JSON.stringify(obj2));
      } catch (err) {
      }
    } else {
      const _default = module_657.default;
      return yield _default.setRegistrationInfoAsync(null);
    }
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("ServerRegistrationModule", "setRegistrationInfoAsync");
    throw unavailabilityError;
  }
}
function __handlePersistedRegistrationInfoAsync(result) {
  return _handlePersistedRegistrationInfoAsync(...arguments);
}
async function _handlePersistedRegistrationInfoAsync(arg0) {
  let defaultResult;
  if (arg0) {
    let parsed = null;
    try {
      const _JSON = JSON;
      parsed = JSON.parse(arg0);
      let isEnabled;
      if (parsed != null) {
        isEnabled = parsed.isEnabled;
      }
      if (isEnabled) {
        try {
          yield closure_2_6(yield closure_2_3.default());
        } catch (tmp11) {
          const _console2 = console;
          console.warn("[expo-notifications] Error encountered while updating server registration with latest device push token.", tmp11);
        }
      }
    } catch (tmp4) {
      const _console = console;
      console.warn("[expo-notifications] Error encountered while fetching registration information for auto token updates.", tmp4);
    }
  }
}
let _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_657 = _interopDefault(_mod657);
const module_647 = _interopDefault(_mod647);
let c5 = null;
if (module_657.default.getRegistrationInfoAsync) {
  module_658.addPushTokenListener((() => {
    let closure_0;
    _asyncToGenerator = _asyncToGenerator.default(async (arg0) => {
      try {
        const _default = module_657.default;
        const tmp2 = await _default.getRegistrationInfoAsync();
        const tmp3 = tmp2;
        if (tmp3) {
          const _JSON = JSON;
          const parsed = JSON.parse(tmp2);
          let isEnabled;
          if (parsed != null) {
            isEnabled = parsed.isEnabled;
          }
          if (isEnabled) {
            await closure_2_6(arg0);
          }
        }
      } catch (tmp10) {
        const _console = console;
        console.warn("[expo-notifications] Error encountered while updating server registration with latest device push token.", tmp10);
      }
    });
    return function(arg0) {
      return closure_0(...arguments);
    };
  })());
  let _default = module_657.default;
  let registrationInfoAsync = _default.getRegistrationInfoAsync();
  registrationInfoAsync.then(__handlePersistedRegistrationInfoAsync, (arg0) => {
    console.error("[expo-notifications] Error reading persisted server registration info: ", arg0);
  });
} else {
  let _console = console;
  let UnavailabilityError = module_523.UnavailabilityError;
  let prototype = UnavailabilityError.prototype;
  let self = this;
  let self2 = this;
  let unavailabilityError = new UnavailabilityError("ServerRegistrationModule", "getRegistrationInfoAsync");
  warn("[expo-notifications] Error encountered while fetching auto-registration state, new tokens will not be automatically registered on server.", unavailabilityError);
}

export function setAutoServerRegistrationEnabledAsync(arg0) {
  return _setAutoServerRegistrationEnabledAsync(...arguments);
}
export { __handlePersistedRegistrationInfoAsync };
