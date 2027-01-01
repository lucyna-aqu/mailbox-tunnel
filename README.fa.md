<div dir="rtl">

# تانل صندوقچه (Mailbox Tunnel)

<p dir="ltr">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPLv3-blue.svg" alt="License: GPL v3"></a>
  <a href="go.mod"><img src="https://img.shields.io/badge/Go-1.27+-00ADD8.svg" alt="Go Version"></a>
  <a href="#ساخت-از-سورس"><img src="https://img.shields.io/badge/Platforms-Windows%20%7C%20Android%20%7C%20Linux%20%7C%20Docker-brightgreen.svg" alt="Platforms"></a>
</p>

<p dir="rtl">
  <a href="README.md">🇺🇸 English</a> &nbsp;|&nbsp; 🇮🇷 <strong>فارسی</strong> &nbsp;|&nbsp; <a href="https://lucyna-aqu.github.io/mailbox-tunnel/">🧭 راهنمای تعاملی گام‌به‌گام (ویژه کاربران عادی)</a>
</p>

**یک تانل TCP مقاوم در برابر فیلترینگ که از `CacheService` در Google Apps Script به‌عنوان یک بستر انتقال رمزنگاری‌شده و ناهمزمان استفاده می‌کند.**

کلاینت و نود خروجی **هیچ‌گاه اتصال مستقیمی با یکدیگر برقرار نمی‌کنند**. هر دو سمت تنها بسته‌های رمزنگاری‌شده را از طریق حافظهٔ کش Google Apps Script ذخیره و دریافت می‌کنند؛ در نتیجه کلاینت تنها به دسترسی به یکی از IPهای لبهٔ گوگل نیاز دارد و نود خروجی به **هیچ پورت باز، دامنه یا IPv4 عمومی** نیازمند نیست.

<div dir="ltr">

```text
┌───────────────────────────┐          ┌─────────────────────────────────┐          ┌────────────────┐
│  Client (Windows GUI /    │ ──POST─► │  User's Apps Script Cache       │ ◄─POST── │  Exit Node     │ ──► Internet
│  Android VPN / SOCKS5)    │ ◄─GET─── │  (Domain-fronted Google Edge)   │ ───GET─► │  (VPS / NAT)   │
└───────────────────────────┘          └─────────────────────────────────┘          └────────────────┘
```

</div>

---

## چرا Mailbox Tunnel؟

| مشکل تانل‌های سنتی | راه‌حل Mailbox Tunnel |
| :--- | :--- |
| مسدود شدن یا محدودیت سرعت (DPI) روی IP سرور | کلاینت تنها با IPهای لبهٔ گوگل با اثرانگشت TLS مرورگر کروم (`uTLS`) و Domain Fronting ارتباط می‌گیرد |
| پر شدن سهمیهٔ روزانهٔ ۲۰٬۰۰۰ درخواست `UrlFetchApp` در پراکسی‌های Apps Script | ترافیک هیچ‌گاه از `UrlFetchApp` عبور نمی‌کند و منحصراً از `CacheService` استفاده می‌شود |
| برخورد به محدودیت اجرای هم‌زمان در پراکسی‌های اشتراکی | هر کاربر وب‌اپ رایگان Google Apps Script اختصاصی خود را مستقر می‌کند و سهمیهٔ ۳۰ اجرای هم‌زمان برای هر حساب جدا می‌شود |
| نیاز به IPv4 عمومی اختصاصی و پورت باز برای میزبانی نود | نود خروجی کاملاً **خروجی‌محور (Outbound-only)** است و روی سرورهای ارزان NAT/IPv6 یا پشت NAT خانگی اجرا می‌شود |
| ناپایداری روی خطوط کند و پر پکت‌لاس | قطعه‌بندی ۹۵ کیلوبایتی کش، فشرده‌سازی `HuffmanOnly` gzip، زمان‌بندی عادلانهٔ جریان‌ها (Round-Robin) و لغو آنی جریان‌های بسته |

---

## شروع سریع (ویژه کاربران)

> برای راهنمای ساده، تصویری و تعاملی (با ابزار ساخت خودکار کلید و لینک) از [**صفحهٔ راهنمای تعاملی**](https://lucyna-aqu.github.io/mailbox-tunnel/) استفاده کنید.

پیش از شروع، تفاوت سه رشتهٔ زیر را در نظر داشته باشید:

| شناسه | قالب | کاربرد |
| :--- | :--- | :--- |
| **نشانی وب‌اپ شخصی (`/exec`)** | `https://script.google.com/macros/s/.../exec` | وب‌اپ رایگان Google Apps Script اختصاصی شما (برای راه‌اندازی دستگاه اول) |
| **نشانی نود (`mtn://`)** | `mtn://<deployment>/<key>#<pubkey>` | نشانی نود خروجی اشتراکی که توسط میزبان نود ارائه می‌شود |
| **کد پیکربندی (`mtc://`)** | `mtc://eyJkIjoi...` | کد یک‌پارچهٔ انتقال تنظیمات از بخش **تنظیمات** برای افزودن دستگاه دوم (مثلاً کامپیوتر به اندروید) بدون خطای مالکیت |

برای اتصال به دو مورد نیاز دارید:
1. **نشانی وب‌اپ Google Apps Script شخصی** (رایگان؛ حدود ۲ دقیقه زمان می‌برد).
2. **نشانی نود (`mtn://...`)** از یک میزبان مورد اعتماد (یا نودی که خودتان راه‌اندازی کرده‌اید).

### ۱. استقرار وب‌اپ شخصی گوگل

1. وارد [script.google.com](https://script.google.com) شوید و روی **New project** کلیک کنید.
2. کد پیش‌فرض را پاک کرده و تمام محتوای فایل [`apps_script/Code.gs`](apps_script/Code.gs) را جایگزین کنید.
   - مقدار `const AUTH_KEY = "";` را **خالی بگذارید**؛ برنامه در نخستین راه‌اندازی به‌صورت خودکار یک کلید تصادفی ثبت می‌کند.
3. از منوی بالا گزینهٔ **Deploy → New deployment** و سپس نوع **Web app** را انتخاب کنید:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. روی **Deploy** کلیک کنید، مجوزهای حساب گوگل را تأیید کرده و **Web app URL** را کپی کنید (نشانی باید به `/exec` ختم شود، نه `/dev`).

### ۲. برقراری اتصال

- **برنامهٔ دسکتاپ ویندوز** (`mailbox-tunnel-desktop-windows-amd64.exe` از بخش [Releases](https://github.com/lucyna-aqu/mailbox-tunnel/releases)): نشانی وب‌اپ گوگل و رشتهٔ `mtn://...` را وارد کرده و روی **Connect** کلیک کنید. پراکسی سیستم ویندوز به‌صورت خودکار تنظیم و هنگام قطع اتصال بازیابی می‌شود.
- **برنامهٔ اندروید** (`mailbox-tunnel-android.apk` از بخش [Releases](https://github.com/lucyna-aqu/mailbox-tunnel/releases)): نشانی وب‌اپ گوگل و رشتهٔ `mtn://...` (یا تنها یک کد `mtc://...` از نسخهٔ دسکتاپ) را وارد کرده و روی **Connect** بزنید. ترافیک دستگاه از طریق `VpnService` + `tun2socks` + `FakeDNS` محلی هدایت می‌شود.
- **کنسول تعاملی (CLI):** اجرای فایل `mailbox-tunnel` بدون آرگومان، شما را گام‌به‌گام راهنمایی می‌کند.

> **استفاده روی چند دستگاه:** برای پیکربندی دستگاه دوم با یک بار جای‌گذاری، کد **`mtc://...`** را از بخش **تنظیمات** دستگاه اول کپی کنید. توجه داشته باشید هر `DeploymentID` به‌طور هم‌زمان یک نشست فعال را پشتیبانی می‌کند؛ برای اتصال هم‌زمان دو دستگاه، یک پروژهٔ دوم در Apps Script مستقر کنید.
>
> **فراموشی یا از دست رفتن کلید ثبت‌شده:** وارد ویرایشگر Apps Script شوید، تابع `forgetKey` را اجرا کنید و تنظیمات را مجدداً در برنامه انجام دهید.

<details>
<summary><strong>کلاینت خط فرمان (CLI) و اسکنر مسیر گوگل (پیشرفته)</strong></summary>

برای استفاده از CLI، پیش از استقرار یک کلید تصادفی قوی (حداقل ۳۲ کاراکتر) در `AUTH_KEY` داخل `Code.gs` قرار دهید و سپس اجرا کنید:

<div dir="ltr">

```bash
# Start local SOCKS5 + HTTP proxy on 127.0.0.1:1080
mailbox-tunnel \
  -mode client \
  -deployment YOUR_DEPLOYMENT_ID \
  -key YOUR_AUTH_KEY \
  -node "mtn://..." \
  -listen 127.0.0.1:1080
```

</div>

در صورت اختلال روی IP یا SNI پیش‌فرض گوگل در شبکهٔ شما، ابتدا مسیرهای سالم را اسکن کنید:

<div dir="ltr">

```bash
mailbox-tunnel -mode scan -deployment YOUR_DEPLOYMENT_ID -key YOUR_AUTH_KEY
```

</div>

سپس بهترین نتیجه را از طریق `-google-ip` و `-front-domain` به کلاینت بدهید.

</details>

---

## میزبانی نود خروجی اشتراکی (Exit Node)

یک نود سبک (حتی با **۵۱۲ مگابایت رم**، **NAT IPv4** یا **فقط IPv6**) بدون باز کردن هیچ پورت ورودی می‌تواند به‌طور هم‌زمان به ده‌ها کاربر سرویس دهد.

### ۱. ساخت وب‌اپ ثبت‌نام نود

1. فایل [`apps_script/Code.gs`](apps_script/Code.gs) را به‌صورت Web app مستقر کنید (**Execute as:** `Me` و **Who has access:** `Anyone`).
2. **مهم:** پیش از استقرار، یک مقدار تصادفی و قوی (حداقل ۳۲ کاراکتر) در `AUTH_KEY` داخل `Code.gs` قرار دهید.
3. شناسهٔ **Deployment ID** (بخش میان `/macros/s/` و `/exec`) و مقدار `AUTH_KEY` را یادداشت کنید.

### ۲. اجرای نود

#### روش اول: نصب خودکار با یک دستور روی VPS لینوکس (پیشنهادی — مناسب ۵۱۲ مگابایت رم / NAT)

با دسترسی `root` روی سرور Debian/Ubuntu اجرا کنید:

<div dir="ltr">

```bash
curl -fsSL https://raw.githubusercontent.com/lucyna-aqu/mailbox-tunnel/main/scripts/install-node.sh | sudo bash
```

</div>

پس از وارد کردن نشانی وب‌اپ (`/exec`) و `AUTH_KEY`، اسکریپت به‌صورت خودکار آخرین نسخه را دانلود می‌کند، کلید X25519 می‌سازد، سرویس `systemd` را فعال می‌کند و نشانی آمادهٔ **`mtn://...`** را چاپ می‌کند.

#### روش دوم: Docker Compose (مناسب VPS با ۱ گیگابایت رم به بالا)

<div dir="ltr">

```bash
git clone https://github.com/lucyna-aqu/mailbox-tunnel.git
cd mailbox-tunnel

# 1. Generate a permanent X25519 node key pair (keep the private key secret)
docker compose --profile tools run --rm keygen

# 2. Configure environment
cp .env.example .env
# Edit .env with MAILBOX_DEPLOYMENT_ID, MAILBOX_AUTH_KEY, and MAILBOX_NODE_KEY

# 3. Start the node
docker compose up -d

# 4. Print your shareable mtn://... node string
docker compose logs -f node
# or locally on the server:
curl http://127.0.0.1:7860
```

</div>

به‌طور پیش‌فرض `docker-compose.yml` صفحهٔ وضعیت را فقط روی `127.0.0.1:7860` باز می‌کند تا رشتهٔ `mtn://` به‌صورت عمومی افشا نشود.

#### روش سوم: باینری مستقل (دستی)

باینری Go به‌صورت استاتیک لینک شده (~۱۵ مگابایت) و کمتر از ۵۰ مگابایت رم مصرف می‌کند:

<div dir="ltr">

```bash
# Generate your private node key once
./mailbox-tunnel -mode keygen

# Run the node
./mailbox-tunnel \
  -mode node \
  -deployment YOUR_NODE_DEPLOYMENT_ID \
  -key YOUR_NODE_AUTH_KEY \
  -node-key YOUR_NODE_PRIVATE_KEY \
  -status-listen 127.0.0.1:7860
```

</div>

نشانی `mtn://...` چاپ‌شده را در اختیار کاربران قرار دهید و `MAILBOX_NODE_KEY` را کاملاً محرمانه نگه دارید.

<details>
<summary><strong>رلهٔ پشتیبان (Relay)، هاگینگ‌فیس و GitHub Actions</strong></summary>

#### حالت رلهٔ مستقل (`-mode relay`)
اجرای هم‌زمان صندوقچهٔ حافظه‌ای + نود خروجی پشت HTTPS (برای مثال پشت Caddy/Nginx یا در GitHub Codespace) به‌عنوان مسیر پشتیبان در زمان عدم دسترسی به گوگل:

<div dir="ltr">

```bash
mailbox-tunnel \
  -mode relay \
  -listen :8080 \
  -deployment relay.example.com \
  -key YOUR_RELAY_AUTH_KEY \
  -node-key YOUR_NODE_PRIVATE_KEY
```

</div>

نشانی `mtn://...` حاصل را از طریق `-backup` یا تنظیمات دسکتاپ به کلاینت بدهید.

#### Hugging Face Spaces
برای استقرار روی Docker Spaces فایل [`huggingface/README.md`](huggingface/README.md) را مطالعه کنید (`app_port: 7860` به همراه سیکرت‌های `MAILBOX_DEPLOYMENT_ID`، `MAILBOX_AUTH_KEY` و `MAILBOX_NODE_KEY`).

#### راه‌اندازی روی GitHub Actions (Fork و اجرا)
> **هشدار:** اجرای دائمی ۲۴ ساعتهٔ تانل روی GitHub Actions مغایر با قوانین استفادهٔ مجاز گیت‌هاب (AUP) بوده و ممکن است باعث محدود شدن حساب کاربری شود. در صورت امکان از VPS استفاده کنید.

مراحل اجرا برای تست یا استفادهٔ موقت:
1. مخزن را به‌صورت **Public** روی حساب خود **Fork** کنید.
2. یک وب‌اپ نود با [`apps_script/Code.gs`](apps_script/Code.gs) و یک `AUTH_KEY` قوی (۳۲+ کاراکتر) مستقر کنید و `Deployment ID` آن را بردارید.
3. دستور `./mailbox-tunnel -mode keygen` را اجرا کرده تا `node key` (خصوصی) و `public key` (عمومی) تولید شود.
4. در مسیر **Settings → Secrets and variables → Actions** این ۳ Secret را اضافه کنید: `MAILBOX_DEPLOYMENT_ID`، `MAILBOX_AUTH_KEY` و `MAILBOX_NODE_KEY`.
5. در تب **Actions → `tunnel node` → Run workflow** مقادیر `minutes: 350` و `chain: true` را اجرا کرده و در صورت نیاز **`node watchdog`** را فعال کنید.
6. نشانی نود خود را با قالب `mtn://<MAILBOX_DEPLOYMENT_ID>/<MAILBOX_AUTH_KEY>#<PUBLIC_KEY>` بسازید.

</details>

---

## معماری و نحوهٔ عملکرد

- **ثبت‌نام بدون تماس مستقیم:** کلاینت مقادیر `DeploymentID`، `AuthKey`، کلید عمومی موقت X25519 و `RunID` خود را با رمزنگاری ناشناس NaCl (`box.SealAnonymous`) به کلید عمومی نود مهروموم کرده و در وب‌اپ ثبت‌نام نود قرار می‌دهد.
- **رمزنگاری سرتاسری (E2E):** تبادل کلید موقت X25519 + مشتق‌سازی کلیدهای جهت‌دار با HKDF-SHA256 (`up` / `down`) + رمزنگاری ChaCha20-Poly1305 AEAD روی هر بسته. گوگل صرفاً داده‌های base64 رمزنگاری‌شده را می‌بیند.
- **Domain Fronting و استتار TLS:** استفاده از `uTLS` (`HelloChrome_Auto`) روی HTTP/2 برای اتصال به IPهای لبهٔ گوگل با SNI پوششی (پیش‌فرض `www.google.com`). نشانی `script.google.com` تنها داخل هدر رمزنگاری‌شدهٔ `:authority` قرار می‌گیرد.
- **انتقال مطمئن روی کش:** تقسیم بسته‌ها به قطعات ۹۵ کیلوبایتی (زیر محدودیت ۱۰۰ کیلوبایت Apps Script)، فشرده‌سازی آپلود با `gzip.HuffmanOnly`، موازی‌سازی نامتقارن (۹ اسلات دانلود / ۳ اسلات آپلود)، زمان‌بندی عادلانهٔ جریان‌ها و حذف آنی فریم‌های صف (`Sender.Drop`) هنگام بسته شدن جریان.
- **VPN اندروید بدون تأخیر DNS:** ترکیب `gomobile`، `tun2socks` و `FakeDNS` داخلی (`198.18.0.0/15`) تا پاسخ DNS به‌صورت آنی و محلی انجام شده و نام دامنهٔ واقعی در فریم `OPEN` به نود ارسال شود.

---

## امنیت و مدل اعتماد

- **آنچه گوگل می‌بیند:** بلوک‌های رمزنگاری‌شدهٔ base64، اندازهٔ بسته‌ها و زمان‌بندی درخواست‌ها. گوگل قادر به رمزگشایی ترافیک یا مشاهدهٔ دامنه‌ها و IPهای مقصد نیست.
- **آنچه نود خروجی می‌بیند:** دامنه‌ها/IPهای مقصد و جریان‌های TCP رمزگشایی‌شده (مشابه هر VPN یا پراکسی استاندارد). ترافیک HTTPS/TLS میان مرورگر و وب‌سایت‌ها همچنان رمزنگاری‌شده باقی می‌ماند.
- **سخت‌سازی داخلی نود:**
  - مسدودسازی اتصال خروجی به loopback، شبکه‌های خصوصی RFC1918، متادیتای ابری (`169.254.169.254`)، CGNAT و رنج FakeDNS در سطح سوکت (`Dialer.Control`) مقاوم در برابر DNS Rebinding.
  - اعتبارسنجی قالب `DeploymentID` در ثبت‌نام برای جلوگیری از SSRF.
  - محدودیت حافظهٔ بافر هر جریان (۸ مگابایت)، سقف جریان‌های هم‌زمان (۲۵۶ در هر نشست)، سقف نشست‌ها (۲۰۰ در هر نود) و سقف رلهٔ حافظه‌ای (۱۲۸ مگابایت).
- **حفظ محرمانگی کلیدها:** هرگز فایل `.env`، کلید `MAILBOX_NODE_KEY`، مقدار `AUTH_KEY` شخصی یا کد `mtc://` خود را منتشر نکنید.

---

<details>
<summary><strong>مرجع پیکربندی (پرچم‌های CLI و متغیرهای محیطی)</strong></summary>

| پرچم CLI | متغیر محیطی | کاربرد در | توضیحات |
| :--- | :--- | :--- | :--- |
| `-mode` | — | همه | `client`، `node`، `relay`، `scan` یا `keygen` |
| `-deployment` | `MAILBOX_DEPLOYMENT_ID` | client, node, relay, scan | شناسهٔ Deployment در Apps Script (یا دامنهٔ عمومی در حالت `relay`) |
| `-key` | `MAILBOX_AUTH_KEY` | client, node, relay, scan | مقدار `AUTH_KEY` از `Code.gs` (یا کلید رله) |
| `-node` | `MAILBOX_NODE` | client | نشانی نود (`mtn://<deployment>/<key>#<pubkey>`) |
| `-backup` | `MAILBOX_BACKUP` | client | نشانی `mtn://` رلهٔ پشتیبان (اختیاری) |
| `-node-key` | `MAILBOX_NODE_KEY` | node, relay | کلید خصوصی Base64url X25519 از `-mode keygen` |
| `-listen` | — | client, relay | نشانی شنود محلی (پیش‌فرض `127.0.0.1:1080`) |
| `-status-listen` | `STATUS_LISTEN` | node | نشانی صفحهٔ وضعیت متنی (مثلاً `127.0.0.1:7860`) |
| `-google-ip` | — | client, node, scan | IP لبهٔ گوگل برای Domain Fronting |
| `-front-domain` | — | client, node, scan | دامنهٔ SNI نمایش‌داده‌شده در شبکه (پیش‌فرض `www.google.com`) |
| `-duration` | — | client, node | توقف خودکار پس از مدت مشخص (مثلاً `350m`، مقدار `0` = نامحدود) |
| `-handover` | — | node | توقف پذیرش ثبت‌نام جدید پیش از پایان `-duration` جهت جابه‌جایی بدون قطعی |

</details>

---

## ساخت از سورس

نیازمند **Go 1.27+** (مطابق [`go.mod`](go.mod)):

<div dir="ltr">

```bash
# Run tests & build CLI binary
go test ./...
go build -trimpath -ldflags="-s -w" -o mailbox-tunnel .

# Build Windows Desktop GUI (requires Wails v2)
cd desktop && wails build
```

</div>

برای ساخت **Android APK**، ورک‌فلو [`android`](.github/workflows/android.yml) را در GitHub Actions اجرا کنید یا به‌صورت محلی `gomobile bind` + Gradle 8.11.1 (Java 17 + Android NDK) را اجرا نمایید.

---

## مجوز

منتشرشده تحت مجوز [GNU General Public License v3.0](LICENSE).

</div>
