//ques 2
function sumArray(numbers : number[]):number { // return type number 
  return numbers.reduce((acc, num) => acc + num, 0);
}

const nums : number[] = [3, 7, 9];
console.log(sumArray(nums));
