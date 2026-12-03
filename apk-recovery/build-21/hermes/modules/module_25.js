// Module ID: 25
// Function ID: 722
// Dependencies: [26, 31, 37]

// Module 25
import URL from "URL" /* 26 */;
import module_31 from "module_31" /* 31 */;
import module_37 from "module_37" /* 37 */;

let _URL;
let _URLSearchParams;
({ URL: _URL, URLSearchParams: _URLSearchParams } = URL);
const obj = {};
_URL.install(obj);
_URLSearchParams.install(obj);
({ URL: exports.URL, URLSearchParams: exports.URLSearchParams } = obj);
({ parseURL: exports.parseURL, basicURLParse: exports.basicURLParse, serializeURL: exports.serializeURL, serializeHost: exports.serializeHost, serializeInteger: exports.serializeInteger, serializeURLOrigin: exports.serializeURLOrigin, setTheUsername: exports.setTheUsername, setThePassword: exports.setThePassword, cannotHaveAUsernamePasswordPort: exports.cannotHaveAUsernamePasswordPort } = module_31);

export const percentDecode = module_37.percentDecode;
