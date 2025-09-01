Polynomial Solver
-A Node.js project that computes the coefficients of a polynomial when you provide its roots (even if they’re in different bases).

🚀 Features
-Input can be JSON pasted directly or loaded from a file.
-Converts roots from any base to base 10.
-Uses Gaussian elimination to calculate coefficients.
-Prints both roots and coefficients clearly.

⚡ How to Use
1. Install Node.js

Grab the latest Node.js version from nodejs.org

2. Prepare Your Input
You can either:
-Edit the sample input.json file with your own test case, or
-Paste JSON directly into the terminal when prompted.
-Example input.json
{
  "keys": {
    "n": 4,
    "k": 3
  },
  "1": {
    "base": "10",
    "value": "4"
  },
  "2": {
    "base": "2",
    "value": "111"
  },
  "3": {
    "base": "10",
    "value": "12"
  },
  "6": {
    "base": "4",
    "value": "213"
  }
}

3. Run the Solver
-Open your terminal (or PowerShell on Windows), navigate to the project folder, and run:
-node solvePolynomial.js

When prompted, you can:
-Paste your JSON input, or
-Enter a file path like input.json.

4. View Results
The program outputs:
-Roots converted into base 10.
-polynomial coefficients (from lowest to highest degree).

📝 Notes
-The system of equations is solved using Gaussian elimination.
-For floating-point roots, expect results to be approximate due to rounding.