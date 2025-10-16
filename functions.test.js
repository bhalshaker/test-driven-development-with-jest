const { addTwoNumbers,subtractTwoNumbers,transformString,divisibleBy5, dataTypeError } = require('./functions');

describe('addTwoNumbers', () => {
  it('adds two numbers together', () => {
    expect(addTwoNumbers(1, 2)).toBe(3);
    expect(addTwoNumbers(1.5, 2)).toBe(3.5);
  });

  it('returns an error message if incorrect data types are passed', () => {
    expect(addTwoNumbers(1, '1')).toBe(dataTypeError);
    expect(addTwoNumbers(1, {})).toBe(dataTypeError);
    expect(addTwoNumbers([], {})).toBe(dataTypeError);
  });
});
describe('subtractTwoNumbers', () => {
  it('subtracts second number from first', () => {
    expect(subtractTwoNumbers(3, 1)).toBe(2);
    expect(subtractTwoNumbers(27, 7)).toBe(20);
    expect(subtractTwoNumbers(5.5, 3.5)).toBe(2);
  });

  it('returns an error message if incorrect data types are passed', () => {
    expect(subtractTwoNumbers(1, '1')).toBe(dataTypeError);
    expect(subtractTwoNumbers(11, {})).toBe(dataTypeError);
    expect(subtractTwoNumbers([], {})).toBe(dataTypeError);
  });
});

describe('transformString', () => {
  it('should take a string and return it in uppercase', () => {
    expect(transformString('hello', 'uppercase')).toBe('HELLO');
    expect(transformString('lOuDeR pLeAsE', 'uppercase')).toBe('LOUDER PLEASE');
  });

  it('should take a string and return it in lowercase', () => {
    expect(transformString('GOODBYE', 'lowercase')).toBe('goodbye');
    expect(transformString('QuIeTeR pLeAsE', 'lowercase')).toBe(
      'quieter please'
    );
  });

  it('returns an error message if incorrect data types are passed', () => {
    expect(transformString(123, 'uppercase')).toBe(dataTypeError);
    expect(transformString([], 'uppercase')).toBe(dataTypeError);
  });
});

describe('divisibleBy5', () => {
  it('should return true if the number is divisible by 5', () => {
    expect(divisibleBy5(15)).toBe(true);
    expect(divisibleBy5(45)).toBe(true);
    expect(divisibleBy5(5)).toBe(true);
  });

  it('should return false if the number is not divisible by 5', () => {
    expect(divisibleBy5(7)).toBe(false);
    expect(divisibleBy5(13)).toBe(false);
    expect(divisibleBy5(29)).toBe(false);
  });

  it('returns an error message if incorrect data types are passed', () => {
    expect(divisibleBy5('surprise!')).toBe(dataTypeError);
    expect(divisibleBy5({})).toBe(dataTypeError);
  });
});
