// === Toast ===
function showToast(icon, text) {
  const toast = document.getElementById("toast");
  const toastIcon = document.getElementById("toastIcon");
  const toastText = document.getElementById("toastText");

  toastIcon.src = icon;
  toastText.innerHTML = text.replace(/\n/g, "<br>"); // перенос строк

  toast.classList.add("show");
  setTimeout(() => { toast.classList.remove("show"); }, 3000);
}

// === Журнал событий ===
function addLog(message) {
  const logList = document.getElementById("logList");
  const item = document.createElement("li");
  const now = new Date().toLocaleTimeString();
  item.textContent = `[${now}] ${message}`;
  logList.prepend(item);
}

// === Замок ===
const lockWrap = document.getElementById("lockWrap");
const lockStatus = document.getElementById("lockStatus");
const flatSelect = document.getElementById("flatSelect");

lockWrap.addEventListener("click", () => {
  const choice = flatSelect.value;
  lockWrap.classList.add("open");
  lockStatus.textContent = `${choice} открыта`;
  addLog(`🔓 ${choice} открыта`);
  showToast("img/open.png", `Открыта дверь\n${choice}`);

  setTimeout(() => {
    lockWrap.classList.remove("open");
    lockStatus.textContent = `${choice} закрыта`;
    addLog(`🔒 ${choice} закрыта`);
    showToast("img/close.png", `Закрыта дверь\n${choice}`);
  }, 3000);
});

// === Паркинг ===
const parkingBtn = document.getElementById("parkingBtn");
const parkingSelect = document.getElementById("parkingSelect");
const gateBox = document.getElementById("gateBox");

parkingBtn.addEventListener("click", () => {
  const choice = parkingSelect.value;
  gateBox.classList.add("open");
  addLog(`🅿️ ${choice} открыт`);
  showToast("img/barrier_open.png", `${choice} открыт`);

  setTimeout(() => {
    gateBox.classList.remove("open");
    addLog(`🅿️ ${choice} закрыт`);
    showToast("img/barrier_close.png", `${choice} закрыт`);
  }, 3000);
});

// === Семья ===
document.getElementById("showFamilyFormBtn").addEventListener("click", () => {
  document.getElementById("familyForm").classList.remove("hidden");
});

document.getElementById("cancelFamilyBtn").addEventListener("click", () => {
  document.getElementById("familyForm").classList.add("hidden");
});

document.getElementById("saveFamilyBtn").addEventListener("click", () => {
  const name = document.getElementById("familyName").value;
  const role = document.getElementById("familyRole").value;
  const flat = document.getElementById("familyFlat").value;

  if (name) {
    const familyList = document.getElementById("settingsFamily");
    const li = document.createElement("li");
    li.textContent = `${name} (${role}, ${flat})`;
    familyList.appendChild(li);

    addLog(`👪 Добавлен ${role}: ${name} (${flat})`);
    showToast("img/family.png", `Добавлен ${role}: ${name}`);

    document.getElementById("familyForm").classList.add("hidden");
    document.getElementById("familyName").value = "";
  }
});

// === Лица ===
document.getElementById("showFaceFormBtn").addEventListener("click", () => {
  document.getElementById("faceForm").classList.remove("hidden");
});

document.getElementById("cancelFaceBtn").addEventListener("click", () => {
  document.getElementById("faceForm").classList.add("hidden");
});

document.getElementById("saveFaceBtn").addEventListener("click", () => {
  const name = document.getElementById("faceName").value;
  const flat = document.getElementById("faceFlat").value;

  if (name) {
    const faceList = document.getElementById("settingsFaces");
    const li = document.createElement("li");
    li.textContent = `${name} (${flat})`;
    faceList.appendChild(li);

    addLog(`👤 Добавлено лицо: ${name} (${flat})`);
    showToast("https://img.icons8.com/fluency/48/user.png", `Добавлено лицо: ${name}`);

    document.getElementById("faceForm").classList.add("hidden");
    document.getElementById("faceName").value = "";
  }
});

// === Выход ===
document.getElementById("logoutBtn").addEventListener("click", () => {
  addLog("🚪 Вы вышли из аккаунта");
  showToast("https://img.icons8.com/fluency/48/exit.png", "Вы вышли из аккаунта");
});

// === Переключение вкладок (таббар) ===
const tabs = document.querySelectorAll(".tabbar .tab");
const screens = document.querySelectorAll(".screen");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("data-target");
    screens.forEach(screen => screen.classList.remove("active"));
    document.getElementById(targetId).classList.add("active");
  });
});
