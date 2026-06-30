// function openLight() {
//   let bulb = document.bulb;
//   bulb.classList.toggle("yellow-theme");
// }
let isOn = false;
function openLight() {
  const btn = document.getElementById("btn");
  const bulb = document.getElementById("bulb");

  if (isOn) {
    bulb.src = "images/pic_bulbon.gif";
    btn.innerText = "ON";
    isOn = false;
  } else {
    bulb.src = "images/pic_bulboff.gif";
    btn.innerText = "OFF";
    isOn = true;
  }
}
