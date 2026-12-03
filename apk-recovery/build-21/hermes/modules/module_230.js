// Module ID: 230
// Function ID: 3262
// Dependencies: []
// Exports: getEventHandlerAttribute, setEventHandlerAttribute

// Module 230
function getEventHandlerAttributeMap(removeEventListener) {
  return removeEventListener[closure_0];
}
function setEventHandlerAttributeMap(removeEventListener, map) {
  removeEventListener[closure_0] = map;
}
let closure_0 = Symbol("eventHandlerAttributeMap");

export function getEventHandlerAttribute(removeEventListener, error) {
  let value;
  const obj = getEventHandlerAttributeMap(removeEventListener);
  if (obj != null) {
    value = obj.get(error);
  }
  let handleEvent = null;
  if (value != null) {
    handleEvent = value.handleEvent;
  }
  return handleEvent;
}
export function setEventHandlerAttribute(removeEventListener, error, handleEvent) {
  const tmp = getEventHandlerAttributeMap(removeEventListener);
  let obj = tmp;
  if (tmp != null) {
    const value = obj.get(error);
    if (value) {
      const removed = removeEventListener.removeEventListener(error, value);
      obj.delete(error);
    }
  }
  if (handleEvent != null) {
    if (typeof handleEvent === "function") {
      const obj2 = { handleEvent };
      try {
        const listener = removeEventListener.addEventListener(error, tmp11);
        if (obj == null) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          const map = new Map();
          obj = map;
          setEventHandlerAttributeMap(removeEventListener, map);
        }
        const result = obj.set(error, obj2);
      } catch (err) {
      }
    }
  }
  if (obj != null) {
    if (obj.size === 0) {
      setEventHandlerAttributeMap(removeEventListener, null);
    }
  }
}
