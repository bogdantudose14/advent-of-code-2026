const fs = require('fs')
const path = require('path')

const input = fs.readFileSync(path.join(__dirname,'input.txt'),'utf8').trim()


const minInstructions = (barcode) => {
  for (let len = 1; len <= barcode.length; len++) {
    const slots = new Array(len).fill(null);
    let ok = true;

    for (let i = 0; i < barcode.length && ok; i++) {
      const letter = barcode[i];
      if (letter === '?') continue;

      const slot = i % len;
      if (slots[slot] === null) slots[slot] = letter;
      else if (slots[slot] !== letter) ok = false;
    }

    if (ok) return len;
  }
};

const totalInstructions = (input) => {
  let total = 0;
  for (const barcode of input.trim().split('\n')) {
    total += minInstructions(barcode);
  }
  return total;
};

console.log(totalInstructions(input));

const giantBarcode = input.trim().split('\n').join('');
console.log(minInstructions(giantBarcode));