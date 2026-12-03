// Module ID: 639
// Function ID: 7634
// Dependencies: [67]
// Exports: copyAsync, createDownloadResumable, createUploadTask, deleteAsync, deleteLegacyDocumentDirectoryAndroid, downloadAsync, getContentUriAsync, getFreeDiskStorageAsync, getInfoAsync, getTotalDiskCapacityAsync, makeDirectoryAsync, moveAsync, readAsStringAsync, readDirectoryAsync, uploadAsync, writeAsStringAsync

// Module 639
import _asyncToGenerator_mod from "_asyncToGenerator" /* 67 */;

let tmp3;
function errorOnLegacyMethodUse(createDownloadResumable) {
  const combined = "Method " + createDownloadResumable + " imported from \"expo-file-system\" is deprecated.\nYou can migrate to the new filesystem API using \"File\" and \"Directory\" classes or import the legacy API from \"expo-file-system/legacy\".\nAPI reference and examples are available in the filesystem docs: https://docs.expo.dev/versions/v54.0.0/sdk/filesystem/";
  console.warn(combined);
  const error = new Error(combined);
  return error;
}
async function _getInfoAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("getInfoAsync");
  }
}
async function _readAsStringAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("readAsStringAsync");
  }
}
async function _getContentUriAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("getContentUriAsync");
  }
}
async function _writeAsStringAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("writeAsStringAsync");
  }
}
async function _deleteAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("deleteAsync");
  }
}
async function _deleteLegacyDocumentDirectoryAndroid() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("deleteLegacyDocumentDirectoryAndroid");
  }
}
async function _moveAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("moveAsync");
  }
}
async function _copyAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("copyAsync");
  }
}
async function _makeDirectoryAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("makeDirectoryAsync");
  }
}
async function _readDirectoryAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("readDirectoryAsync");
  }
}
async function _getFreeDiskStorageAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("getFreeDiskStorageAsync");
  }
}
async function _getTotalDiskCapacityAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("getTotalDiskCapacityAsync");
  }
}
async function _downloadAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("downloadAsync");
  }
}
async function _uploadAsync() {
  let defaultResult;
  if (obj) {
    return obj.resume();
  } else {
    throw errorOnLegacyMethodUse("uploadAsync");
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
if (!_asyncToGenerator) {
  const obj = { default: _asyncToGenerator };
  tmp3 = obj;
} else {
  tmp3 = _asyncToGenerator;
}
_asyncToGenerator = tmp3;

export function getInfoAsync(arg0) {
  return _getInfoAsync(...arguments);
}
export function readAsStringAsync(arg0) {
  return _readAsStringAsync(...arguments);
}
export function getContentUriAsync(arg0) {
  return _getContentUriAsync(...arguments);
}
export function writeAsStringAsync(arg0, arg1) {
  return _writeAsStringAsync(...arguments);
}
export function deleteAsync(arg0) {
  return _deleteAsync(...arguments);
}
export function deleteLegacyDocumentDirectoryAndroid() {
  return _deleteLegacyDocumentDirectoryAndroid(...arguments);
}
export function moveAsync(arg0) {
  return _moveAsync(...arguments);
}
export function copyAsync(arg0) {
  return _copyAsync(...arguments);
}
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
  throw errorOnLegacyMethodUse("createDownloadResumable");
}
export function createUploadTask(arg0, arg1, arg2, arg3) {
  throw errorOnLegacyMethodUse("createUploadTask");
}
