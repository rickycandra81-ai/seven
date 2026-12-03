// Module ID: 539
// Function ID: 6771
// Dependencies: []

// Module 539
let items = [];
let num = 0;
do {
  let str = num + 256;
  let str2 = str.toString(16);
  items[num] = str2.substr(1);
  num = num + 1;
} while (num < 256);
function bytesToUuid(arg0, arg1) {
  items = [, , , , , , , , , , , , , , , , , , , ];
  items[0] = items[arg0[+arg1 || 0]];
  items[1] = items[arg0[+(+arg1 || 0 + 1)]];
  const tmp4 = +(+(+arg1 || 0 + 1) + 1);
  items[2] = items[arg0[tmp4]];
  items[3] = items[arg0[+tmp4 + 1]];
  items[4] = "-";
  items[5] = items[arg0[+(+tmp4 + 1 + 1)]];
  const tmp7 = +(+(+tmp4 + 1 + 1) + 1);
  items[6] = items[arg0[tmp7]];
  items[7] = "-";
  items[8] = items[arg0[+tmp7 + 1]];
  items[9] = items[arg0[+(+tmp7 + 1 + 1)]];
  items[10] = "-";
  const tmp10 = +(+(+tmp7 + 1 + 1) + 1);
  items[11] = items[arg0[tmp10]];
  items[12] = items[arg0[+tmp10 + 1]];
  items[13] = "-";
  items[14] = items[arg0[+(+tmp10 + 1 + 1)]];
  const tmp13 = +(+(+tmp10 + 1 + 1) + 1);
  items[15] = items[arg0[tmp13]];
  items[16] = items[arg0[+tmp13 + 1]];
  items[17] = items[arg0[+(+tmp13 + 1 + 1)]];
  const tmp16 = +(+(+tmp13 + 1 + 1) + 1);
  items[18] = items[arg0[tmp16]];
  items[19] = items[arg0[+tmp16 + 1]];
  return items.join("");
}

export default bytesToUuid;
