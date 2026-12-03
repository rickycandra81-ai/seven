// Module ID: 173
// Function ID: 2132
// Dependencies: []
// Exports: createEntriesIterator, createKeyIterator, createValueIterator

// Module 173

export const createValueIterator = function* createValueIterator(arg0) {
  let num = 0;
  if (0 < arg0.length) {
    yield arg0[num];
    do {
      num = num + 1;
    } while (num < arg0.length);
  }
};
export const createKeyIterator = function* createKeyIterator(arg0) {
  let num = 0;
  if (0 < arg0.length) {
    yield num;
    do {
      num = num + 1;
    } while (num < arg0.length);
  }
};
export const createEntriesIterator = function* createEntriesIterator(arg0) {
  let num = 0;
  if (0 < arg0.length) {
    const items = [num, arg0[num]];
    yield items;
    do {
      num = num + 1;
    } while (num < arg0.length);
  }
};
