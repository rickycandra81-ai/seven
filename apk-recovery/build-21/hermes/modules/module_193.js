// Module ID: 193
// Function ID: 2830
// Dependencies: []

// Module 193
if (global.window === undefined) {
  global.window = global;
}
if (global.self === undefined) {
  global.self = global;
}
global.process = global.process || {};
let env = global.process.env;
const _process = global.process;
if (!env) {
  env = {};
}
_process.env = env;
if (!global.process.env.NODE_ENV) {
  global.process.env.NODE_ENV = "production";
}
