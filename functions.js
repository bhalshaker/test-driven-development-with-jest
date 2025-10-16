const dataTypeError = 'Error: Invalid data type passed into function';

const addTwoNumbers = (num1, num2) => {
  if (typeof num1 === 'number' && typeof num2 === 'number') {
    return num1 + num2;
  } else {
    return dataTypeError;
  }
};

module.exports = { addTwoNumbers, dataTypeError };