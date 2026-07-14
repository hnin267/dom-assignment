// const body = document.getElementById("body");

// function darkMode() {
//   body.style.backgroundColor = "black";
//   body.style.color = "white";
// }

// function lightMode() {
//   body.style.backgroundColor = "white";
//   body.style.color = "black";
// }
let localTheme = localStorage.getItem("theme")
  ? localStorage.getItem("theme")
  : "";
if (localTheme === "dark") {
  body.classList.add("dark-theme");
}
function changeTheme() {
  let body = document.body;
  body.classList.toggle("dark-theme");
  console.log(body.classList.contains("dark-theme"));
  let theme = body.classList.contains("dark-theme") ? "dark" : "";
  localStorage.setItem("theme", theme);
}
// if(body.classList.contains('dark-theme')){
//   body.classList.remove('dark-theme');
// }else{
//   body.classList.add('dark-theme');
// }
