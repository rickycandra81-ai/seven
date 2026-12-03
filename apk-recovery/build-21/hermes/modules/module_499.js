// Module ID: 499
// Function ID: 6520
// Dependencies: []

// Module 499
const obj2 = {
  centroidDimension(touchBank, arg1, arg2, arg3) {
    let noCentroid;
    let num4;
    let num5;
    let tmp10;
    touchBank = touchBank.touchBank;
    let tmp = null;
    if (touchBank.numberActiveTouches === 1) {
      tmp = touchBank.touchBank[touchBank.indexOfSingleActiveTouch];
    }
    if (tmp !== null) {
      num4 = 0;
      num5 = 0;
      if (tmp.touchActive) {
        num4 = 0;
        num5 = 0;
        if (tmp.currentTimeStamp > arg1) {
          let currentPageY;
          if (arg3) {
            if (arg2) {
              currentPageY = tmp.currentPageX;
            }
            num4 = currentPageY;
            num5 = 1;
          }
          if (arg3) {
            if (!arg2) {
              currentPageY = tmp.currentPageY;
            }
          }
          if (!arg3) {
            let previousPageY2;
            if (arg2) {
              previousPageY2 = tmp.previousPageX;
            }
            currentPageY = previousPageY2;
          }
          previousPageY2 = tmp.previousPageY;
        }
      }
    } else {
      num5 = 0;
      let num2 = 0;
      let num3 = 0;
      let num = 0;
      num4 = 0;
      if (0 < touchBank.length) {
        do {
          let tmp2 = touchBank[num];
          let sum = num2;
          let sum1 = num3;
          let tmp9 = tmp10;
          if (tmp2 !== null) {
            sum = num2;
            sum1 = num3;
            tmp9 = tmp10;
            if (tmp2 !== undefined) {
              sum = num2;
              sum1 = num3;
              tmp9 = tmp10;
              if (tmp2.touchActive) {
                sum = num2;
                sum1 = num3;
                tmp9 = tmp10;
                if (tmp2.currentTimeStamp >= arg1) {
                  let previousPageY;
                  if (arg3) {
                    if (arg2) {
                      previousPageY = tmp2.currentPageX;
                      sum = num2 + previousPageY;
                      sum1 = num3 + 1;
                      tmp9 = previousPageY;
                    }
                  }
                  if (arg3) {
                    if (!arg2) {
                      previousPageY = tmp2.currentPageY;
                    }
                  }
                  if (!arg3) {
                    if (arg2) {
                      previousPageY = tmp2.previousPageX;
                    }
                  }
                  previousPageY = tmp2.previousPageY;
                }
              }
            }
          }
          num = num + 1;
          num2 = sum;
          num3 = sum1;
          tmp10 = tmp9;
          num4 = sum;
          num5 = sum1;
        } while (num < touchBank.length);
      }
    }
    if (num5 > 0) {
      noCentroid = num4 / num5;
    } else {
      noCentroid = obj2.noCentroid;
    }
    return noCentroid;
  },
  currentCentroidXOfTouchesChangedAfter(touchBank, arg1) {
    return obj2.centroidDimension(touchBank, arg1, true, true);
  },
  currentCentroidYOfTouchesChangedAfter(touchBank, arg1) {
    return obj2.centroidDimension(touchBank, arg1, false, true);
  },
  previousCentroidXOfTouchesChangedAfter(touchBank, arg1) {
    return obj2.centroidDimension(touchBank, arg1, true, false);
  },
  previousCentroidYOfTouchesChangedAfter(touchBank, arg1) {
    return obj2.centroidDimension(touchBank, arg1, false, false);
  },
  currentCentroidX(touchBank) {
    return obj2.centroidDimension(touchBank, 0, true, true);
  },
  currentCentroidY(touchBank) {
    return obj2.centroidDimension(touchBank, 0, false, true);
  },
  noCentroid: -1
};

export default obj2;
