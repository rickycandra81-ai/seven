// Module ID: 634
// Function ID: 7595
// Name: _toArray
// Dependencies: [39, 635, 41, 43]

// Module 634 (_toArray)
import _arrayWithHoles from "_arrayWithHoles" /* 39 */;
import _iterableToArray from "_iterableToArray" /* 635 */;
import _unsupportedIterableToArray from "_unsupportedIterableToArray" /* 41 */;
import _nonIterableRest from "_nonIterableRest" /* 43 */;


export default function _toArray(iterable) {
  const tmp = _arrayWithHoles(iterable) || _iterableToArray(iterable) || _unsupportedIterableToArray(iterable) || _nonIterableRest();
  return tmp;
};
