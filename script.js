const textArea = document.getElementById("text");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

function animateValue(el, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    el.textContent = value;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      el.textContent = end;
    }
  };
  window.requestAnimationFrame(step);
}

function updateStats() {
  const text = textArea.value;
  const newChar = text.length;
  const newWords = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  // Smooth animation
  animateValue(charCount, parseInt(charCount.textContent) || 0, newChar, 180);
  animateValue(wordCount, parseInt(wordCount.textContent) || 0, newWords, 180);
}

textArea.addEventListener("input", updateStats);

function copyText() {
  if (!textArea.value.trim()) {
    showToast("Nothing to copy!", true);
    return;
  }
  textArea.select();
  document.execCommand("copy");
  showToast("Text copied to clipboard");
}

function clearText() {
  if (confirm("Clear all text?")) {
    textArea.value = "";
    updateStats();
    showToast("Editor cleared successfully");
  }
}

function showToast(message, isError = false) {
  toastText.textContent = message;
  toast.style.backgroundColor = isError ? "#fee2e2" : "#ffffff";
  toast.style.color = isError ? "#ef4444" : "#111827";
  
  toast.classList.remove("hidden");
  toast.style.transform = "translate(-50%, 20px)";
  toast.style.opacity = "0";

  setTimeout(() => {
    toast.style.transform = "translate(-50%, 0)";
    toast.style.opacity = "1";
  }, 10);

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.classList.add("hidden"), 400);
  }, 2400);
}

// Keyboard Shortcut
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== textArea) {
    e.preventDefault();
    textArea.focus();
  }
});

updateStats();