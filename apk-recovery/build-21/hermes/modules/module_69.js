// Module ID: 69
// Function ID: 1226
// Dependencies: []
// Exports: buildUrlForBundle

// Module 69
function joinComponents(origin, str) {
  const text = `${origin.replace(/\/+$/, "")}/`;
  return `${origin.replace(/\/+$/, "")}/` + str.replace(/^\/+/, "");
}

export function buildUrlForBundle(str) {
  if (str.match(/^https?:\/\//)) {
    return str;
  } else {
    const _location = location;
    if (typeof location !== "undefined") {
      const _location2 = location;
      return joinComponents(location.origin, str);
    } else {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Unable to determine the production URL where additional JavaScript chunks are hosted because the global \"location\" variable is not defined.");
      throw error;
    }
  }
}
