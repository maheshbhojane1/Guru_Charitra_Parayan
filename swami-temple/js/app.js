// ─── CONFIG ───────────────────────────────────────────────────
// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbzZ3d7CkAEE7MzeecKH6qmHFJxVysKOQj_tQl-3vQdQlMiw3AKnczKTz502B_bB4mEnZQ/exec";
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxAJFfsuivUb-cw2u5aX_0olY0LSdPqsyydiihiYtDIWiWJO2dHvvgJ8zck6e46FM2yUQ/exec";

const ADMIN_PASS = "Swami";

const ACTIVITIES = ["नाम जप", "वीणा", "सारामृत पारायण"];

const TIME_SLOTS = [
  "रात्री 12:00 ते 2:00",
  "रात्री 2:00 ते 4:00",
  "पहाटे 4:00 ते 6:00",
  "सकाळी 6:00 ते 8:00",
  "सकाळी 8:00 ते 10:00",
  "सकाळी 10:00 ते 12:00",
  "दुपारी 12:00 ते 2:00",
  "दुपारी 2:00 ते 4:00",
  "दुपारी 4:00 ते 6:00",
  "संध्याकाळी 6:00 ते 8:00",
  "रात्री 8:00 ते 10:00",
  "रात्री 10:00 ते 12:00",
];

const START_DATE = new Date("2026-04-09");
const MR_DAYS    = ["रवि","सोम","मंगळ","बुध","गुरु","शुक्र","शनि"];
const MR_MONTHS  = ["जाने","फेब्रु","मार्च","एप्रिल","मे","जून","जुलै","ऑग","सप्टें","ऑक्टो","नोव्हें","डिसें"];

// ─── STATE ────────────────────────────────────────────────────
let adminLoggedIn = false;
let allRegs       = [];   // fetched from Sheet
let fAct          = "all";
let fDay          = "all";

// ─── INIT ─────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  buildDayOptions();
});

function buildDayOptions() {
  const sel = document.getElementById("f-day");
  sel.innerHTML = '<option value="">-- दिवस निवडा --</option>';
  for (let i = 0; i < 7; i++) {
    const d = new Date(START_DATE);
    d.setDate(d.getDate() + i);
    const label = `दिवस ${i + 1} — ${MR_DAYS[d.getDay()]}, ${d.getDate()} ${MR_MONTHS[d.getMonth()]}`;
    sel.innerHTML += `<option value="${i + 1}">${label}</option>`;
  }
}

// ─── TAB NAVIGATION ───────────────────────────────────────────
function showTab(t) {
  ["form", "admin", "guide"].forEach((v) => {
    document.getElementById("view-" + v).style.display = v === t ? "block" : "none";
    document.getElementById("tab-" + v).classList.toggle("active", v === t);
  });
  // hide success/loading if switching away from form tab
  if (t !== "form") {
    document.getElementById("view-success").style.display  = "none";
    document.getElementById("view-loading").style.display  = "none";
    document.getElementById("view-form").style.display     = t === "form" ? "block" : "none";
  }
}

// ─── FORM SUBMIT ──────────────────────────────────────────────
function clearErrors() {
  ["err-name","err-mobile","err-activity","err-day","err-time","err-dup"]
    .forEach((id) => { document.getElementById(id).textContent = ""; });
}

async function submitForm() {
  clearErrors();

  const name     = document.getElementById("f-name").value.trim();
  const mobile   = document.getElementById("f-mobile").value.trim();
  const activity = document.getElementById("f-activity").value;
  const day      = document.getElementById("f-day").value;
  const time     = document.getElementById("f-time").value;

  let valid = true;
  if (!name)                          { document.getElementById("err-name").textContent     = "नाव आवश्यक आहे"; valid = false; }
  if (!/^\d{10}$/.test(mobile))       { document.getElementById("err-mobile").textContent   = "10 अंकी नंबर टाका"; valid = false; }
  if (!activity)                      { document.getElementById("err-activity").textContent = "कार्यक्रम निवडा"; valid = false; }
  if (!day)                           { document.getElementById("err-day").textContent      = "दिवस निवडा"; valid = false; }
  if (!time)                          { document.getElementById("err-time").textContent     = "वेळ निवडा"; valid = false; }
  if (!valid) return;

  // show loading
  document.getElementById("view-form").style.display    = "none";
  document.getElementById("view-loading").style.display = "block";

  const payload = { name, mobile, activity, day: parseInt(day), time };

  try {
    await fetch(SCRIPT_URL, {
      method : "POST",
      mode   : "no-cors",        // Apps Script requires no-cors
      headers: { "Content-Type": "application/json" },
      body   : JSON.stringify(payload),
    });

    // no-cors means we can't read the response — assume success
    document.getElementById("view-loading").style.display  = "none";
    showSuccess(payload);
  } catch (err) {
    document.getElementById("view-loading").style.display = "none";
    document.getElementById("view-form").style.display    = "block";
    document.getElementById("err-dup").textContent =
      "❌ नोंदणी save झाली नाही. Internet तपासा आणि पुन्हा प्रयत्न करा.";
  }
}

function showSuccess(r) {
  document.getElementById("success-thanks").textContent = "धन्यवाद, " + r.name + " !";
  document.getElementById("success-details").innerHTML = `
    <div class="info-row"><span>कार्यक्रम</span><span>${r.activity}</span></div>
    <div class="info-row"><span>दिवस</span><span>दिवस ${r.day}</span></div>
    <div class="info-row"><span>वेळ</span><span>${r.time}</span></div>
    <div class="info-row"><span>मोबाईल</span><span>${r.mobile}</span></div>
  `;
  document.getElementById("view-success").style.display = "block";
}

function resetForm() {
  document.getElementById("view-success").style.display = "none";
  document.getElementById("view-form").style.display    = "block";
  document.getElementById("f-name").value  = "";
  document.getElementById("f-mobile").value = "";
  ["f-activity","f-day","f-time"].forEach((id) => (document.getElementById(id).value = ""));
  clearErrors();
}

// ─── ADMIN LOGIN ───────────────────────────────────────────────
function doLogin() {
  const pass = document.getElementById("admin-pass").value;
  if (pass === ADMIN_PASS) {
    adminLoggedIn = true;
    document.getElementById("admin-login").style.display = "none";
    document.getElementById("admin-dash").style.display  = "block";
    loadAdminData();
  } else {
    document.getElementById("err-pass").textContent = "चुकीचा पासवर्ड";
  }
}

function doLogout() {
  adminLoggedIn = false;
  document.getElementById("admin-pass").value          = "";
  document.getElementById("admin-login").style.display = "block";
  document.getElementById("admin-dash").style.display  = "none";
}

// ─── FETCH DATA FROM GOOGLE SHEET ─────────────────────────────
async function loadAdminData() {
  document.getElementById("admin-loading").style.display = "block";
  document.getElementById("admin-content").style.display = "none";

  try {
    const res  = await fetch(SCRIPT_URL + "?action=get");
    const rows = await res.json();

    // rows[0] is header row — skip it
    allRegs = rows.slice(1).map((r) => ({
      ts      : r[0],
      name    : r[1] || "",
      mobile  : r[2] || "",
      activity: r[3] || "",
      day     : parseInt((r[4] || "").replace(/[^0-9]/g, "")) || 0,
      time    : r[5] || "",
    }));

    fAct = "all";
    fDay = "all";
    renderDash();
  } catch (err) {
    document.getElementById("admin-loading").innerHTML =
      '<p style="color:#c0392b;font-size:13px;padding:1rem;">❌ Data लोड झाला नाही. Internet तपासा.</p>';
  }
}

// ─── RENDER ADMIN DASHBOARD ───────────────────────────────────
function renderDash() {
  document.getElementById("admin-loading").style.display = "none";
  document.getElementById("admin-content").style.display = "block";

  // Stats
  const sg = document.getElementById("stat-grid");
  sg.innerHTML =
    `<div class="stat-card"><div class="num">${allRegs.length}</div><div class="lbl">एकूण</div></div>` +
    ACTIVITIES.map(
      (a) =>
        `<div class="stat-card"><div class="num" style="font-size:17px;">${
          allRegs.filter((r) => r.activity === a).length
        }</div><div class="lbl">${a}</div></div>`
    ).join("");

  // Activity filter chips
  document.getElementById("filter-activity").innerHTML =
    chipHTML("act", "all", "सर्व", fAct) +
    ACTIVITIES.map((a) => chipHTML("act", a, a, fAct)).join("");

  // Day filter chips
  document.getElementById("filter-day").innerHTML =
    chipHTML("day", "all", "सर्व दिवस", fDay) +
    Array.from({ length: 7 }, (_, i) =>
      chipHTML("day", i + 1, `दिवस ${i + 1}`, fDay)
    ).join("");

  // Filter data
  let list = allRegs.slice();
  if (fAct !== "all") list = list.filter((r) => r.activity === fAct);
  if (fDay !== "all") list = list.filter((r) => r.day == fDay);

  // Group by activity + time
  const groups = {};
  list.forEach((r) => {
    const k = r.activity + " | " + r.time;
    if (!groups[k]) groups[k] = [];
    groups[k].push(r);
  });

  const rl = document.getElementById("reg-list");
  if (!list.length) {
    rl.innerHTML = '<div class="empty-msg">कोणतीही नोंदणी नाही</div>';
    return;
  }

  rl.innerHTML = Object.entries(groups)
    .sort((a, b) => {
      // sort by activity first, then by time slot order
      const aAct = ACTIVITIES.indexOf(a[0].split(" | ")[0]);
      const bAct = ACTIVITIES.indexOf(b[0].split(" | ")[0]);
      if (aAct !== bAct) return aAct - bAct;
      const aTime = TIME_SLOTS.indexOf(a[0].split(" | ")[1]);
      const bTime = TIME_SLOTS.indexOf(b[0].split(" | ")[1]);
      return aTime - bTime;
    })
    .map(([k, items]) => {
      const [actPart, timePart] = k.split(" | ");
      return `
      <div style="margin-bottom:1.2rem;">
        <div class="section-header">
          <span>${actPart} — ${timePart}</span>
          <span class="badge">${items.length} जण</span>
        </div>
        ${items
          .map(
            (r, i) => `
          <div class="reg-item">
            <div class="rname">${i + 1}. ${r.name}</div>
            <div class="rdetail">📞 ${r.mobile} &nbsp;|&nbsp; दिवस ${r.day}</div>
          </div>`
          )
          .join("")}
      </div>`;
    })
    .join("");
}

function chipHTML(type, val, label, active) {
  const isActive = String(active) === String(val);
  return `<button class="chip ${isActive ? "active" : ""}"
    onclick="setFilter('${type}','${val}')">${label}</button>`;
}

function setFilter(type, val) {
  if (type === "act") fAct = val;
  else fDay = val === "all" ? "all" : parseInt(val);
  renderDash();
}
