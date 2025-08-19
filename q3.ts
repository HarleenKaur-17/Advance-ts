//ques 3
function findMax(arr: number[]): number | null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

const val: number[] = [5, 10, 3];
const empty: number[] = [];

console.log(findMax(val)); 
console.log(findMax(empty));  
