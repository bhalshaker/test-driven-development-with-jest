const dataTypeError = 'Error: Invalid data type passed into function';

const addTwoNumbers = (num1, num2) => {
  if (typeof num1 === 'number' && typeof num2 === 'number') {
    return num1 + num2;
  } else {
    return dataTypeError;
  }
};

const subtractTwoNumbers = (num1,num2)=>{
    if (typeof num1 == 'number' && typeof num2 == 'number') {
        return num1 - num2;
    } else{
        return dataTypeError;
    }
}

const transformString = (string,action)=>{
    if (typeof string =='string' && ['uppercase', 'lowercase'].includes(action)){
        if (action=='uppercase'){
            return string.toUpperCase()
        }
        if (action=='lowercase'){
            return string.toLowerCase()
        }

    } else {
        return dataTypeError;
    }
}

const divisibleBy5=(num)=>{
    if (typeof num === 'number'){
        return num % 5 === 0
    }
    else{
        return dataTypeError;
    }
}

module.exports = { addTwoNumbers,subtractTwoNumbers,transformString,divisibleBy5, dataTypeError };