const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Choose input method:");
console.log("1. Paste JSON directly");
console.log("2. Enter path to a JSON file");

rl.question("Enter 1 or 2: ", (method) => {
  if (method.trim() === '1') {
    rl.question("Paste your JSON and press Enter:\n", (userInput) => {
      let input;
      try {
        input = JSON.parse(userInput);
      } catch (err) {
        console.error('Invalid JSON. Please try again.');
        rl.close();
        return;
      }
      processInput(input);
      rl.close();
    });
  } else if (method.trim() === '2') {
    rl.question("Enter the path to your JSON file: ", (filePath) => {
      let input;
      try {
        input = JSON.parse(fs.readFileSync(filePath.trim(), 'utf8'));
      } catch (err) {
        console.error('Error reading file:', err.message);
        rl.close();
        return;
      }
      processInput(input);
      rl.close();
    });
  } else {
    console.log("Invalid option. Please run the script again.");
    rl.close();
  }
});

function processInput(input) {
  function toBase10(value, base) {
    return parseInt(value, base);
  }

  const k = input.keys.k;
  const roots = [];
  let count = 0;

  for (const key in input) {
    if (key !== "keys" && count < k) {
      const root = input[key];
      roots.push(toBase10(root.value, root.base));
      count++;
    }
  }

  // Build matrix k
  const matrix = [];
  for (let i = 0; i < k; i++) {
    const row = [];
    for (let j = 0; j <= k; j++) {   
      row.push(Math.pow(roots[i], j));
    }
    matrix.push(row);
  }

  function solveHomogeneous(matrix) {
    const n = matrix.length;        // number of equations
    const cols = matrix[0].length;  // number of coefficients

    
    for (let i = 0; i < n; i++) {
      matrix[i].push(0);
    }

    // Gaussian elimination
    for (let i = 0; i < n; i++) {
      let maxRow = i;
      for (let k = i + 1; k < n; k++) {
        if (Math.abs(matrix[k][i]) > Math.abs(matrix[maxRow][i])) {
          maxRow = k;
        }
      }
      [matrix[i], matrix[maxRow]] = [matrix[maxRow], matrix[i]];
      for (let k = i + 1; k < n; k++) {
        const c = matrix[k][i] / matrix[i][i];
        for (let j = i; j <= cols; j++) {
          matrix[k][j] -= c * matrix[i][j];
        }
      }
    }

    // Back substitution
    const coeffs = Array(cols).fill(0);
    coeffs[cols - 1] = 1;
    for (let i = n - 1; i >= 0; i--) {
      let sum = 0;
      for (let j = i + 1; j < cols; j++) {
        sum += matrix[i][j] * coeffs[j];
      }
      coeffs[i] = -sum / matrix[i][i];
    }
    return coeffs;
  }

  const coefficients = solveHomogeneous(matrix);

  console.log("Roots (base 10):", roots);
  console.log("Polynomial coefficients (lowest degree to highest):", coefficients);
}
