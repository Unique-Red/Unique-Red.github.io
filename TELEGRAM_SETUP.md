# Telegram Real-Time Job Alert Setup

This guide walks you through setting up real-time push alerts to your phone whenever new **KTP Associate** or **Global/UK Remote Backend** opportunities are discovered.

---

## Step 1: Create Your Free Telegram Bot (1 minute)

1. Open Telegram and search for `@BotFather` (verified bot with blue checkmark).
2. Send: `/newbot`
3. Follow the prompts:
   - Enter a display name (e.g. `Noah Job Radar`).
   - Enter a username ending in `bot` (e.g. `NoahJobRadar_bot`).
4. `@BotFather` will reply with your **HTTP API Token** (e.g. `7891234567:AAFnK_example_token_here`).
   - Copy this token. This is your `TELEGRAM_BOT_TOKEN`.

---

## Step 2: Set Up Your Chat ID (Personal OR Shared Group with Your EA)

### Option A — Shared Group with Your EA (Recommended)
Both you and your Executive Assistant (EA) receive every `<24h` alert in one shared thread, complete with a **1-tap Cover Letter link** and **Direct Apply link**, so your EA can reply `"Applied ✅"` directly under each job:

1. Create a new **Telegram Group** and add both **your EA** and **your Telegram Bot**.
2. Open the group's settings and promote your bot to **Admin** (with permission to Post Messages), OR message `@BotFather` ➔ `/setprivacy` ➔ select your bot ➔ `Disable`.
3. Send any message in the group (e.g. `hello`).
4. Run the built-in discovery command locally:
   ```powershell
   python scripts/job_crawler.py --get-chat-id
   ```
5. Copy the negative **Group Chat ID** printed (e.g. `-1001234567890`). This is your `TELEGRAM_CHAT_ID`.

### Option B — Personal Direct Chat Only
1. Start your new bot by opening the link provided by BotFather (or search your bot username in Telegram and tap **Start**).
2. Send any test message to your bot (e.g. `hello`).
3. Now search for `@userinfobot` in Telegram and send it `/start`.
4. `@userinfobot` will instantly reply with your numeric **Id** (e.g. `123456789`).
   - Copy this number. This is your `TELEGRAM_CHAT_ID`.

---

## Step 3: Add Secrets to GitHub (1 minute)

1. Open your GitHub repository in your browser:
   `https://github.com/Unique-Red/Unique-Red.github.io`
2. Click **Settings** (top tabs) ➔ **Secrets and variables** (left sidebar) ➔ **Actions**.
3. Under **Repository secrets**, create or update:
   - **Secret 1**:
     - Name: `TELEGRAM_BOT_TOKEN`
     - Value: *(Paste your bot token from Step 1)*
   - **Secret 2**:
     - Name: `TELEGRAM_CHAT_ID`
     - Value: *(Paste your Shared EA Group ID `-100...` or personal numeric ID from Step 2)*

---

## Step 4: Testing & Running

- **Verify Group / Bot Delivery**:
  ```powershell
  python scripts/job_crawler.py --test-alert
  ```
- **In GitHub**: Go to **Actions** ➔ Click **Automated KTP & Job Radar Crawler** ➔ Click **Run workflow**.
- **On Your Computer**: In PowerShell, you can run anytime:
  ```powershell
  $env:TELEGRAM_BOT_TOKEN="your_bot_token"
  $env:TELEGRAM_CHAT_ID="-1001234567890"
  python scripts/job_crawler.py
  ```
Whenever new `<24h` roles match your profile, your shared Telegram group will receive real-time alerts with both a **Direct Apply** button and a **1-Tap Tailored Cover Letter** link!
