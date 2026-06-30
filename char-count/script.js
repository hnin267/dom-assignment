function checkCharCount() {
  let text = document.getElementById("text-input");
  let count = document.getElementById("char-count");

  if (text.value.length > 150) {
    text.value = text.value.substring(0, 150);
  }
  count.textContent = text.value.length;
}
