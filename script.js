const game = document.getElementById("game");
const totalCells = 100; // 10×10 のマス

// --- マス生成 ---
for (let i = 1; i <= totalCells; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.textContent = i;
  cell.dataset.num = i;
  game.appendChild(cell);
}

// --- 判定関数 ---
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function isPerfectNumber(n) {
  if (n < 2) return false;
  let sum = 1;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      sum += i;
      if (i !== n / i) sum += n / i;
    }
  }
  return sum === n;
}

function highlight() {
  const command = document.getElementById("command").value.trim();
  const cells = document.querySelectorAll(".cell");

  // リセット
  cells.forEach(cell => cell.classList.remove("highlight"));

  // --- 各条件判定 ---
  cells.forEach(cell => {
    const num = parseInt(cell.dataset.num);
    let match = false;

    if (command === "偶数" && num % 2 === 0) match = true;
    else if (command === "奇数" && num % 2 === 1) match = true;
    else if (command === "素数" && isPrime(num)) match = true;
    else if (command === "完全数" && isPerfectNumber(num)) match = true;
    else if (/^\d+の倍数$/.test(command)) {
      const base = parseInt(command.match(/^(\d+)の倍数$/)[1]);
      if (num % base === 0) match = true;
    }
    else if (/^\d+以上$/.test(command)) {
      const base = parseInt(command.match(/^(\d+)以上$/)[1]);
      if (num >= base) match = true;
    }
    else if (/^\d+以下$/.test(command)) {
      const base = parseInt(command.match(/^(\d+)以下$/)[1]);
      if (num <= base) match = true;
    }
    else if (command === "整数") {
      match = true; // 1〜100すべて整数
    }

    if (match) cell.classList.add("highlight");
  });

  // --- 特殊コマンド: 乱数 ---
  if (command === "乱数") {
    const randomCount = Math.floor(Math.random() * 10) + 1;
    for (let i = 0; i < randomCount; i++) {
      const rand = Math.floor(Math.random() * totalCells);
      cells[rand].classList.add("highlight");
    }
  }
}

// Enterキーでも実行できるように
document.getElementById("command").addEventListener("keypress", e => {
  if (e.key === "Enter") highlight();
});