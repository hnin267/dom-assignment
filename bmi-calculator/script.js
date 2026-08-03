document.getElementById("sample").onclick = function () {
  document.getElementById("sample_data").classList.toggle("hide");
};

document.getElementById("show_standard").onclick = function () {
  document.getElementById("standard").classList.remove("hide");
  document.getElementById("metrics").classList.add("hide");
};

document.getElementById("show_metrics").onclick = function () {
  document.getElementById("metrics").classList.remove("hide");
  document.getElementById("standard").classList.add("hide");
};

document.getElementById("metrics").onsubmit = function (e) {
  e.preventDefault();

  let weight = Number(document.getElementById("metrics-weight").value);
  let height = Number(document.getElementById("metrics-height").value);

  let bmi = weight / (height * height);

  document.getElementById("bmi-metrics-result").value = bmi.toFixed(1);

  if (bmi < 18.5) {
    document.getElementById("metrics-category").innerHTML = "Underweight";
  } else if (bmi < 25) {
    document.getElementById("metrics-category").innerHTML = "Normal Weight";
  } else if (bmi < 30) {
    document.getElementById("metrics-category").innerHTML = "Overweight";
  } else {
    document.getElementById("metrics-category").innerHTML = "Obesity";
  }
};

document.getElementById("btn-metrics-clear").onclick = function () {
  document.getElementById("metrics-weight").value = "";
  document.getElementById("metrics-height").value = "";
  document.getElementById("bmi-metrics-result").value = "";
  document.getElementById("metrics-category").innerHTML = "";
};

document.getElementById("standard").onsubmit = function (e) {
  e.preventDefault();

  let weight = Number(document.getElementById("standard-weight").value);
  let height = Number(document.getElementById("standard-height").value);
  let bmi = (703 * weight) / (height * 12 * (height * 12));

  document.getElementById("bmi-standard-result").value = bmi.toFixed(1);

  if (bmi < 18.5) {
    document.getElementById("standard-category").innerHTML = "Underweight";
  } else if (bmi < 25) {
    document.getElementById("standard-category").innerHTML = "Normal Weight";
  } else if (bmi < 30) {
    document.getElementById("standard-category").innerHTML = "Overweight";
  } else {
    document.getElementById("standard-category").innerHTML = "Obesity";
  }
};

document.getElementById("btn-standard-clear").onclick = function () {
  document.getElementById("standard-weight").value = "";
  document.getElementById("standard-height").value = "";
  document.getElementById("bmi-standard-result").value = "";
  document.getElementById("standard-category").innerHTML = "";
};
