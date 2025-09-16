// Devices
const devices = [
  { id: 1, name: "USB Drive 1", type: "USB", capacity: "32GB" },
  { id: 2, name: "SSD Laptop", type: "SSD", capacity: "512GB" },
];

// Elements
const flashUsbBtn = document.getElementById('flashUsbBtn');
const usbStatus = document.getElementById('usbStatus');
const startWipeBtn = document.getElementById('startWipeBtn');
const usbReady = document.getElementById('usbReady');
const totalDevices = document.getElementById('totalDevices');
const deviceTableBody = document.getElementById('deviceTableBody');

const warningModal = document.getElementById('warningModal');
const restartModal = document.getElementById('restartModal');
const countdownEl = document.getElementById('countdown');
const cancelWarning = document.getElementById('cancelWarning');
const continueWarning = document.getElementById('continueWarning');
const cancelRestart = document.getElementById('cancelRestart');
const restartNowBtn = document.getElementById('restartNow');

let usbFlashed = false;
let countdown = 5;
let countdownInterval;

// Initialize dashboard
totalDevices.textContent = devices.length;
deviceTableBody.innerHTML = devices.map(d => 
  `<tr>
    <td>${d.name}</td>
    <td>${d.type}</td>
    <td>${d.capacity}</td>
  </tr>`
).join('');

// -------- Flash USB Button --------
flashUsbBtn.addEventListener('click', () => {
  usbFlashed = true;
  usbStatus.classList.remove('hidden');  // show status
  usbReady.textContent = 'Ready';        // update dashboard
});

// -------- Start Wipe Button --------
startWipeBtn.addEventListener('click', () => {
  if (!usbFlashed) {
    alert("Please flash USB first!");
    return;
  }
  openModal(warningModal, 'modal-slide');
});

// -------- Warning Modal --------
cancelWarning.addEventListener('click', () => closeModal(warningModal, 'modal-slide'));
continueWarning.addEventListener('click', () => {
  closeModal(warningModal, 'modal-slide');
  openModal(restartModal, 'modal-zoom');
  countdown = 5;
  countdownEl.textContent = countdown;
  startCountdown();
});

// -------- Restart Modal --------
cancelRestart.addEventListener('click', () => closeModal(restartModal, 'modal-zoom'));
restartNowBtn.addEventListener('click', restartNow);

// -------- Functions --------
function openModal(modal, animationClass) {
  modal.classList.add('show');
  modal.querySelector('.modal-content').classList.add(animationClass);
}

function closeModal(modal, animationClass) {
  modal.classList.remove('show');
  modal.querySelector('.modal-content').classList.remove(animationClass);
  clearInterval(countdownInterval);
}

function startCountdown() {
  countdownInterval = setInterval(() => {
    countdown--;
    countdownEl.textContent = countdown;
    if (countdown <= 0) restartNow();
  }, 1000);
}

function restartNow() {
  clearInterval(countdownInterval);
  closeModal(restartModal, 'modal-zoom');
  alert('Restarting system... (demo)');
}