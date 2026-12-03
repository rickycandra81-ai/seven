// Module ID: 557
// Function ID: 6870
// Dependencies: []
// Exports: getFileExtension, getManifestBaseUrl

// Module 557
function getFilename(uri) {
  const uRL = new URL(uri, "https://e");
  return getBasename(uRL.pathname);
}
function getBasename(pathname) {
  return pathname.substring(pathname.lastIndexOf("/") + 1);
}

export { getFilename };
export function getFileExtension(uri) {
  const str = getFilename(uri);
  const lastIndexOfResult = str.lastIndexOf(".");
  let str2 = "";
  if (lastIndexOfResult > 0) {
    str2 = str.substring(lastIndexOfResult);
  }
  return str2;
}
export function getManifestBaseUrl(experienceUrl) {
  let href;
  let pathname;
  let pathname2;
  const uRL = new URL(experienceUrl);
  const protocol = uRL.protocol;
  let str = "http:";
  if (protocol !== "exp:") {
    str = protocol;
    if (protocol === "exps:") {
      str = "https:";
    }
  }
  uRL.protocol = str;
  ({ pathname, pathname: pathname2 } = uRL);
  uRL.pathname = pathname.substring(0, pathname2.lastIndexOf("/") + 1);
  uRL.search = "";
  uRL.hash = "";
  if (uRL.protocol !== str) {
    const str3 = uRL.href;
    href = str3.replace(uRL.protocol, str);
  } else {
    href = uRL.href;
  }
  return href;
}
