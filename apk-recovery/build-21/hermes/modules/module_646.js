// Module ID: 646
// Function ID: 7774
// Dependencies: [1, 647, 650, 651, 736, 739, 740, 741, 743, 744, 746, 747, 749, 750, 751, 752, 754, 755, 757, 760, 761, 762, 764, 765, 766, 767, 655, 770, 772, 658, 768, 773, 775, 777, 745, 778, 758, 779]

// Module 646
import _mod647 from "module_647" /* 647 */;
import _mod650 from "module_650" /* 650 */;
import _mod651 from "module_651" /* 651 */;
import _mod736 from "module_736" /* 736 */;
import _mod739 from "module_739" /* 739 */;
import _mod740 from "module_740" /* 740 */;
import _mod741 from "module_741" /* 741 */;
import _mod743 from "module_743" /* 743 */;
import _mod744 from "module_744" /* 744 */;
import _mod746 from "module_746" /* 746 */;
import _mod747 from "module_747" /* 747 */;
import _mod749 from "module_749" /* 749 */;
import _mod750 from "module_750" /* 750 */;
import _mod751 from "module_751" /* 751 */;
import _mod752 from "module_752" /* 752 */;
import _mod754 from "module_754" /* 754 */;
import _mod755 from "module_755" /* 755 */;
import _mod757 from "module_757" /* 757 */;
import _mod760 from "module_760" /* 760 */;
import _mod761 from "module_761" /* 761 */;
import _mod762 from "module_762" /* 762 */;
import _mod764 from "module_764" /* 764 */;
import _mod765 from "module_765" /* 765 */;
import _mod766 from "module_766" /* 766 */;
import _mod767 from "module_767" /* 767 */;
import _mod770 from "module_770" /* 770 */;
import _mod772 from "module_772" /* 772 */;
import module_1 from "module_1" /* 1 */;
import module_655 from "__handlePersistedRegistrationInfoAsync" /* 655 */;

const module_647 = _interopDefault(_mod647);
const module_650 = _interopDefault(_mod650);
const module_651 = _interopDefault(_mod651);
const module_736 = _interopDefault(_mod736);
const module_739 = _interopDefault(_mod739);
const module_740 = _interopDefault(_mod740);
const module_741 = _interopDefault(_mod741);
const module_743 = _interopDefault(_mod743);
const module_744 = _interopDefault(_mod744);
const module_746 = _interopDefault(_mod746);
const module_747 = _interopDefault(_mod747);
const module_749 = _interopDefault(_mod749);
const module_750 = _interopDefault(_mod750);
const module_751 = _interopDefault(_mod751);
const module_752 = _interopDefault(_mod752);
const module_754 = _interopDefault(_mod754);
const module_755 = _interopDefault(_mod755);
const module_757 = _interopDefault(_mod757);
const module_760 = _interopDefault(_mod760);
const module_761 = _interopDefault(_mod761);
const module_762 = _interopDefault(_mod762);
const module_764 = _interopDefault(_mod764);
const module_765 = _interopDefault(_mod765);
const module_766 = _interopDefault(_mod766);
const module_767 = _interopDefault(_mod767);
const module_770 = _interopDefault(_mod770);
const module_772 = _interopDefault(_mod772);
let module_658 = module_658_mod;
let module_768 = module_768_mod;
let module_773 = module_773_mod;
let module_775 = module_775_mod;
let module_777 = module_777_mod;
let module_745 = module_745_mod;
let module_778 = module_778_mod;
let module_758 = module_758_mod;
let module_779 = module_779_mod;
if (module_1.isRunningInExpoGo()) {
  const _process = process;
  let tmp48 = process.env.JEST_WORKER_ID !== undefined;
  if (!tmp48) {
    const toLowerCase = "production".toLowerCase;
    tmp48 = "production".toLowerCase() === "test";
  }
  if (!tmp48) {
    const _console = console;
    console.warn("`expo-notifications` functionality is not fully supported in Expo Go:\nWe recommend you instead use a development build to avoid limitations. Learn more: https://expo.fyi/dev-client.");
  }
}

export const getDevicePushTokenAsync = module_647.default;
export const unregisterForNotificationsAsync = module_650.default;
export const getExpoPushTokenAsync = module_651.default;
export const getPresentedNotificationsAsync = module_736.default;
export const dismissNotificationAsync = module_739.default;
export const dismissAllNotificationsAsync = module_740.default;
export const getNotificationChannelsAsync = module_741.default;
export const getNotificationChannelAsync = module_743.default;
export const setNotificationChannelAsync = module_744.default;
export const deleteNotificationChannelAsync = module_746.default;
export const getNotificationChannelGroupsAsync = module_747.default;
export const getNotificationChannelGroupAsync = module_749.default;
export const setNotificationChannelGroupAsync = module_750.default;
export const deleteNotificationChannelGroupAsync = module_751.default;
export const getBadgeCountAsync = module_752.default;
export const setBadgeCountAsync = module_754.default;
export const getAllScheduledNotificationsAsync = module_755.default;
export const scheduleNotificationAsync = module_757.default;
export const cancelScheduledNotificationAsync = module_760.default;
export const cancelAllScheduledNotificationsAsync = module_761.default;
export const getNotificationCategoriesAsync = module_762.default;
export const setNotificationCategoryAsync = module_764.default;
export const deleteNotificationCategoryAsync = module_765.default;
export const getNextTriggerDateAsync = module_766.default;
export const useLastNotificationResponse = module_767.default;
export const setAutoServerRegistrationEnabledAsync = module_655.setAutoServerRegistrationEnabledAsync;
export const registerTaskAsync = module_770.default;
export const unregisterTaskAsync = module_772.default;
export * from "module_658";
export * from "module_768";
export * from "module_773";
export * from "requestPermissionsAsync";
export * from "module_777";
export * from "module_745";
export * from "module_778";
export * from "module_758";
export * from "module_779";
