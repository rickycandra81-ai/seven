// Module ID: 778
// Function ID: 8667
// Dependencies: []

// Module 778
const obj4 = { NONE: 0, BANNER: 1, ALERT: 2 };
obj4[0] = "NONE";
obj4[1] = "BANNER";
obj4[2] = "ALERT";
const obj5 = { NEVER: 0, ALWAYS: 1, WHEN_AUTHENTICATED: 2 };
obj5[0] = "NEVER";
obj5[1] = "ALWAYS";
obj5[2] = "WHEN_AUTHENTICATED";
const obj6 = { NOT_DETERMINED: 0, DENIED: 1, AUTHORIZED: 2, PROVISIONAL: 3, EPHEMERAL: 4 };
obj6[0] = "NOT_DETERMINED";
obj6[1] = "DENIED";
obj6[2] = "AUTHORIZED";
obj6[3] = "PROVISIONAL";
obj6[4] = "EPHEMERAL";

export const IosAlertStyle = obj4;
export const IosAllowsPreviews = obj5;
export const IosAuthorizationStatus = obj6;
