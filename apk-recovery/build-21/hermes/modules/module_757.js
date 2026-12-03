// Module ID: 757
// Function ID: 8524
// Dependencies: [76, 67, 523, 756, 758, 759]

// Module 757
import _asyncToGenerator2 from "_asyncToGenerator" /* 67 */;
import _objectWithoutProperties2 from "_objectWithoutProperties" /* 76 */;
import _mod756 from "module_756" /* 756 */;
import module_523 from "module_523" /* 523 */;
import module_758 from "module_758" /* 758 */;
import module_759 from "module_759" /* 759 */;

function scheduleNotificationAsync(identifier) {
  return _scheduleNotificationAsync(...arguments);
}
async function _scheduleNotificationAsync(arg0) {
  let defaultResult;
  if (module_756.default.scheduleNotificationAsync) {
    let identifier = arg0.identifier;
    scheduleNotificationAsync = module_756.default.scheduleNotificationAsync;
    const _default = module_756.default;
    if (identifier == null) {
      const uuid = module_523.uuid;
      identifier = uuid.v4();
    }
    const content = arg0.content;
    return yield scheduleNotificationAsync(identifier, content, closure_2_10(arg0.trigger));
  } else {
    const UnavailabilityError = module_523.UnavailabilityError;
    const prototype = UnavailabilityError.prototype;
    const self = this;
    const self2 = this;
    const unavailabilityError = new UnavailabilityError("Notifications", "scheduleNotificationAsync");
    throw unavailabilityError;
  }
}
function parseTrigger(channelId) {
  let tmp18;
  if (channelId === null) {
    return null;
  } else if (channelId === undefined) {
    const _TypeError2 = TypeError;
    const prototype2 = TypeError.prototype;
    const self3 = this;
    const self4 = this;
    const typeError = new TypeError("Encountered an `undefined` notification trigger. If you want to trigger the notification immediately, pass in an explicit `null` value.");
    throw typeError;
  } else if (module_759.hasValidTriggerObject(channelId)) {
    const tmp5 = parseDateTrigger(channelId);
    if (tmp5) {
      return tmp5;
    } else {
      const tmp7 = parseCalendarTrigger(channelId);
      if (tmp7) {
        return tmp7;
      } else {
        const tmp9 = parseDailyTrigger(channelId);
        if (tmp9) {
          return tmp9;
        } else {
          const tmp11 = parseWeeklyTrigger(channelId);
          if (tmp11) {
            return tmp11;
          } else {
            const tmp13 = parseMonthlyTrigger(channelId);
            if (tmp13) {
              return tmp13;
            } else {
              const tmp15 = parseYearlyTrigger(channelId);
              if (tmp15) {
                return tmp15;
              } else {
                const tmp17 = parseTimeIntervalTrigger(channelId);
                if (tmp17) {
                  return tmp17;
                } else {
                  const obj = { type: "channel", channelId: tmp18 };
                  tmp18 = undefined;
                  if (typeof channelId === "object") {
                    if (channelId !== null) {
                      const _Date = Date;
                      if (!(channelId instanceof Date)) {
                        channelId = undefined;
                        if (channelId != null) {
                          channelId = channelId.channelId;
                        }
                        tmp18 = channelId;
                      }
                    }
                  }
                  return obj;
                }
              }
            }
          }
        }
      }
    }
  } else {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError1 = new TypeError("The `trigger` object you provided is invalid. It needs to contain a `type` or `channelId` entry. Refer to the documentation to update your code: https://docs.expo.dev/versions/latest/sdk/notifications/#notificationtriggerinput");
    throw typeError1;
  }
}
function parseCalendarTrigger(type) {
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.CALENDAR) {
          const repeats = type.repeats;
          const obj = {};
          const merged = Object.assign(_objectWithoutProperties.default(type, closure_0));
          obj["repeats"] = repeats;
          obj["type"] = "calendar";
          return obj;
        }
      }
    }
  }
}
function parseDateTrigger(type) {
  if (!(type instanceof Date)) {
    if (typeof type !== "number") {
      if (typeof type === "object") {
        if (type !== null) {
          if ("type" in type) {
            if (type.type === module_758.SchedulableTriggerInputTypes.DATE) {
              if ("date" in type) {
                const obj = { type: "date", timestamp: toTimestamp(type.date) };
                if (type.channelId) {
                  obj.channelId = type.channelId;
                }
                return obj;
              }
            }
          }
        }
      }
    }
  }
  console.warn("You are using a deprecated parameter type (" + type + ") for the notification trigger. Use \"{ type: 'date', date: someValue }\" instead.");
  const obj2 = { type: "date", timestamp: toTimestamp(type) };
  return obj2;
}
function toTimestamp(date) {
  return date instanceof Date ? date.getTime() : date;
}
function parseDailyTrigger(type) {
  let hour;
  let minute;
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.DAILY) {
          validateDateComponentsInTrigger(type, ["hour", "minute"]);
          const obj = { type: "daily", hour, minute };
          hour = type.hour;
          if (hour == null) {
            hour = c7;
          }
          minute = type.minute;
          if (minute == null) {
            minute = c7;
          }
          if (type.channelId) {
            obj.channelId = type.channelId;
          }
          return obj;
        }
      }
    }
  }
}
function parseWeeklyTrigger(type) {
  let hour;
  let minute;
  let weekday;
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.WEEKLY) {
          validateDateComponentsInTrigger(type, ["weekday", "hour", "minute"]);
          const obj = { type: "weekly", weekday, hour, minute };
          weekday = type.weekday;
          if (weekday == null) {
            weekday = c7;
          }
          hour = type.hour;
          if (hour == null) {
            hour = c7;
          }
          minute = type.minute;
          if (minute == null) {
            minute = c7;
          }
          if (type.channelId) {
            obj.channelId = type.channelId;
          }
          return obj;
        }
      }
    }
  }
}
function parseMonthlyTrigger(type) {
  let day;
  let hour;
  let minute;
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.MONTHLY) {
          validateDateComponentsInTrigger(type, ["day", "hour", "minute"]);
          const obj = { type: "monthly", day, hour, minute };
          day = type.day;
          if (day == null) {
            day = c7;
          }
          hour = type.hour;
          if (hour == null) {
            hour = c7;
          }
          minute = type.minute;
          if (minute == null) {
            minute = c7;
          }
          if (type.channelId) {
            obj.channelId = type.channelId;
          }
          return obj;
        }
      }
    }
  }
}
function parseYearlyTrigger(type) {
  let day;
  let hour;
  let minute;
  let month;
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.YEARLY) {
          validateDateComponentsInTrigger(type, ["month", "day", "hour", "minute"]);
          const obj = { type: "yearly", month, day, hour, minute };
          month = type.month;
          if (month == null) {
            month = c7;
          }
          day = type.day;
          if (day == null) {
            day = c7;
          }
          hour = type.hour;
          if (hour == null) {
            hour = c7;
          }
          minute = type.minute;
          if (minute == null) {
            minute = c7;
          }
          if (type.channelId) {
            obj.channelId = type.channelId;
          }
          return obj;
        }
      }
    }
  }
}
function parseTimeIntervalTrigger(type) {
  let repeats;
  if (type !== null) {
    if (typeof type === "object") {
      if ("type" in type) {
        if (type.type === module_758.SchedulableTriggerInputTypes.TIME_INTERVAL) {
          if ("seconds" in type) {
            if (typeof type.seconds === "number") {
              const obj = { type: "timeInterval", repeats };
              ({ seconds: obj.seconds, repeats } = type);
              if (repeats == null) {
                repeats = false;
              }
              if (type.channelId) {
                obj.channelId = type.channelId;
              }
              return obj;
            }
          }
        }
      }
    }
  }
}
function validateDateComponentsInTrigger(type, arr) {
  const item = arr.forEach(function(item) {
    if (item in type) {
      if (typeof type[item] !== "number") {
        const _TypeError2 = TypeError;
        const _HermesInternal7 = HermesInternal;
        const prototype8 = TypeError.prototype;
        const self15 = this;
        const self16 = this;
        const typeError = new TypeError("The " + item + " parameter should be a number");
        throw typeError;
      } else if ("month" === item) {
        const month2 = type.month;
        const _RangeError5 = RangeError;
        const _HermesInternal6 = HermesInternal;
        const prototype7 = RangeError.prototype;
        const self13 = this;
        const self14 = this;
        const rangeError = new RangeError("The month parameter needs to be between 0 and 11. Found: " + month2);
        throw rangeError;
      } else if ("day" === item) {
        let month;
        const day = type.day;
        if (type.month !== undefined) {
          month = type.month;
        } else {
          const _Date = Date;
          const prototype5 = Date.prototype;
          const self9 = this;
          const self10 = this;
          const date = new Date();
          month = date.getMonth();
        }
        const _RangeError4 = RangeError;
        const _HermesInternal5 = HermesInternal;
        const prototype6 = RangeError.prototype;
        const self11 = this;
        const self12 = this;
        const tmp21 = daysInMonth(month);
        const rangeError1 = new RangeError("The day parameter for month " + month + " must be between 1 and " + tmp21 + ". Found: " + day);
        throw rangeError1;
      } else if ("weekday" === item) {
        const weekday = type.weekday;
        const _RangeError3 = RangeError;
        const _HermesInternal4 = HermesInternal;
        const prototype4 = RangeError.prototype;
        const self7 = this;
        const self8 = this;
        const rangeError2 = new RangeError("The weekday parameter needs to be between 1 and 7. Found: " + weekday);
        throw rangeError2;
      } else if ("hour" === item) {
        const hour = type.hour;
        const _RangeError2 = RangeError;
        const _HermesInternal3 = HermesInternal;
        const prototype3 = RangeError.prototype;
        const self5 = this;
        const self6 = this;
        const rangeError3 = new RangeError("The hour parameter needs to be between 0 and 23. Found: " + hour);
        throw rangeError3;
      } else if ("minute" === item) {
        const minute = type.minute;
        const _RangeError = RangeError;
        const _HermesInternal2 = HermesInternal;
        const prototype2 = RangeError.prototype;
        const self3 = this;
        const self4 = this;
        const rangeError4 = new RangeError("The minute parameter needs to be between 0 and 59. Found: " + minute);
        throw rangeError4;
      }
    } else {
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const typeError1 = new TypeError("The " + item + " parameter needs to be present");
      throw typeError1;
    }
  });
}
function daysInMonth() {
  let num = 0;
  if (arguments.length > 0) {
    num = 0;
    if (arguments[0] !== undefined) {
      num = arguments[0];
    }
  }
  let num2;
  if (arguments.length > 1) {
    num2 = arguments[1];
  }
  const _Date = Date;
  if (num2 == null) {
    num2 = 2000;
  }
  const _Date1 = new _Date(num2, num + 1, 0);
  return _Date1.getDate();
}
let closure_0 = ["repeats"];
const _objectWithoutProperties = _interopDefault(_objectWithoutProperties2);
const _asyncToGenerator = _interopDefault(_asyncToGenerator2);
const module_756 = _interopDefault(_mod756);
let c7 = -9999;

export default scheduleNotificationAsync;
export { parseTrigger };
