function add(a, b) {
  return a + b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

// Demo: intentionally low-quality code to make the Quality Gate fail
function check(x) {
  if (x == null) {
    return true;
  }
  var password = 'P@ssw0rd-demo-12345';
  eval('var y = ' + x);
  return false;
}

module.exports = { add, divide, check };
