let arr = [3, 12, 15, 7, 20, 1];
let count = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 10) {
        count++;
    }
}
console.log("Greater than 10:", count); 

let nums = [5, 1, 5, 7, 5, 3];
let num = 0;

for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 5) {
        num++;
    }
}
console.log("Equal to 5:", num);

let fr = ["hi", "apple", "cat", "sky", "banana"];
let me = 0;

for (let i = 0; i < fr.length; i++) {
    if (fr[i].length > 3) {
        me++;
    }
}
console.log("Length > 3:", me);

let ary = [2, -1, -5, 7, -3, 0];
let mu = 0;

for (let i = 0; i < ary.length; i++) {
    if (ary[i] < 0) {
        mu++;
    }
}
console.log("Negative numbers:", mu);

let array = ["Ali", "Sara", "Arman", "Zaid", "Abee"];
let cou = 0;

for (let i = 0; i < array.length; i++) {
    if (array[i][0] === "A") {
        cou++;
    }
}
console.log("Starts with A:", cou);

let ar = [10, 22, 5, 89, 3];
let max = ar[0];

for (let i = 1; i < ar.length; i++) {
    if (ar[i] > max) {
        max = ar[i];
    }
}
console.log("Max number:", max);

let str = ["hi", "apple", "banana", "sky"];
let long = "";

for (let i = 0; i < str.length; i++) {
    if (str[i].length > long.length) {
        long = str[i];
    }
}
console.log("Longest string:", long);

let strr = ["cat", "hello", "to", "world"];
let short = strr[0];

for (let i = 1; i < strr.length; i++) {
    if (strr[i].length < short.length) {
        short = strr[i];
    }
}
console.log("Shortest string:", short);

let mul = [-10, 3, -2, 8, 1];
let mull = mul[0];

for (let i = 1; i < mul.length; i++) {
    if (Math.abs(mul[i]) < Math.abs(mull)) {
        mull = mul[i];
    }
}
console.log("Closest to zero:", mull)

let ary2 = [2, 14, 7, 20, 13, 8];
let evengt10 = 0;

for (let i = 0; i < ary2.length; i++) {
    if (ary2[i] % 2 === 0 && ary2[i] > 10) {
        evengt10++;
    }
}
console.log("Even & >10:", evengt10);

let arr2 = [-3, 2, -1, 8, 11, -6];
let oddOrNeg = 0;

for (let i = 0; i < arr2.length; i++) {
    if (arr2[i] % 2 !== 0 || arr2[i] < 0) {
        oddOrNeg++;
    }
}
console.log("Odd or Negative:", oddOrNeg);

let v = ["Umair", "Sara", "Ali", "Omar", "Bilal"];
let vowels = ["A", "E", "I", "O", "U"];
let vowelCount = 0;

for (let i = 0; i < v.length; i++) {
    if (vowels.includes(v[i][0])) {
        vowelCount++;
    }
}
console.log("Starts with vowel:", vowelCount);

let q9 = [4, 17, 23, 9, 88, 15];
let max9 = q9[0];
for (let i = 1; i < q9.length; i++) {
    if (q9[i] > max9) {
        max9 = q9[i];
    }
}
console.log(max9);

let q10 = [10, 2, 55, -4, 7, 1];
let min10 = q10[0];
for (let i = 1; i < q10.length; i++) {
    if (q10[i] < min10) {
        min10 = q10[i];
    }
}
console.log(min10);

let q11 = ["sun", "mountain", "sky", "blue"];
let long11 = "";
for (let i = 0; i < q11.length; i++) {
    if (q11[i].length > long11.length) {
        long11 = q11[i];
    }
}
console.log(long11);

let q12 = ["ant", "elephant", "dog", "giraffe"];
let long12 = "";
for (let i = 0; i < q12.length; i++) {
    if (q12[i].length > long12.length) {
        long12 = q12[i];
    }
}
console.log(long12);

let q13 = ["hello", "it", "world", "go"];
let short13 = q13[0];
for (let i = 1; i < q13.length; i++) {
    if (q13[i].length < short13.length) {
        short13 = q13[i];
    }
}
console.log(short13);

let q14 = ["Ali", "Sara", "Mo", "Zaid", "A"];
let short14 = q14[0];
for (let i = 1; i < q14.length; i++) {
    if (q14[i].length < short14.length) {
        short14 = q14[i];
    }
}
console.log(short14);
