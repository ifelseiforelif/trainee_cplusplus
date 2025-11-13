const tasks = [
  {
    title: "Просте виведення",
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, world!";
    return 0;
}`,
    output: "Hello, world!",
  },
  {
    title: "Сума чисел",
    code: `#include <iostream>
using namespace std;

int main() {
    int a = 3, b = 4;
    cout << a + b;
    return 0;
}`,
    output: "7",
  },
  {
    title: "Просте виведення",
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, world!";
    return 0;
}`,
    output: "Hello, world!",
  },
  {
    title: "Сума чисел",
    code: `#include <iostream>
using namespace std;

int main() {
    int a = 3, b = 4;
    cout << a + b;
    return 0;
}`,
    output: "7",
  },
  {
    title: "Створення і виведення масиву",
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    for (int i = 0; i < 5; i++) {
        cout << arr[i] << " ";
    }
    return 0;
}`,
    output: "1 2 3 4 5 ",
  },
  {
    title: "Сума елементів масиву",
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[4] = {2, 4, 6, 8};
    int sum = 0;
    for (int i = 0; i < 4; i++) {
        sum += arr[i];
    }
    cout << sum;
    return 0;
}`,
    output: "20",
  },
  {
    title: "Добуток елементів масиву",
    code: `#include <iostream>
using namespace std;

int main() {
    int arr[3] = {2, 3, 4};
    int product = 1;
    for (int i = 0; i < 3; i++) {
        product *= arr[i];
    }
    cout << product;
    return 0;
}`,
    output: "24",
  },
];

let currentTask = 4;

const taskTitle = document.getElementById("task-title");
const targetCode = document.getElementById("target-code");
const input = document.getElementById("input");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");

function loadTask(index) {
  const task = tasks[index];
  taskTitle.textContent = `Завдання ${index + 1}: ${task.title}`;
  targetCode.textContent = task.code;
  input.value = "";
  input.disabled = false;
  input.className = "";
  result.innerHTML = "";
  nextBtn.disabled = true;
}
loadTask(currentTask);

// ✅ підтримка TAB
input.addEventListener("keydown", (e) => {
  // ❌ Забороняємо Ctrl+V / Ctrl+C / Ctrl+X
  if (
    (e.ctrlKey || e.metaKey) &&
    ["v", "c", "x"].includes(e.key.toLowerCase())
  ) {
    e.preventDefault();
    return;
  }

  if (e.key === "Tab") {
    e.preventDefault();
    const start = input.selectionStart;
    const end = input.selectionEnd;
    const value = input.value;
    input.value = value.substring(0, start) + "    " + value.substring(end);
    input.selectionStart = input.selectionEnd = start + 4;
  }
});

// ✅ Забороняємо вставку будь-яким способом
["paste", "copy", "cut", "drop", "dragover"].forEach((evt) => {
  input.addEventListener(evt, (e) => e.preventDefault());
});

// ✅ Забороняємо праву кнопку
document.addEventListener("contextmenu", (e) => e.preventDefault());
// Нормалізуємо текст
function normalize(str) {
  return str.replace(/\r/g, "").trimEnd();
}
// ✅ перевірка правильності коду
input.addEventListener("input", () => {
  const typed = normalize(input.value);
  const code = normalize(tasks[currentTask].code);

  if (code.startsWith(typed)) {
    input.classList.remove("wrong");
    input.classList.add("correct");
  } else {
    input.classList.remove("correct");
    input.classList.add("wrong");
  }

  if (typed === code) {
    input.disabled = true;
    result.innerHTML = `✅ Програма виведе: <code>${tasks[currentTask].output}</code>`;
    nextBtn.disabled = currentTask === tasks.length - 1;
  }
});

// 🔹 Кнопка "Наступне завдання"
nextBtn.addEventListener("click", () => {
  if (currentTask < tasks.length - 1) {
    currentTask++;
    loadTask(currentTask);
  }
});
