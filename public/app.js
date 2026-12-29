(() => {
  const form = document.getElementById("pick-form");
  const optionInput = document.getElementById("option-count");
  const pickInput = document.getElementById("pick-count");
  const messageEl = document.getElementById("message");
  const resultEl = document.getElementById("result");

  function parseWholeNumber(raw) {
    const text = String(raw).trim();
    if (!/^-?\d+$/.test(text)) return null;
    const value = Number(text);
    if (!Number.isInteger(value)) return null;
    return value;
  }

  function showMessage(text) {
    messageEl.hidden = false;
    messageEl.textContent = text;
  }

  function clearMessage() {
    messageEl.hidden = true;
    messageEl.textContent = "";
  }

  function clearResult() {
    resultEl.replaceChildren();
  }

  function showResult(numbers) {
    clearResult();
    for (const number of numbers) {
      const chip = document.createElement("div");
      chip.className = "chip";
      chip.textContent = String(number);
      resultEl.append(chip);
    }
  }

  function reject(text) {
    clearResult();
    showMessage(text);
  }

  function randomIndex(max) {
    const limit = Math.floor(0x100000000 / max) * max;
    const buffer = new Uint32Array(1);
    let value = 0;
    do {
      crypto.getRandomValues(buffer);
      value = buffer[0];
    } while (value >= limit);
    return value % max;
  }

  function pickUnique(optionCount, pickCount) {
    const pool = [];
    for (let n = 1; n <= optionCount; n += 1) pool.push(n);
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = randomIndex(i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, pickCount).sort((a, b) => a - b);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const optionCount = parseWholeNumber(optionInput.value);
    if (optionCount === null) {
      reject("Enter a whole number for option count.");
      return;
    }
    if (optionCount < 1 || optionCount > 100) {
      reject("Option count must be from 1 through 100.");
      return;
    }

    const pickCount = parseWholeNumber(pickInput.value);
    if (pickCount === null) {
      reject("Enter a whole number for pick count.");
      return;
    }
    if (pickCount < 1 || pickCount > optionCount) {
      reject("Pick count must be from 1 through " + optionCount + ".");
      return;
    }

    clearMessage();
    showResult(pickUnique(optionCount, pickCount));
  });
})();
