// PASSWORD GENERATOR

function generatePassword(
  passwordLength,
  includeLowercase,
  includeUppercase,
  includeNumbers,
  includeSymbols
) {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";

  let allowedChars = "";
  let password = "";

  allowedChars += includeLowercase ? lowercaseChars : "";
  allowedChars += includeUppercase ? uppercaseChars : "";
  allowedChars += includeNumbers ? numberChars : "";
  allowedChars += includeSymbols ? symbolChars : "";

  if (passwordLength <= 0) {
    return {
      ok: false,
      message: "Password length must be at least 1",
      password: "",
    };
  }

  if (allowedChars.length === 0) {
    return {
      ok: false,
      message: "Select at least one character set",
      password: "",
    };
  }

  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length);
    password += allowedChars[randomIndex];
  }
  return { ok: true, message: "", password };
}

function estimateStrength(pw) {
  if (!pw) return "-";
  let score = 0;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 12) score++;

  if (score <= 2) return "Weak";
  if (score === 3) return "Moderate";
  return "Strong";
}

// Attach UI behavior only in browsers
if (typeof document !== "undefined" && document.getElementById) {
  const lengthEl = document.getElementById("length");
  const lowerEl = document.getElementById("lowercase");
  const upperEl = document.getElementById("uppercase");
  const numEl = document.getElementById("numbers");
  const symEl = document.getElementById("symbols");
  const genBtn = document.getElementById("generate");
  const copyBtn = document.getElementById("copy");
  const resultEl = document.getElementById("result");
  const strengthEl = document.getElementById("strength");
  const messageEl = document.getElementById("message");

  genBtn.addEventListener("click", () => {
    messageEl.textContent = "";
    const length = parseInt(lengthEl.value, 10) || 0;
    const res = generatePassword(
      length,
      lowerEl.checked,
      upperEl.checked,
      numEl.checked,
      symEl.checked
    );
    if (!res.ok) {
      resultEl.value = "";
      messageEl.textContent = res.message;
      copyBtn.disabled = true;
      strengthEl.textContent = "Strength: -";
      return;
    }
    resultEl.value = res.password;
    strengthEl.textContent = "Strength: " + estimateStrength(res.password);
    copyBtn.disabled = false;
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(resultEl.value);
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
    } catch (err) {
      copyBtn.textContent = "Copy";
    }
  });
}

// Script is designed to run in the browser and is bound to the page controls above.
