
const clock = document.getElementById("clock");
const timezoneSelect = document.getElementById("timezone");
const alarmStatus = document.getElementById("alarmStatus");

let alarmTime = null;
let alarmSound = new Audio("iphone ringtone.mp3");

function updateClock() {
  const selectedZone = timezoneSelect.value;
  const now = selectedZone === "local" ? new Date() : new Date().toLocaleString("en-US", { timeZone: selectedZone });
  const current = new Date(now);

  const hours = String(current.getHours()).padStart(2, "0");
  const minutes = String(current.getMinutes()).padStart(2, "0");
  const seconds = String(current.getSeconds()).padStart(2, "0");

  clock.textContent = `${hours}:${minutes}:${seconds}`;

  // Check alarm
  if (alarmTime === `${hours}:${minutes}` && seconds === "00") {
    alarmSound.play();
    alert("⏰ Alarm ringing!");
    clearAlarm();
  }
}

function setAlarm() {
  const input = document.getElementById("alarmTime").value;
  if (input) {
    alarmTime = input;
    alarmStatus.textContent = `Alarm set for ${alarmTime}`;
  } else {
    alert("Please select a time.");
  }
}

function clearAlarm() {
  alarmTime = null;
  alarmStatus.textContent = "No alarm set.";
}

setInterval(updateClock, 1000);
updateClock();
