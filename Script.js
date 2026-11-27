const passwordLength = 12;

function generate() {
  const numbers = "0123456789";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const symbols = "!@#$%^&*()_+-=";

  let allowChar = "";
  let password = "";

  allowChar += lowercase;
  allowChar += uppercase;
  allowChar += numbers;
  allowChar += symbols;

  for (let i = 0; i < passwordLength; i++) {
    const random = Math.floor(Math.random() * allowChar.length);

    password += allowChar[random];
  }

  document.getElementById("show").textContent = password;
}

const copyBtnEl = document.getElementById("copy");

function copyBtn() {
  const password = document.getElementById("show").textContent;

  if (password === "" || password === "Click Generate") return;

  navigator.clipboard.writeText(password);

  copyBtnEl.textContent = "Copied ✓";

  setTimeout(() => {
    copyBtnEl.textContent = "Copy";
  }, 2000);
}
