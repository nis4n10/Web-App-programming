// ---------- Get the elements ----------
var colorLogo = document.getElementById("colorLogo");

var popup = document.getElementById("popup");
var openButton = document.getElementById("openButton");
var closeButton = document.getElementById("closeButton");

var loginTab = document.getElementById("loginTab");
var signupTab = document.getElementById("signupTab");
var nameInput = document.getElementById("nameInput");
var submitButton = document.getElementById("submitButton");
var form = document.getElementById("form");

// ---------- Hover colours ----------

// Show colour on one part of the logo.
// inset() cuts from: top, right, bottom, left
function showColor(area) {
  colorLogo.style.clipPath = area;
  colorLogo.style.opacity = "1";
}

function hideColor() {
  colorLogo.style.opacity = "0";
}

document.getElementById("zone1").onmouseover = function () {
  showColor("inset(0 50% 58% 0)");
};

document.getElementById("zone2").onmouseover = function () {
  showColor("inset(0 0 58% 50%)");
};

document.getElementById("zone3").onmouseover = function () {
  showColor("inset(42% 0 42% 0)");
};

document.getElementById("zone4").onmouseover = function () {
  showColor("inset(58% 0 0 0)");
};

document.getElementById("zone1").onmouseout = hideColor;
document.getElementById("zone2").onmouseout = hideColor;
document.getElementById("zone3").onmouseout = hideColor;
document.getElementById("zone4").onmouseout = hideColor;

// ---------- Popup ----------
openButton.onclick = function () {
  popup.style.display = "block";
};

closeButton.onclick = function () {
  popup.style.display = "none";
};

// ---------- Login / Sign Up tabs ----------
loginTab.onclick = function () {
  loginTab.className = "tab active";
  signupTab.className = "tab";
  nameInput.style.display = "none";
  submitButton.innerHTML = "LOG IN";
};

signupTab.onclick = function () {
  signupTab.className = "tab active";
  loginTab.className = "tab";
  nameInput.style.display = "block";
  submitButton.innerHTML = "JOIN THE BLAUGRANA";
};

// ---------- Form ----------
form.onsubmit = function (event) {
  event.preventDefault(); // stop the page from reloading
  alert("Visca Barça!");
  form.reset();
};