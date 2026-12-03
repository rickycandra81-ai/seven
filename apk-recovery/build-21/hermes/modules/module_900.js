// Module ID: 900
// Function ID: 9725
// Dependencies: [14, 19, 8, 9, 67, 523, 74, 901, 903]
// Exports: createDownloadResumable, createUploadTask, deleteLegacyDocumentDirectoryAndroid, downloadAsync, getContentUriAsync, getFreeDiskStorageAsync, getInfoAsync, getTotalDiskCapacityAsync, makeDirectoryAsync, readDirectoryAsync, uploadAsync

// Module 900
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import _callSuper2 from "_callSuper" /* 14 */;
import _inherits2 from "_inherits" /* 19 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _mod901 from "module_901" /* 901 */;
import module_523 from "module_523" /* 523 */;
import react_native from "react-native" /* 74 */;
import module_903 from "module_903" /* 903 */;

function normalizeEndingSlash(bundleDirectory) {
  if (bundleDirectory != null) {
    return bundleDirectory.replace(/\/*$/, "") + "/";
  } else {
    return null;
  }
}
async function _getInfoAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 1) {
    if (module_901.default.getInfoAsync) {
      const _default = module_901.default;
      return yield _default.getInfoAsync(arg0, {});
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "getInfoAsync");
      throw unavailabilityError;
    }
  }
}
function readAsStringAsync(arg0) {
  return _readAsStringAsync(...arguments);
}
async function _readAsStringAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 1) {
    if (module_901.default.readAsStringAsync) {
      const _default = module_901.default;
      return yield _default.readAsStringAsync(arg0, {});
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "readAsStringAsync");
      throw unavailabilityError;
    }
  }
}
async function _getContentUriAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.getContentUriAsync) {
    const _default = module_901.default;
    return yield _default.getContentUriAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "getContentUriAsync");
    throw unavailabilityError;
  }
}
function writeAsStringAsync(arg0, arg1) {
  return _writeAsStringAsync(...arguments);
}
async function _writeAsStringAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 2) {
    if (module_901.default.writeAsStringAsync) {
      const _default = module_901.default;
      return yield _default.writeAsStringAsync(arg0, arg1, {});
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "writeAsStringAsync");
      throw unavailabilityError;
    }
  }
}
function deleteAsync(arg0) {
  return _deleteAsync(...arguments);
}
async function _deleteAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 1) {
    if (module_901.default.deleteAsync) {
      const _default = module_901.default;
      return yield _default.deleteAsync(arg0, {});
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "deleteAsync");
      throw unavailabilityError;
    }
  }
}
async function _deleteLegacyDocumentDirectoryAndroid() {
  let defaultResult;
  if (React6 != null) {
    const _HermesInternal = HermesInternal;
    const obj = { idempotent: true };
    return yield closure_2_24("" + closure_2_8 + "ExperienceData/", obj);
  }
}
function moveAsync(arg0) {
  return _moveAsync(...arguments);
}
async function _moveAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.moveAsync) {
    const _default = module_901.default;
    return yield _default.moveAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "moveAsync");
    throw unavailabilityError;
  }
}
function copyAsync(arg0) {
  return _copyAsync(...arguments);
}
async function _copyAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.copyAsync) {
    const _default = module_901.default;
    return yield _default.copyAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "copyAsync");
    throw unavailabilityError;
  }
}
async function _makeDirectoryAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 1) {
    if (module_901.default.makeDirectoryAsync) {
      const _default = module_901.default;
      return yield _default.makeDirectoryAsync(arg0, {});
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "makeDirectoryAsync");
      throw unavailabilityError;
    }
  }
}
async function _readDirectoryAsync(arg0) {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.readDirectoryAsync) {
    const _default = module_901.default;
    return yield _default.readDirectoryAsync(arg0);
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "readDirectoryAsync");
    throw unavailabilityError;
  }
}
async function _getFreeDiskStorageAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.getFreeDiskStorageAsync) {
    const _default = module_901.default;
    return yield _default.getFreeDiskStorageAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "getFreeDiskStorageAsync");
    throw unavailabilityError;
  }
}
async function _getTotalDiskCapacityAsync() {
  let UnavailabilityError;
  let defaultResult;
  if (module_901.default.getTotalDiskCapacityAsync) {
    const _default = module_901.default;
    return yield _default.getTotalDiskCapacityAsync();
  } else {
    UnavailabilityError = UnavailabilityError.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("expo-file-system", "getTotalDiskCapacityAsync");
    throw unavailabilityError;
  }
}
async function _downloadAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 2) {
    let obj;
    if (arguments[2] !== undefined) {
      obj = arguments[2];
    }
    if (module_901.default.downloadAsync) {
      const obj2 = { sessionType: module_903.FileSystemSessionType.BACKGROUND };
      const _default = module_901.default;
      const downloadAsync = _default.downloadAsync;
      const merged = Object.assign(obj);
      return yield downloadAsync(arg0, arg1, obj2);
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "downloadAsync");
      throw unavailabilityError;
    }
  }
  obj = {};
}
async function _uploadAsync(arg0, arg1) {
  let UnavailabilityError;
  let defaultResult;
  if (arguments.length > 2) {
    let obj;
    if (arguments[2] !== undefined) {
      obj = arguments[2];
    }
    if (module_901.default.uploadAsync) {
      const obj2 = { sessionType: module_903.FileSystemSessionType.BACKGROUND, uploadType: module_903.FileSystemUploadType.BINARY_CONTENT };
      const _default = module_901.default;
      const uploadAsync = _default.uploadAsync;
      const merged = Object.assign(obj);
      const str3 = obj.httpMethod || "POST";
      obj2["httpMethod"] = str3.toUpperCase();
      return yield uploadAsync(arg0, arg1, obj2);
    } else {
      UnavailabilityError = UnavailabilityError.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "uploadAsync");
      throw unavailabilityError;
    }
  }
  obj = {};
}
const _callSuper = _interopDefault(_callSuper2);
const _inherits = _interopDefault(_inherits2);
const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_901 = _interopDefault(_mod901);
if (!module_901.default) {
  let _console = console;
  let str = "No native ExponentFileSystem module found, are you sure the expo-file-system's module is linked properly?";
  console.warn("No native ExponentFileSystem module found, are you sure the expo-file-system's module is linked properly?");
}
let closure_8 = normalizeEndingSlash(module_901.default.documentDirectory);
let closure_9 = normalizeEndingSlash(module_901.default.cacheDirectory);
let closure_10 = normalizeEndingSlash(module_901.default.bundleDirectory);
const tmp12 = (() => {
  class FileSystemCancellableNetworkTask {
    constructor() {
      _classCallCheck.default(this, FileSystemCancellableNetworkTask);
      const uuid = module_523.uuid;
      this._uuid = uuid.v4();
      this.taskWasCanceled = false;
    }
  }
  const entry = {
    key: "cancelAsync",
    value: (() => {
      let closure_0 = _asyncToGenerator.default(async function() {
        const self = this;
        if (module_901.default.networkTaskCancelAsync) {
          self.removeSubscription();
          self.taskWasCanceled = true;
          const _default = module_901.default;
          return await _default.networkTaskCancelAsync(self.uuid);
        } else {
          const UnavailabilityError = module_523.UnavailabilityError;
          const prototype = UnavailabilityError.prototype;
          const self2 = this;
          const self3 = this;
          const unavailabilityError = new UnavailabilityError("expo-file-system", "networkTaskCancelAsync");
          throw unavailabilityError;
        }
      });
      return function cancelAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  const items = [entry, , , , ];
  const entry1 = {
    key: "isTaskCancelled",
    value: function isTaskCancelled() {
      if (this.taskWasCanceled) {
        const _console = console;
        console.warn("This task was already canceled.");
        return true;
      } else {
        return false;
      }
    }
  };
  items[1] = entry1;
  const obj = {
    key: "uuid",
    get() {
      return this._uuid;
    }
  };
  items[2] = obj;
  const entry2 = {
    key: "addSubscription",
    value: function addSubscription() {
      const self = this;
      if (!this.subscription) {
        const _default = module_901.default;
        self.subscription = _default.addListener(self.getEventName(), (uuid) => {
          if (uuid.uuid === self.uuid) {
            const callback = self.getCallback();
            if (callback) {
              callback(uuid.data);
            }
          }
        });
      }
    }
  };
  items[3] = entry2;
  const entry3 = {
    key: "removeSubscription",
    value: function removeSubscription() {
      const self = this;
      if (this.subscription) {
        const subscription = self.subscription;
        subscription.remove();
        self.subscription = null;
      }
    }
  };
  items[4] = entry3;
  return _createClass.default(FileSystemCancellableNetworkTask, items);
})();
let closure_11 = tmp12;
let closure_12 = ((arg0) => {
  class UploadTask {
    constructor(url, fileUri, httpMethod, callback) {
      _classCallCheck.default(this, UploadTask);
      const defaultResult1 = UploadTask.default(this, UploadTask);
      defaultResult1.url = url;
      defaultResult1.fileUri = fileUri;
      defaultResult1.callback = callback;
      let str;
      if (httpMethod != null) {
        if (httpMethod.httpMethod != null) {
          str = str2.toUpperCase();
        }
      }
      if (!str) {
        str = "POST";
      }
      const obj = { sessionType: module_903.FileSystemSessionType.BACKGROUND, uploadType: module_903.FileSystemUploadType.BINARY_CONTENT };
      const merged = Object.assign(httpMethod);
      obj["httpMethod"] = str;
      defaultResult1.options = obj;
      return defaultResult1;
    }
  }
  _inherits.default(UploadTask, arg0);
  const entry = {
    key: "getEventName",
    value: function getEventName() {
      return "expo-file-system.uploadProgress";
    }
  };
  const items = [entry, , ];
  const entry1 = {
    key: "getCallback",
    value: function getCallback() {
      return this.callback;
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "uploadAsync",
    value: (() => {
      let closure_0 = _asyncToGenerator.default(async function() {
        const self = this;
        if (module_901.default.uploadTaskStartAsync) {
          if (!self.isTaskCancelled()) {
            self.addSubscription();
            const tmp7 = await module_901.default.uploadTaskStartAsync(self.url, self.fileUri, self.uuid, self.options);
            self.removeSubscription();
            return tmp7;
          }
        } else {
          UnavailabilityError = UnavailabilityError.UnavailabilityError;
          const prototype = UnavailabilityError.prototype;
          const self2 = this;
          const self3 = this;
          const unavailabilityError = new UnavailabilityError("expo-file-system", "uploadTaskStartAsync");
          throw unavailabilityError;
        }
      });
      return function uploadAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[2] = entry2;
  return _createClass.default(UploadTask, items);
})(tmp12);
let closure_13 = ((arg0) => {
  class DownloadResumable {
    constructor(url, _fileUri) {
      const self = this;
      if (arguments.length > 2) {
        let tmp2;
        if (arguments.length > 3) {
          tmp2 = arguments[3];
        }
        let tmp3;
        if (arguments.length > 4) {
          tmp3 = arguments[4];
        }
        _classCallCheck.default(self, DownloadResumable);
        const defaultResult1 = DownloadResumable.default(self, DownloadResumable);
        defaultResult1.url = url;
        defaultResult1._fileUri = _fileUri;
        defaultResult1.options = {};
        defaultResult1.callback = tmp2;
        defaultResult1.resumeData = tmp3;
        return defaultResult1;
      }
    }
  }
  _inherits.default(DownloadResumable, arg0);
  let obj = {
    key: "fileUri",
    get() {
      return this._fileUri;
    }
  };
  const items = [obj, , , , , , ];
  const entry = {
    key: "getEventName",
    value: function getEventName() {
      return "expo-file-system.downloadProgress";
    }
  };
  items[1] = entry;
  const entry1 = {
    key: "getCallback",
    value: function getCallback() {
      return this.callback;
    }
  };
  items[2] = entry1;
  const entry2 = {
    key: "downloadAsync",
    value: (() => {
      let closure_0 = _asyncToGenerator.default(async function() {
        const self = this;
        if (module_901.default.downloadResumableStartAsync) {
          if (!self.isTaskCancelled()) {
            self.addSubscription();
            return await module_901.default.downloadResumableStartAsync(self.url, self._fileUri, self.uuid, self.options, self.resumeData);
          }
        } else {
          const UnavailabilityError = module_523.UnavailabilityError;
          const prototype = UnavailabilityError.prototype;
          const self2 = this;
          const self3 = this;
          const unavailabilityError = new UnavailabilityError("expo-file-system", "downloadResumableStartAsync");
          throw unavailabilityError;
        }
      });
      return function downloadAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  let _default = _createClass.default;
  items[3] = entry2;
  const entry3 = {
    key: "pauseAsync",
    value: (() => {
      let closure_0 = _asyncToGenerator.default(async function() {
        const self = this;
        if (module_901.default.downloadResumablePauseAsync) {
          if (self.isTaskCancelled()) {
            const obj = {};
            ({ _fileUri: obj.fileUri, options: obj.options, url: obj.url } = self);
            return obj;
          } else {
            const _default = module_901.default;
            const tmp5 = await _default.downloadResumablePauseAsync(self.uuid);
            self.removeSubscription();
            if (tmp5) {
              self.resumeData = tmp5.resumeData;
              return self.savable();
            } else {
              const _Error = Error;
              const prototype2 = Error.prototype;
              const self4 = this;
              const self5 = this;
              const error = new Error("Unable to generate a savable pause state");
              throw error;
            }
          }
        } else {
          const UnavailabilityError = module_523.UnavailabilityError;
          const prototype = UnavailabilityError.prototype;
          const self2 = this;
          const self3 = this;
          const unavailabilityError = new UnavailabilityError("expo-file-system", "downloadResumablePauseAsync");
          throw unavailabilityError;
        }
      });
      return function pauseAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[4] = entry3;
  const entry4 = {
    key: "resumeAsync",
    value: (() => {
      let closure_0 = _asyncToGenerator.default(async function() {
        const self = this;
        if (module_901.default.downloadResumableStartAsync) {
          if (!self.isTaskCancelled()) {
            self.addSubscription();
            return await module_901.default.downloadResumableStartAsync(self.url, self.fileUri, self.uuid, self.options, self.resumeData);
          }
        } else {
          const UnavailabilityError = module_523.UnavailabilityError;
          const prototype = UnavailabilityError.prototype;
          const self2 = this;
          const self3 = this;
          const unavailabilityError = new UnavailabilityError("expo-file-system", "downloadResumableStartAsync");
          throw unavailabilityError;
        }
      });
      return function resumeAsync() {
        return closure_0(...arguments);
      };
    })()
  };
  items[5] = entry4;
  const entry5 = {
    key: "savable",
    value: function savable() {
      return { url: this.url, fileUri: this.fileUri, options: this.options, resumeData: this.resumeData };
    }
  };
  items[6] = entry5;
  return _default(DownloadResumable, items);
})(tmp12);
const obj8 = {};
((arg0) => {
  async function _requestDirectoryPermissionsAsync() {
    let defaultResult;
    let first = null;
    if (arguments.length > 0) {
      first = null;
      if (arguments[0] !== undefined) {
        first = arguments[0];
      }
    }
    if (module_901.default.requestDirectoryPermissionsAsync) {
      const _default = module_901.default;
      return yield _default.requestDirectoryPermissionsAsync(first);
    } else {
      const UnavailabilityError = module_523.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "StorageAccessFramework.requestDirectoryPermissionsAsync");
      throw unavailabilityError;
    }
  }
  async function _readDirectoryAsync2(arg0) {
    let defaultResult;
    if (module_901.default.readSAFDirectoryAsync) {
      const _default = module_901.default;
      return yield _default.readSAFDirectoryAsync(arg0);
    } else {
      const UnavailabilityError = module_523.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "StorageAccessFramework.readDirectoryAsync");
      throw unavailabilityError;
    }
  }
  async function _makeDirectoryAsync2(arg0, arg1) {
    let defaultResult;
    if (module_901.default.makeSAFDirectoryAsync) {
      const _default = module_901.default;
      return yield _default.makeSAFDirectoryAsync(arg0, arg1);
    } else {
      const UnavailabilityError = module_523.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "StorageAccessFramework.makeDirectoryAsync");
      throw unavailabilityError;
    }
  }
  async function _createFileAsync(arg0, arg1, arg2) {
    let defaultResult;
    if (module_901.default.createSAFFileAsync) {
      const _default = module_901.default;
      return yield _default.createSAFFileAsync(arg0, arg1, arg2);
    } else {
      const UnavailabilityError = module_523.UnavailabilityError;
      const prototype = UnavailabilityError.prototype;
      const self = this;
      const self2 = this;
      const unavailabilityError = new UnavailabilityError("expo-file-system", "StorageAccessFramework.createFileAsync");
      throw unavailabilityError;
    }
  }
  arg0.getUriForDirectoryInRoot = function getUriForDirectoryInRoot(c5) {
    return "content://com.android.externalstorage.documents/tree/primary:" + c5 + "/document/primary:" + c5;
  };
  arg0.requestDirectoryPermissionsAsync = function requestDirectoryPermissionsAsync() {
    return _requestDirectoryPermissionsAsync(...arguments);
  };
  arg0.readDirectoryAsync = function readDirectoryAsync(arg0) {
    return _readDirectoryAsync2(...arguments);
  };
  arg0.makeDirectoryAsync = function makeDirectoryAsync(arg0, arg1) {
    return _makeDirectoryAsync2(...arguments);
  };
  arg0.createFileAsync = function createFileAsync(arg0, arg1, arg2) {
    return _createFileAsync(...arguments);
  };
  arg0.writeAsStringAsync = writeAsStringAsync;
  arg0.readAsStringAsync = readAsStringAsync;
  arg0.deleteAsync = deleteAsync;
  arg0.moveAsync = moveAsync;
  arg0.copyAsync = copyAsync;
})(obj8);
const FileSystemCancellableNetworkTask_export = closure_11;
const UploadTask_export = closure_12;
const DownloadResumable_export = closure_13;

export const documentDirectory = closure_8;
export const cacheDirectory = closure_9;
export const bundleDirectory = closure_10;
export function getInfoAsync(arg0) {
  return _getInfoAsync(...arguments);
}
export { readAsStringAsync };
export function getContentUriAsync(arg0) {
  return _getContentUriAsync(...arguments);
}
export { writeAsStringAsync };
export { deleteAsync };
export function deleteLegacyDocumentDirectoryAndroid() {
  return _deleteLegacyDocumentDirectoryAndroid(...arguments);
}
export { moveAsync };
export { copyAsync };
export function makeDirectoryAsync(arg0) {
  return _makeDirectoryAsync(...arguments);
}
export function readDirectoryAsync(arg0) {
  return _readDirectoryAsync(...arguments);
}
export function getFreeDiskStorageAsync() {
  return _getFreeDiskStorageAsync(...arguments);
}
export function getTotalDiskCapacityAsync() {
  return _getTotalDiskCapacityAsync(...arguments);
}
export function downloadAsync(arg0, arg1) {
  return _downloadAsync(...arguments);
}
export function uploadAsync(arg0, arg1) {
  return _uploadAsync(...arguments);
}
export function createDownloadResumable(arg0, arg1, arg2, arg3, arg4) {
  const tmp = new closure_13(arg0, arg1, arg2, arg3, arg4);
  return tmp;
}
export function createUploadTask(arg0, arg1, arg2, arg3) {
  const tmp = new closure_12(arg0, arg1, arg2, arg3);
  return tmp;
}
export { FileSystemCancellableNetworkTask_export as FileSystemCancellableNetworkTask };
export { UploadTask_export as UploadTask };
export { DownloadResumable_export as DownloadResumable };
export const StorageAccessFramework = obj8;
