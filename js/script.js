var countDown = document.getElementById('countDown');
var bgImage = document.getElementById('bg-image');
var initialCountdown = parseInt(countDown.innerHTML);

var interval = setInterval(function () {
  initialCountdown = initialCountdown - 1;
  countDown.innerHTML = initialCountdown;

  // Decrease font size dynamically
  countDown.style.fontSize = initialCountdown * 100 + "px";

  // Scale background with respect to current countdown number
  let scaleValue = initialCountdown / 10; // 10 → 1, 0 → 0
  if (scaleValue < 0) scaleValue = 0;
  bgImage.style.transform = "scale(" + scaleValue + ")";

  if (initialCountdown <= 0) {
    clearInterval(interval);
  }
}, 1000);
