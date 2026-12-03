// Module ID: 717
// Function ID: 8268
// Name: isBuffer
// Dependencies: []

// Module 717 (isBuffer)

export default function isBuffer(copy) {
  return copy && typeof copy === "object" && typeof copy.copy === "function" && typeof copy.fill === "function" && typeof copy.readUInt8 === "function";
};
