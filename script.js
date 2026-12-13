// Week 8 | The same decision works for any time allowance.
const cedarMinutes = 30;

function checkTrail(available) {
  const gap = Math.abs(available - cedarMinutes);
  const unit = gap === 1 ? " minute" : " minutes";
  if (available < cedarMinutes) {
    return "Cedar Loop is " + gap + unit + " over your limit.";
  }
  if (available === cedarMinutes) {
    return "Cedar Loop fits exactly.";
  }
  return "Cedar Loop fits with " + gap + unit + " to spare.";
}

const result = document.querySelector("#result");

// Week 9 | React to typing, then check the time on request.
const walker = document.querySelector("#walker");
const preview = document.querySelector("#preview");
const minutes = document.querySelector("#minutes");

walker.addEventListener("input", function () {
  const name = walker.value.trim();
  preview.textContent = name ? "Walk for " + name : "Your walk";
  preview.classList.toggle("named", Boolean(name));
  result.textContent = "";
});

minutes.addEventListener("input", function () {
  result.textContent = "";
});

const check = document.querySelector("#check");
check.addEventListener("click", function () {
  if (minutes.reportValidity()) {
    result.textContent = checkTrail(minutes.valueAsNumber);
  }
});
