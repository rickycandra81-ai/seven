// Module ID: 371
// Function ID: 5464
// Dependencies: []

// Module 371
function infoLog() {
  const items = [...arguments];
  return console.log.apply(items);
}

export default infoLog;
