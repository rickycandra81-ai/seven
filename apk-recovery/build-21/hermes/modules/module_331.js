// Module ID: 331
// Function ID: 4779
// Dependencies: [8, 9, 51]

// Module 331
import _classCallCheck2 from "_classCallCheck" /* 8 */;
import _createClass2 from "_createClass" /* 9 */;
import invariant from "invariant" /* 51 */;

let tasks;

const _classCallCheck = _interopDefault(_classCallCheck2);
const _createClass = _interopDefault(_createClass2);
let closure_3 = (() => {
  class TaskQueue {
    constructor(onMoreTasks) {
      onMoreTasks = onMoreTasks.onMoreTasks;
      TaskQueue.default(this, TaskQueue);
      this._onMoreTasks = onMoreTasks;
      const items = [{ tasks: [], popable: false }];
      this._queueStack = items;
    }
  }
  const entry = {
    key: "enqueue",
    value: function enqueue(arg0) {
      const _getCurrentQueueResult = this._getCurrentQueue();
      _getCurrentQueueResult.push(arg0);
    }
  };
  let items = [entry, , , , , , ];
  const entry1 = {
    key: "enqueueTasks",
    value: function enqueueTasks(arr) {
      const self = this;
      const item = arr.forEach((item) => self.enqueue(item));
    }
  };
  items[1] = entry1;
  const entry2 = {
    key: "cancelTasks",
    value: function cancelTasks(arg0) {
      let closure_0 = arg0;
      const _queueStack = this._queueStack;
      const mapped = _queueStack.map((tasks) => {
        const obj = {};
        const merged = Object.assign(tasks);
        tasks = tasks.tasks;
        obj["tasks"] = tasks.filter((item) => closure_1_0.indexOf(item) === -1);
        return obj;
      });
      this._queueStack = mapped.filter((tasks, index) => tasks.tasks.length > 0 || index === 0);
    }
  };
  items[2] = entry2;
  const entry3 = {
    key: "hasTasksToProcess",
    value: function hasTasksToProcess() {
      return this._getCurrentQueue().length > 0;
    }
  };
  items[3] = entry3;
  const entry4 = {
    key: "processNext",
    value: function processNext() {
      const self = this;
      const _getCurrentQueueResult = this._getCurrentQueue();
      const arr2 = _getCurrentQueueResult;
      if (_getCurrentQueueResult.length) {
        const arr = arr2.shift();
        try {
          if (typeof arr === "object") {
            if (arr.gen) {
              self._genPromise(arr);
            }
          }
          if (typeof arr === "object") {
            if (arr.run) {
              arr.run();
            }
          }
          const _JSON = JSON;
          invariant(typeof arr === "function", "Expected Function, SimpleTask, or PromiseTask, but got:\n" + JSON.stringify(arr, null, 2));
          arr();
        } catch (tmp16) {
          const str4 = arr.name || "";
          tmp16.message = "TaskQueue: Error with task " + str4 + ": " + tmp16.message;
          throw tmp16;
        }
      }
    }
  };
  items[4] = entry4;
  const entry5 = {
    key: "_getCurrentQueue",
    value: function _getCurrentQueue() {
      const self = this;
      if (this._queueStack[this._queueStack.length - 1].popable) {
        if (this._queueStack[this._queueStack.length - 1].tasks.length === 0) {
          if (self._queueStack.length > 1) {
            const _queueStack = self._queueStack;
            _queueStack.pop();
            return self._getCurrentQueue();
          }
        }
      }
      return this._queueStack[this._queueStack.length - 1].tasks;
    }
  };
  items[5] = entry5;
  const entry6 = {
    key: "_genPromise",
    value: function _genPromise(arr) {
      const self = this;
      let closure_1 = arr;
      const _queueStack = this._queueStack;
      _queueStack.push({ tasks: [], popable: false });
      let closure_2 = this._queueStack[this._queueStack.length - 1];
      const genResult = arr.gen();
      const nextPromise = genResult.then(() => {
        closure_2.popable = true;
        if (self.hasTasksToProcess()) {
          self._onMoreTasks();
        }
      });
      nextPromise.catch((error) => {
        let name;
        const timerId = setTimeout(() => {
          error.message = "TaskQueue: Error resolving Promise in task " + name.name + ": " + error.message;
          throw error;
        }, 0);
      });
    }
  };
  items[6] = entry6;
  return _createClass.default(TaskQueue, items);
})();

export default closure_3;
