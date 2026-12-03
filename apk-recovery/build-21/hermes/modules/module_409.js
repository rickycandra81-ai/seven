// Module ID: 409
// Function ID: 5846
// Dependencies: []

// Module 409
function splitLayoutProps(arg0) {
  let obj = null;
  let obj2 = null;
  if (arg0 != null) {
    obj = {};
    obj2 = {};
    const _Object = Object;
    const keys = Object.keys(arg0);
    const iter = keys[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if ("margin" !== nextResult) {
        if ("marginHorizontal" !== nextResult) {
          if ("marginVertical" !== nextResult) {
            if ("marginBottom" !== nextResult) {
              if ("marginTop" !== nextResult) {
                if ("marginLeft" !== nextResult) {
                  if ("marginRight" !== nextResult) {
                    if ("flex" !== nextResult) {
                      if ("flexGrow" !== nextResult) {
                        if ("flexShrink" !== nextResult) {
                          if ("flexBasis" !== nextResult) {
                            if ("alignSelf" !== nextResult) {
                              if ("height" !== nextResult) {
                                if ("minHeight" !== nextResult) {
                                  if ("maxHeight" !== nextResult) {
                                    if ("width" !== nextResult) {
                                      if ("minWidth" !== nextResult) {
                                        if ("maxWidth" !== nextResult) {
                                          if ("position" !== nextResult) {
                                            if ("left" !== nextResult) {
                                              if ("right" !== nextResult) {
                                                if ("bottom" !== nextResult) {
                                                  if ("top" !== nextResult) {
                                                    if ("transform" !== nextResult) {
                                                      if ("transformOrigin" !== nextResult) {
                                                        if ("rowGap" !== nextResult) {
                                                          if ("columnGap" !== nextResult) {
                                                            if ("gap" !== nextResult) {
                                                              obj2[tmp3] = arg0[tmp3];
                                                            }
                                                            continue;
                                                          }
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      obj[tmp3] = arg0[tmp3];
    }
  }
  return { outer: obj, inner: obj2 };
}

export default splitLayoutProps;
