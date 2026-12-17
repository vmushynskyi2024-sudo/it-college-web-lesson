// Варіант 1
function calculateSum(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

const multiply = function (a, b) {
  return a * b;
};

const power = (a, b) => a ** b;

function harmonicSeries(n) {
  if (n <= 1) return 1;
  return 1 / n + harmonicSeries(n - 1);
}

function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

function applyFunction(value, fn) {
  return fn(value);
}

function processSet(set, callback) {
  const result = [];
  for (const item of set) result.push(callback(item));
  return result;
}

// Варіант 2
function findMax(a, b) {
  return a >= b ? a : b;
}

const subtract = function (a, b) {
  return a - b;
};

const sqrt = (n) => Math.sqrt(n);

function geometricProgression(n, a, r) {
  if (n <= 1) return a;
  return a * (r ** (n - 1)) + geometricProgression(n - 1, a, r);
}

function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

function applyOperation(a, b, fn) {
  return fn(a, b);
}

const mul3 = createMultiplier(3);
const mul5 = createMultiplier(5);
const set1 = new Set([3, 5, 7, 9, 15]);

const div3 = createDivider(3);
const div5 = createDivider(5);
const set2 = new Set([15, 30, 45, 60]);

console.log("=== Варіант 1 (Василь Мушинський, КН-310, #15) ===");
console.log("calculateSum(15):", calculateSum(15));
console.log("multiply(15, 4):", multiply(15, 4));
console.log("power(3, 3):", power(3, 3));
console.log("harmonicSeries(8):", harmonicSeries(8).toFixed(4));
console.log("createMultiplier(3)(15) / (5)(15):", mul3(15), "/", mul5(15));
console.log("applyFunction(15, x => x * 2):", applyFunction(15, (x) => x * 2));
console.log("processSet(set1, x => x + 5):", processSet(set1, (x) => x + 5));

console.log("\n=== Варіант 2 ===");
console.log("findMax(15, 29):", findMax(15, 29));
console.log("subtract(40, 15):", subtract(40, 15));
console.log("sqrt(225):", sqrt(225));
console.log("geometricProgression(4, 5, 2):", geometricProgression(4, 5, 2));
console.log("createDivider(3)(45) / (5)(45):", div3(45), "/", div5(45));
console.log("applyOperation(15, 10, (a,b) => a + b):", applyOperation(15, 10, (a, b) => a + b));
console.log("processSet(set2, x => x / 15):", processSet(set2, (x) => x / 15));

if (typeof document !== "undefined") {
  const mount = (id, rows) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = rows
      .map(
        ([label, expr, val]) => `
      <div class="fn-row">
        <div><strong>${label}</strong> <code>${expr}</code></div>
        <span class="fn-val">${val}</span>
      </div>`
      )
      .join("");
  };

  mount("v1-box", [
    ["1. Сума 1..n", "calculateSum(15)", calculateSum(15)],
    ["2. Множення", "multiply(15, 4)", multiply(15, 4)],
    ["3. Степінь", "power(3, 3)", power(3, 3)],
    ["4. Гармонічний ряд", "harmonicSeries(8)", harmonicSeries(8).toFixed(4)],
    ["5. Замикання-множник", "mul3(15) / mul5(15)", `${mul3(15)} / ${mul5(15)}`],
    ["6. applyFunction", "applyFunction(15, x => x * 2)", applyFunction(15, (x) => x * 2)],
    ["7*. processSet", "processSet({3,5,7,9,15}, x => x+5)", `[${processSet(set1, (x) => x + 5).join(", ")}]`]
  ]);

  mount("v2-box", [
    ["1. Найбільше число", "findMax(15, 29)", findMax(15, 29)],
    ["2. Віднімання", "subtract(40, 15)", subtract(40, 15)],
    ["3. Квадратний корінь", "sqrt(225)", sqrt(225)],
    ["4. Геом. прогресія", "geometricProgression(4, 5, 2)", geometricProgression(4, 5, 2)],
    ["5. Замикання-дільник", "div3(45) / div5(45)", `${div3(45)} / ${div5(45)}`],
    ["6. applyOperation", "applyOperation(15, 10, a + b)", applyOperation(15, 10, (a, b) => a + b)],
    ["7*. processSet", "processSet({15,30,45,60}, x => x/15)", `[${processSet(set2, (x) => x / 15).join(", ")}]`]
  ]);

  const btn = document.getElementById("runBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      const n = Math.max(1, Math.min(25, Number(document.getElementById("inN").value) || 5));
      const a = Number(document.getElementById("inA").value) || 5;
      const b = Number(document.getElementById("inB").value) || 2;
      document.getElementById("outConsole").textContent = [
        `calculateSum(${n})                = ${calculateSum(n)}`,
        `harmonicSeries(${n})              = ${harmonicSeries(n).toFixed(5)}`,
        `multiply(${a}, ${b})               = ${multiply(a, b)}`,
        `power(${a}, ${b})                  = ${power(a, b)}`,
        `findMax(${a}, ${b})                = ${findMax(a, b)}`,
        `geometricProgression(${n}, ${a}, ${b}) = ${geometricProgression(n, a, b)}`
      ].join("\n");
    });
  }
}
