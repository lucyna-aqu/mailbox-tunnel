const strings = {
  fa: {
    dir: "rtl",
    langToggle: "EN",
    navHome: "اتصال",
    navSettings: "تنظیمات",
    navLogs: "گزارش‌ها",
    navHelp: "راهنما",
    updateAvailable: "نسخهٔ جدید آماده است:",
    download: "دانلود",
    statusDisconnected: "قطع است",
    statusScanning: "در حال یافتن مسیر…",
    statusConnecting: "در حال اتصال…",
    statusConnected: "متصل است",
    detailScanning: "در حال بررسی مسیرهای گوگل",
    detailPressToConnect: "برای اتصال دکمه را بزنید",
    detailSetupFirst: "ابتدا تنظیمات را تکمیل کنید",
    detailAndroidVpn: "سرویس VPN اندروید فعال است",
    detailWinProxy: "پروکسی ویندوز فعال · ",
    detailManualProxy: " · برنامه‌ها را به این آدرس متصل کنید",
    cardNode: "سرور (نود)",
    cardRoute: "مسیر",
    cardTime: "مدت اتصال",
    cardPing: "پینگ",
    cardDown: "دانلود",
    cardUp: "آپلود",
    cardTotal: "مصرف این نشست",
    notSet: "تنظیم نشده",
    routeGoogle: "گوگل",
    routeRelay: "رلهٔ پشتیبان",
    setupTitle: "راه‌اندازی اولیه",
    setupIntro: "آدرس وب‌اپ گوگل (Apps Script) و شناسهٔ سرور را وارد کنید. اگر روی دستگاه دیگری تنظیم کرده‌اید، کافی است کد انتقال را در کادر اول جای‌گذاری کنید.",
    labelMailbox: "آدرس وب‌اپ گوگل (Apps Script) یا کد انتقال",
    labelNode: "شناسهٔ سرور (نود)",
    save: "ذخیره و بررسی",
    needHelp: "وب‌اپ گوگل ندارم؛ راهنمای ساخت",
    cancel: "انصراف",
    settingsTitle: "تنظیمات",
    preferRouteTitle: "مسیر اصلی اتصال",
    preferNeedRelay: "برای انتخاب مسیر پشتیبان، ابتدا رله را در بخش پایین تنظیم کنید.",
    preferFallbackIdle: "در صورت اختلال در مسیر اول، برنامه خودکار به مسیر دوم می‌رود.",
    preferFallbackLive: "از اتصال بعدی اعمال می‌شود. در صورت اختلال در مسیر اول، خودکار به مسیر دوم می‌رود.",
    relayTitle: "مسیر پشتیبان (رله)",
    relaySet: "فعال",
    relayNotSet: "تنظیم نشده",
    relayDesc: "در صورت اختلال در مسیر گوگل، برنامه به‌صورت خودکار به رلهٔ پشتیبان متصل می‌شود.",
    relaySetupBtn: "راه‌اندازی خودکار با GitHub",
    relayCodeHint: "این کد را در صفحهٔ GitHub که باز شد وارد کنید:",
    relayUrlHint: "اگر صفحه باز نشد، این آدرس را باز کنید:",
    copy: "کپی",
    copied: "کپی شد",
    relayRemove: "حذف رله",
    relayManual: "وارد کردن دستی آدرس رله",
    saveRelay: "ذخیرهٔ رله",
    googleRouteTitle: "مسیر اتصال به گوگل",
    scanBtn: "اسکن و انتخاب سریع‌ترین مسیر",
    autoConnect: "اتصال خودکار هنگام باز شدن برنامه",
    envProxy: "تنظیم پروکسی برای ابزارهای ترمینال (git، npm و…)",
    envProxyNote: "از اتصال بعدی اعمال می‌شود و روی پنجره‌های ترمینال جدید اثر می‌گذارد.",
    transferTitle: "انتقال به دستگاه دیگر",
    transferDesc: "با این کد می‌توانید تنظیمات را روی گوشی یا کامپیوتر دیگر در یک مرحله وارد کنید. این کد محرمانه است؛ آن را با دیگران به اشتراک نگذارید.",
    showSetupCode: "نمایش کد انتقال",
    editSetup: "تغییر آدرس اسکریپت یا سرور",
    resetSettings: "حذف همهٔ تنظیمات",
    resetConfirm: "مطمئنید؟ برای حذف دوباره کلیک کنید",
    logsTitle: "گزارش‌ها",
    copyLogs: "کپی گزارش",
    helpTitle: "راهنمای استفاده",
    helpStep1: 'وارد <code dir="ltr">script.google.com</code> شوید، یک پروژهٔ جدید بسازید و کد فایل <code dir="ltr">Code.gs</code> را بدون تغییر در آن قرار دهید.',
    helpStep2: 'از منوی <strong dir="ltr">Deploy → New deployment</strong> نوع <strong dir="ltr">Web app</strong> را انتخاب کنید، دسترسی را روی <strong dir="ltr">Anyone</strong> بگذارید و آدرس نهایی (پایان‌یافته به <code dir="ltr">/exec</code>) را کپی کنید.',
    helpStep3: 'آدرس وب‌اپ گوگل و شناسهٔ سرور (<code dir="ltr">mtn://…</code>) را در بخش تنظیمات وارد کرده و ذخیره کنید، سپس دکمهٔ اتصال را بزنید.',
    helpStep4: "برای راه‌اندازی سریع روی دستگاه دیگر، «کد انتقال» را از تنظیمات کپی کرده و در کادر اول جای‌گذاری کنید.",
    helpDesktopProxy: "هنگام اتصال، پروکسی سیستم ویندوز به‌صورت خودکار تنظیم می‌شود و با قطع اتصال یا خروج، به حالت قبلی برمی‌گردد.",
    helpDesktopTray: "با بستن پنجره، برنامه در پس‌زمینه (کنار ساعت) فعال می‌ماند. برای خروج کامل، روی آیکون کنار ساعت کلیک راست کرده و «خروج» را بزنید.",
    helpAndroidVpn: "هنگام اتصال، تمام ترافیک دستگاه از طریق سرویس VPN اندروید به‌صورت امن از تونل عبور می‌کند.",
    checkingMailbox: "در حال بررسی آدرس وب‌اپ…",
    scanningNetwork: "در حال بررسی مسیرهای گوگل روی این شبکه…",
    checkingRelay: "در حال بررسی رله…",
    removingRelay: "در حال حذف رله…",
    relaySaved: "رله ذخیره شد. از اتصال بعدی اعمال می‌شود.",
    relayRemoved: "رله حذف شد.",
    relayReady: "رله آماده است و به‌عنوان مسیر پشتیبان ذخیره شد.",
    versionLatest: "آخرین نسخه را دارید",
    versionNewer: "نسخهٔ جدید:",
    relaySteps: {
      connecting: "در حال اتصال به GitHub…",
      code: "منتظر تأیید ورود شما در GitHub…",
      secrets: "در حال ذخیرهٔ کلیدهای امنیتی رله…",
      create: "در حال ساخت Codespace…",
      start: "در حال روشن کردن Codespace…",
      port: "در حال باز کردن پورت رله…",
      relay: "در حال بررسی پاسخ رله…",
    },
    errors: {
      "Enter your settings first.": "ابتدا آدرس وب‌اپ و سرور را در تنظیمات وارد کنید.",
      "That is not a relay's node string.": "آدرس واردشده مربوط به رله نیست.",
      "The relay did not answer. Check that it is running and its port is public.": "رله پاسخ نداد. از روشن بودن آن و عمومی بودن پورت مطمئن شوید.",
      "That is not a valid node string.": "شناسهٔ سرور (mtn://…) معتبر نیست.",
      "No working route to Google was found on this network.": "مسیر فعالی به گوگل روی این شبکه پیدا نشد.",
      "That setup code is incomplete. Copy all of it again.": "کد انتقال ناقص است. آن را به‌طور کامل دوباره کپی کنید.",
      "That is not a Web app address. Copy the URL Google shows after deploying, the one ending in /exec.": "آدرس Web app معتبر نیست. لینکی را که پس از Deploy داده می‌شود و به /exec ختم می‌شود کپی کنید.",
      "Your mailbox did not answer. Check the address and try again.": "وب‌اپ گوگل پاسخ نداد. آدرس و اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.",
      "This mailbox already belongs to another device. Paste the setup code from that device instead.": "این وب‌اپ قبلاً روی دستگاه دیگری ثبت شده است. از «کد انتقال» آن دستگاه استفاده کنید.",
      "This mailbox runs an older Code.gs. Deploy the latest Code.gs and try again.": "نسخهٔ Code.gs این وب‌اپ قدیمی است. آخرین نسخه را دوباره Deploy کنید.",
      "Could not create a key on this device.": "ساخت کلید رمزنگاری روی این دستگاه ممکن نشد.",
      "This build cannot set up a GitHub relay.": "این نسخه از برنامه از ساخت خودکار رلهٔ GitHub پشتیبانی نمی‌کند.",
      "Could not reach GitHub to sign in.": "اتصال به GitHub برقرار نشد. اینترنت خود را بررسی کنید.",
      "Sign-in was refused on GitHub.": "درخواست ورود در GitHub رد شد.",
      "The code was not entered in time. Try again.": "زمان وارد کردن کد تمام شد. دوباره تلاش کنید.",
      "The relay could not be set up. See Logs for the reason.": "راه‌اندازی رله ناموفق بود. جزئیات را در بخش گزارش‌ها ببینید.",
      "GitHub does not let this account create codespaces yet. Sign in with an older account, or try again in a few days.": "GitHub فعلاً به این حساب اجازهٔ ساخت Codespace نمی‌دهد (محدودیت حساب‌های جدید). با حساب قدیمی‌تر امتحان کنید.",
    },
  },
  en: {
    dir: "ltr",
    langToggle: "فا",
    navHome: "Connect",
    navSettings: "Settings",
    navLogs: "Logs",
    navHelp: "Help",
    updateAvailable: "Update available:",
    download: "Download",
    statusDisconnected: "Disconnected",
    statusScanning: "Finding route…",
    statusConnecting: "Connecting…",
    statusConnected: "Connected",
    detailScanning: "Testing Google routes",
    detailPressToConnect: "Click to connect",
    detailSetupFirst: "Complete setup in Settings first",
    detailAndroidVpn: "Android VPN active",
    detailWinProxy: "Windows proxy active · ",
    detailManualProxy: " · configure apps to use this proxy",
    cardNode: "Node",
    cardRoute: "Route",
    cardTime: "Duration",
    cardPing: "Ping",
    cardDown: "Download",
    cardUp: "Upload",
    cardTotal: "Session Total",
    notSet: "Not set",
    routeGoogle: "Google",
    routeRelay: "Backup relay",
    setupTitle: "Setup",
    setupIntro: "Paste your personal Apps Script Web App URL and a node string. If you already configured another device, just paste its transfer code in the first field.",
    labelMailbox: "Mailbox URL (Apps Script) or Transfer Code",
    labelNode: "Node String",
    save: "Save & Verify",
    needHelp: "Need a mailbox? View guide",
    cancel: "Cancel",
    settingsTitle: "Settings",
    preferRouteTitle: "Primary Route",
    preferNeedRelay: "Set up a backup relay below to choose it as primary.",
    preferFallbackIdle: "If the primary route fails, the app automatically switches to the backup.",
    preferFallbackLive: "Applies on next connect. Automatically switches if the primary route fails.",
    relayTitle: "Backup Relay",
    relaySet: "Configured",
    relayNotSet: "Not set",
    relayDesc: "Used automatically as a fallback whenever Google routes are unreachable.",
    relaySetupBtn: "Set up automatically with GitHub",
    relayCodeHint: "Enter this code on the GitHub page that opened:",
    relayUrlHint: "If the page did not open, visit:",
    copy: "Copy",
    copied: "Copied",
    relayRemove: "Remove relay",
    relayManual: "Enter relay string manually",
    saveRelay: "Save relay",
    googleRouteTitle: "Google Route",
    scanBtn: "Scan for fastest route",
    autoConnect: "Connect automatically on startup",
    envProxy: "Set proxy for CLI tools (git, npm, etc.)",
    envProxyNote: "Applies on next connect for newly opened terminal windows.",
    transferTitle: "Transfer to Another Device",
    transferDesc: "Paste this code on another phone or PC to configure it in one step. Keep it private — it grants access to your mailbox.",
    showSetupCode: "Show transfer code",
    editSetup: "Change mailbox or node",
    resetSettings: "Reset all settings",
    resetConfirm: "Are you sure? Click again to reset",
    logsTitle: "Logs",
    copyLogs: "Copy logs",
    helpTitle: "Quick Guide",
    helpStep1: 'Open <code dir="ltr">script.google.com</code>, create a new project, and paste the contents of <code dir="ltr">Code.gs</code> without changes.',
    helpStep2: 'Click <strong dir="ltr">Deploy → New deployment</strong>, choose <strong dir="ltr">Web app</strong>, set access to <strong dir="ltr">Anyone</strong>, and copy the Web app URL ending in <code dir="ltr">/exec</code>.',
    helpStep3: 'Paste your mailbox URL and node string (<code dir="ltr">mtn://…</code>) in Settings, save, and press Connect.',
    helpStep4: "To set up another device quickly, copy the Transfer Code from Settings and paste it into the first field.",
    helpDesktopProxy: "While connected, your Windows system proxy is configured automatically and restored when you disconnect or quit.",
    helpDesktopTray: "Closing the window minimizes the app to the system tray. Right-click the tray icon and choose Quit to exit completely.",
    helpAndroidVpn: "While connected, all device traffic is securely routed through Android's VPN service.",
    checkingMailbox: "Verifying mailbox…",
    scanningNetwork: "Scanning Google routes on this network…",
    checkingRelay: "Checking relay…",
    removingRelay: "Removing relay…",
    relaySaved: "Relay saved. Applies on next connect.",
    relayRemoved: "Relay removed.",
    relayReady: "Relay is ready and saved as your backup route.",
    versionLatest: "Up to date",
    versionNewer: "New version:",
    relaySteps: {
      connecting: "Connecting to GitHub…",
      code: "Waiting for GitHub sign-in…",
      secrets: "Saving relay keys…",
      create: "Creating Codespace…",
      start: "Starting Codespace…",
      port: "Exposing relay port…",
      relay: "Waiting for relay response…",
    },
    errors: {},
  },
};

let lang = (() => {
  try {
    return localStorage.getItem("mt_lang") === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
})();

const t = (key) => strings[lang][key] ?? strings.en[key] ?? key;

function translateMessage(message) {
  if (!message) return "";
  if (lang === "fa") {
    if (strings.fa.errors[message]) return strings.fa.errors[message];
    const found = /^Using (.+) via (.+) \((\d+) ms\)\. Reconnect to use it\.$/.exec(message);
    if (found) return `مسیر جدید: ${found[1]} از طریق ${found[2]} (${found[3]} ms). برای استفاده دوباره متصل شوید.`;
  }
  return message;
}

function applyLanguage() {
  const dict = strings[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key in dict) {
      if (key.startsWith("helpStep")) el.innerHTML = dict[key];
      else el.textContent = dict[key];
    }
  });
  $("lang-toggle").textContent = dict.langToggle;
  document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
    btn.textContent = dict.langToggle;
  });
  render(current);
}

function toggleLanguage() {
  lang = lang === "fa" ? "en" : "fa";
  try {
    localStorage.setItem("mt_lang", lang);
  } catch {}
  applyLanguage();
}

let scanProgress = "";
let editingSetup = false;
let lastTraffic = null;
let lastRelayNotice = "";
let resetConfirmTimer = null;
let powerBusy = false;

const $ = (id) => document.getElementById(id);
const backend = () => window.go.main.App;
let current = { status: "disconnected", configured: false, connectedAt: 0 };

function showPage(name) {
  document.querySelectorAll(".page").forEach((page) => page.classList.toggle("active", page.id === "page-" + name));
  document.querySelectorAll(".nav").forEach((button) => button.classList.toggle("active", button.dataset.page === name));
}

function formatDuration(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

function formatRate(bytesPerSecond) {
  if (bytesPerSecond >= 1024 * 1024) return (bytesPerSecond / 1024 / 1024).toFixed(1) + " MB/s";
  if (bytesPerSecond >= 1024) return Math.round(bytesPerSecond / 1024) + " KB/s";
  return Math.round(bytesPerSecond) + " B/s";
}

function formatSize(bytes) {
  if (bytes >= 1024 * 1024 * 1024) return (bytes / 1024 / 1024 / 1024).toFixed(2) + " GB";
  if (bytes >= 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + " MB";
  return Math.round(bytes / 1024) + " KB";
}

function routeLabel(route) {
  return route === "Backup relay" ? t("routeRelay") : t("routeGoogle");
}

function statusLabel(status) {
  const map = {
    disconnected: t("statusDisconnected"),
    scanning: t("statusScanning"),
    connecting: t("statusConnecting"),
    connected: t("statusConnected"),
  };
  return map[status] || status;
}

function statusDetail(state) {
  if (state.status === "scanning") return scanProgress ? `${t("detailScanning")} (${scanProgress})` : t("detailScanning");
  if (state.status === "disconnected") return state.configured ? t("detailPressToConnect") : t("detailSetupFirst");
  if (state.address === "VPN") return t("detailAndroidVpn");
  if (!state.address) return "";
  return state.systemProxy ? t("detailWinProxy") + state.address : state.address + t("detailManualProxy");
}

function render(state) {
  current = state;
  document.body.className = state.status;
  $("status-text").textContent = statusLabel(state.status);
  $("proxy").textContent = statusDetail(state);
  $("power").setAttribute("aria-label", state.status === "disconnected" ? t("navHome") : t("statusDisconnected"));
  $("node").textContent = state.node || t("notSet");
  $("route").textContent = routeLabel(state.route);
  $("timer").textContent = state.connectedAt ? formatDuration(Date.now() - state.connectedAt) : "—";

  $("setup-view").hidden = state.configured && !editingSetup;
  $("settings-view").hidden = !state.configured || editingSetup;
  $("cancel-setup").hidden = !state.configured;
  if (!state.configured) {
    $("setup-code-row").hidden = true;
    $("setup-code").value = "";
  }
  $("route-current").textContent = state.route && state.route !== "Backup relay" ? state.route : "";
  $("backup-current").textContent = state.backup ? t("relaySet") : t("relayNotSet");
  $("backup-current").classList.toggle("on", !!state.backup);
  const preferRelay = !!(state.backup && state.preferRelay);
  $("prefer-google").setAttribute("aria-pressed", String(!preferRelay));
  $("prefer-relay").setAttribute("aria-pressed", String(preferRelay));
  $("prefer-relay").disabled = !state.backup;
  $("prefer-note").textContent = !state.backup
    ? t("preferNeedRelay")
    : state.status === "disconnected"
      ? t("preferFallbackIdle")
      : t("preferFallbackLive");
  renderRelay(state);
  $("auto-connect").checked = !!state.autoConnect;
  $("env-proxy").checked = !!state.envProxy;
  $("update-banner").hidden = !state.update;
  $("page-home").classList.toggle("with-update", !!state.update);
  $("update-version").textContent = state.update ? "v" + state.update.version : "";

  const isolate = (text) => "\u2066" + text + "\u2069";
  let version = state.version ? isolate("v" + state.version) : "";
  if (state.update) version += " · " + t("versionNewer") + " " + isolate("v" + state.update.version);
  else if (state.updateKnown) version += " · " + t("versionLatest");
  $("app-version").textContent = version;

  // Clear home error automatically once connected or actively scanning/connecting without a new error.
  showError(state.status === "connected" ? "" : state.error);
}

function renderRelay(state) {
  const relay = state.relay || {};
  const steps = strings[lang].relaySteps;
  const busy = !!steps[relay.step];
  $("relay-setup").hidden = !state.relayAvailable || busy || !!state.relayManaged;
  $("relay-remove").hidden = busy || !state.relayManaged;
  $("relay-progress").hidden = !busy;
  $("relay-code-row").hidden = relay.step !== "code";
  $("relay-code").textContent = relay.code || "";
  $("relay-url").textContent = relay.url || "";
  $("relay-step").textContent = steps[relay.step] || "";

  const noticeKey = relay.error ? "err:" + relay.error : relay.step === "done" ? "done" : "";
  if (noticeKey !== lastRelayNotice) {
    lastRelayNotice = noticeKey;
    if (relay.error) showMessage("backup-message", relay.error, true);
    else if (relay.step === "done") showMessage("backup-message", t("relayReady"), false);
  }
}

function showError(message) {
  const translated = translateMessage(message);
  $("error").hidden = !translated;
  $("error").textContent = translated;
}

function showMessage(id, text, bad) {
  const message = $(id);
  const translated = translateMessage(text);
  message.hidden = !translated;
  message.className = bad ? "message bad" : "message";
  message.textContent = translated;
}

const maxLogLines = 300;
const logLines = [];

function appendLog(line) {
  logLines.push(line);
  if (logLines.length > maxLogLines) {
    logLines.splice(0, logLines.length - maxLogLines);
  }
  const log = $("log");
  log.textContent = logLines.join("\n") + "\n";
  log.scrollTop = log.scrollHeight;
}

async function tick() {
  $("timer").textContent = current.connectedAt ? formatDuration(Date.now() - current.connectedAt) : "—";
  const traffic = await backend().Traffic();
  const now = Date.now();
  const live = current.status !== "disconnected";
  if (lastTraffic && live) {
    const seconds = (now - lastTraffic.time) / 1000;
    const deltaDown = traffic.received - lastTraffic.received;
    const deltaUp = traffic.sent - lastTraffic.sent;
    if (seconds > 0 && deltaDown >= 0 && deltaUp >= 0) {
      $("rate-down").textContent = formatRate(deltaDown / seconds);
      $("rate-up").textContent = formatRate(deltaUp / seconds);
    } else {
      $("rate-down").textContent = $("rate-up").textContent = "0 B/s";
    }
  } else {
    $("rate-down").textContent = $("rate-up").textContent = "0 B/s";
  }
  $("total").textContent = formatSize(traffic.received + traffic.sent);
  $("ping").textContent = live && traffic.latencyMs > 0 ? traffic.latencyMs + " ms" : "—";
  lastTraffic = live ? { ...traffic, time: now } : null;
}

function flashCopyButton(button, text) {
  navigator.clipboard.writeText(text).then(() => {
    const prev = button.textContent;
    button.textContent = t("copied");
    setTimeout(() => { button.textContent = prev; }, 1500);
  }).catch(() => {});
}

document.querySelectorAll(".nav").forEach((button) => button.addEventListener("click", () => showPage(button.dataset.page)));
document.querySelectorAll("[data-goto]").forEach((button) => button.addEventListener("click", () => showPage(button.dataset.goto)));
$("lang-toggle").addEventListener("click", toggleLanguage);
document.querySelectorAll("[data-lang-switch]").forEach((button) => button.addEventListener("click", toggleLanguage));

$("power").addEventListener("click", async () => {
  if (powerBusy) return;
  if (!current.configured) {
    showPage("settings");
    return;
  }
  powerBusy = true;
  try {
    if (current.status === "disconnected") {
      showError("");
      const err = await backend().Connect();
      if (err) showError(err);
    } else {
      showError("");
      await backend().Disconnect();
    }
  } finally {
    setTimeout(() => { powerBusy = false; }, 300);
  }
});

$("settings").addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("settings-message", t("checkingMailbox"), false);
  $("save").disabled = true;
  const error = await backend().SaveSettings($("mailbox").value, $("node-input").value);
  $("save").disabled = false;
  if (error) {
    showMessage("settings-message", error, true);
    return;
  }
  showMessage("settings-message", "", false);
  $("mailbox").value = $("node-input").value = "";
  $("node-row").hidden = false;
  editingSetup = false;
  render(current);
  showPage("home");
});

$("mailbox").addEventListener("input", (event) => {
  $("node-row").hidden = event.target.value.trim().startsWith("mtc://");
  showMessage("settings-message", "", false);
});
$("node-input").addEventListener("input", () => showMessage("settings-message", "", false));

$("edit-setup").addEventListener("click", () => {
  editingSetup = true;
  showMessage("settings-message", "", false);
  render(current);
});

$("cancel-setup").addEventListener("click", () => {
  editingSetup = false;
  showMessage("settings-message", "", false);
  render(current);
});

$("show-setup-code").addEventListener("click", async () => {
  const code = $("setup-code");
  code.value = await backend().SetupCode();
  $("setup-code-row").hidden = false;
  code.focus();
  code.select();
});

$("copy-setup-code").addEventListener("click", () => {
  flashCopyButton($("copy-setup-code"), $("setup-code").value);
});

$("copy-logs").addEventListener("click", () => {
  flashCopyButton($("copy-logs"), $("log").textContent);
});

$("reset").addEventListener("click", async () => {
  const button = $("reset");
  if (!resetConfirmTimer) {
    button.textContent = t("resetConfirm");
    resetConfirmTimer = setTimeout(() => {
      resetConfirmTimer = null;
      button.textContent = t("resetSettings");
    }, 4000);
    return;
  }
  clearTimeout(resetConfirmTimer);
  resetConfirmTimer = null;
  button.textContent = t("resetSettings");
  showMessage("settings-message", "", false);
  showMessage("backup-message", "", false);
  showMessage("scan-message", "", false);
  showError("");
  await backend().ResetSettings();
});

$("relay-setup").addEventListener("click", async () => {
  $("relay-setup").hidden = true;
  $("relay-progress").hidden = false;
  $("relay-step").textContent = strings[lang].relaySteps.connecting;
  showMessage("backup-message", "", false);
  const error = await backend().SetUpRelay();
  if (error) showMessage("backup-message", error, true);
});
$("relay-cancel").addEventListener("click", () => backend().CancelRelaySetup());
$("relay-remove").addEventListener("click", async () => {
  showMessage("backup-message", t("removingRelay"), false);
  const error = await backend().RemoveRelay();
  showMessage("backup-message", error || t("relayRemoved"), !!error);
});
$("relay-copy").addEventListener("click", () => {
  flashCopyButton($("relay-copy"), $("relay-code").textContent);
});
$("open-update").addEventListener("click", () => backend().OpenUpdate());
$("prefer-google").addEventListener("click", () => backend().SetPreferRelay(false));
$("prefer-relay").addEventListener("click", () => backend().SetPreferRelay(true));
$("auto-connect").addEventListener("change", (event) => backend().SetAutoConnect(event.target.checked));
$("env-proxy").addEventListener("change", (event) => backend().SetEnvProxy(event.target.checked));

$("scan").addEventListener("click", async () => {
  showMessage("scan-message", t("scanningNetwork"), false);
  $("scan").disabled = true;
  const result = await backend().FindRoute();
  $("scan").disabled = false;
  showMessage("scan-message", result, result === "No working route to Google was found on this network.");
  scanProgress = "";
});

$("save-backup").addEventListener("click", async () => {
  const value = $("backup-input").value.trim();
  showMessage("backup-message", value ? t("checkingRelay") : t("removingRelay"), false);
  $("save-backup").disabled = true;
  const error = await backend().SaveBackup(value);
  $("save-backup").disabled = false;
  if (error) {
    showMessage("backup-message", error, true);
    return;
  }
  showMessage("backup-message", value ? t("relaySaved") : t("relayRemoved"), false);
  $("backup-input").value = "";
});

function onScanProgress(progress) {
  scanProgress = progress.done + "/" + progress.total;
  if (current.status === "scanning") {
    $("proxy").textContent = statusDetail(current);
  }
  if (!$("scan").disabled) return;
  $("scan-message").textContent = `${t("scanningNetwork")} (${scanProgress})`;
}

window.addEventListener("DOMContentLoaded", async () => {
  window.runtime.EventsOn("state", render);
  window.runtime.EventsOn("log", appendLog);
  window.runtime.EventsOn("scan", onScanProgress);
  setInterval(tick, 1000);
  current = await backend().State();
  applyLanguage();
  if (!current.configured) showPage("settings");
  ((await backend().Logs()) || []).forEach(appendLog);
});
