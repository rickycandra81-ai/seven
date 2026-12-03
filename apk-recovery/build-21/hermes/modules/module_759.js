// Module ID: 759
// Function ID: 8547
// Dependencies: []
// Exports: hasValidTriggerObject

// Module 759

export function hasValidTriggerObject(channelId) {
  let tmp = channelId === null;
  if (!tmp) {
    let tmp2 = typeof channelId === "object";
    if (tmp2) {
      tmp2 = "type" in channelId || "channelId" in channelId;
      const tmp3 = "type" in channelId || "channelId" in channelId;
    }
    tmp = tmp2;
  }
  return tmp;
}
