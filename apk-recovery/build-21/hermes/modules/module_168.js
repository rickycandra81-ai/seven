// Module ID: 168
// Function ID: 2055
// Dependencies: []
// Exports: getComposedPath, getCurrentTarget, getEventPhase, getInPassiveListenerFlag, getIsTrusted, getStopImmediatePropagationFlag, getStopPropagationFlag, getTarget, setComposedPath, setCurrentTarget, setEventPhase, setInPassiveListenerFlag, setIsTrusted, setStopImmediatePropagationFlag, setStopPropagationFlag, setTarget

// Module 168
let closure_0 = Symbol("composedPath");
let closure_1 = Symbol("currentTarget");
let closure_2 = Symbol("eventPhase");
let closure_3 = Symbol("inPassiveListenerFlag");
let closure_4 = Symbol("isTrusted");
let closure_5 = Symbol("stopPropagationFlag");
let closure_6 = Symbol("stopPropagationFlag");
let closure_7 = Symbol("target");

export const COMPOSED_PATH_KEY = closure_0;
export const CURRENT_TARGET_KEY = closure_1;
export const EVENT_PHASE_KEY = closure_2;
export const IN_PASSIVE_LISTENER_FLAG_KEY = closure_3;
export const IS_TRUSTED_KEY = closure_4;
export const STOP_IMMEDIATE_PROPAGATION_FLAG_KEY = closure_5;
export const STOP_PROPAGATION_FLAG_KEY = closure_6;
export const TARGET_KEY = closure_7;
export function getCurrentTarget(arg0) {
  return arg0[closure_1];
}
export function setCurrentTarget(arg0, arg1) {
  arg0[closure_1] = arg1;
}
export function getComposedPath(arg0) {
  return arg0[closure_0];
}
export function setComposedPath(bubbles, arr) {
  bubbles[closure_0] = arr;
}
export function getEventPhase(arg0) {
  return arg0[closure_2];
}
export function setEventPhase(arg0, arg1) {
  arg0[closure_2] = arg1;
}
export function getInPassiveListenerFlag(self) {
  return self[closure_3];
}
export function setInPassiveListenerFlag(type, arg1) {
  type[closure_3] = arg1;
}
export function getIsTrusted(arg0) {
  return arg0[closure_4];
}
export function setIsTrusted(defaultPrevented, arg1) {
  defaultPrevented[closure_4] = arg1;
}
export function getStopImmediatePropagationFlag(type) {
  return type[closure_5];
}
export function setStopImmediatePropagationFlag(bubbles, arg1) {
  bubbles[closure_5] = arg1;
}
export function getStopPropagationFlag(bubbles) {
  return bubbles[closure_6];
}
export function setStopPropagationFlag(bubbles, arg1) {
  bubbles[closure_6] = arg1;
}
export function getTarget(arg0) {
  return arg0[closure_7];
}
export function setTarget(bubbles, arg1) {
  bubbles[closure_7] = arg1;
}
