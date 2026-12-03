// Module ID: 738
// Function ID: 8405
// Dependencies: []

// Module 738
function mapNotificationResponse(lastNotificationResponse) {
  const obj = {};
  const merged = Object.assign(lastNotificationResponse);
  obj["notification"] = mapNotification(lastNotificationResponse.notification);
  return obj;
}
function mapNotification(notification) {
  const obj = {};
  const merged = Object.assign(notification);
  obj["request"] = mapNotificationRequest(notification.request);
  return obj;
}
function mapNotificationRequest(request) {
  const obj = {};
  const merged = Object.assign(request);
  obj["content"] = mapNotificationContent(request.content);
  return obj;
}
let c3 = false;
function mapNotificationContent(content) {
  try {
    let tmp = content;
    const dataString = content.dataString;
    if (typeof dataString === "string") {
      const obj = { data: JSON.parse(dataString) };
      const merged = Object.assign(content);
      const _JSON = JSON;
      const _Object = Object;
      const obj2 = {
        get() {
              const tmp = c3;
              if (!tmp) {
                c3 = true;
                const _console = console;
                console.warn("reading dataString is deprecated, use data instead");
              }
              return dataString;
            }
      };
      Object.defineProperty(obj, "dataString", obj2);
      return obj;
    } else {
      return content;
    }
  } catch (tmp8) {
    let _console = console;
    const _HermesInternal = HermesInternal;
    console.error("Error parsing notification: " + tmp8);
  }
}

export { mapNotificationResponse };
export { mapNotification };
export { mapNotificationRequest };
export { mapNotificationContent };
