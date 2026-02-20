// Elements
const zipEl = document.querySelector("#zipCode");
const cityEl = document.querySelector("#city");
const latEl = document.querySelector("#latitude");
const lonEl = document.querySelector("#longitude");

const stateEl = document.querySelector("#state");
const countyEl = document.querySelector("#county");

const usernameEl = document.querySelector("#username");
const usernameMsgEl = document.querySelector("#usernameMsg");

const passwordEl = document.querySelector("#password");
const pwdSuggestionEl = document.querySelector("#pwdSuggestion");
const pwdErrorEl = document.querySelector("#pwdError");
const signupBtn = document.querySelector("#signupBtn");

const blockedUsernames = ["eeny", "meeny", "miny", "maria"];

zipEl.addEventListener("change", updateCityLatLong);
stateEl.addEventListener("change", updateCounties);
usernameEl.addEventListener("input", checkUsername);
passwordEl.addEventListener("focus", showPasswordSuggestion);
passwordEl.addEventListener("input", validatePasswordLength);
signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  validatePasswordLength();
});

displayStates();

async function displayStates() {
  const url = "https://csumb.space/api/allStatesAPI.php";
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("States API error");
    const data = await resp.json();

    for (const s of data) {
      const opt = document.createElement("option");
      opt.textContent = s.state;   // e.g. "California"
      opt.value = s.usps;          // e.g. "CA"
      stateEl.append(opt);
    }
  } catch (err) {
    console.error(err);
    alert("Could not load states.");
  }
}

async function updateCityLatLong() {
  const zip = zipEl.value.trim();
  if (!zip) {
    cityEl.textContent = "";
    latEl.textContent = "";
    lonEl.textContent = "";
    return;
  }

  const url = "https://csumb.space/api/cityInfoAPI.php?zip=" + encodeURIComponent(zip);

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("City API error");
    const data = await resp.json();

    cityEl.textContent = data.city ?? "";
    latEl.textContent = data.latitude ?? "";
    lonEl.textContent = data.longitude ?? "";
  } catch (err) {
    console.error(err);
    cityEl.textContent = "Error";
    latEl.textContent = "";
    lonEl.textContent = "";
  }
}

function showPasswordSuggestion() {
  pwdSuggestionEl.textContent = generatePassword(8); // screenshot style length
}

function generatePassword(len) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function checkUsername() {
  const u = usernameEl.value.trim().toLowerCase();

  usernameMsgEl.className = "";
  if (!u) {
    usernameMsgEl.textContent = "";
    return;
  }

  if (blockedUsernames.includes(u)) {
    usernameMsgEl.textContent = "Username NOT Available";
    usernameMsgEl.className = "status-bad";
  } else {
    usernameMsgEl.textContent = "Username Available";
    usernameMsgEl.className = "status-good";
  }
}

function validatePasswordLength() {
  const pwd = passwordEl.value || "";
  if (pwd.length < 6) {
    pwdErrorEl.style.display = "block";
  } else {
    pwdErrorEl.style.display = "none";
  }
}

async function updateCounties() {
  const state = stateEl.value;
  countyEl.innerHTML = `<option value="">Select County</option>`;
  if (!state) return;

  const url = "https://csumb.space/api/countyListAPI.php?state=" + encodeURIComponent(state);

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("County API error");
    const data = await resp.json();

    for (const c of data) {
      const opt = document.createElement("option");
      opt.textContent = c.county ?? c.name ?? c;
      opt.value = c.county ?? c.name ?? c;
      countyEl.append(opt);
    }
  } catch (err) {
    console.error(err);
  }
}