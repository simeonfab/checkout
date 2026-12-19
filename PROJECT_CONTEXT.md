# CheckOut Project Context

CheckOut is a mobile-first Next.js TypeScript PWA for pre-alpha testing.

## Purpose

The app helps people record what they personally confirmed before leaving home. It should reduce uncertainty by showing a timestamped record and optional photos. It must not claim to verify safety.

## Current Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- PWA manifest and service worker
- LocalStorage only
- No backend
- No auth

## Current Features

- Home screen with a large "I'm leaving" button
- Prominent last recorded check summary
- Review last check flow
- One-item-at-a-time leaving-home checklist
- Per-item timestamps
- Optional photo attachment stored as a local data URL
- Settings screen for adding, renaming, deleting, and reordering items
- Per-item photo setting: optional, suggested, or required
- Required-photo items cannot be recorded without a photo
- Mobile camera hint via `accept="image/*"` and `capture="environment"`
- Local history of completed sessions

## Default Checklist

1. Cooker / hob off - photo suggested
2. Windows closed - photo optional
3. Lights off - photo optional
4. Keys, wallet, phone - photo optional
5. Front door locked - photo optional

## Safety Wording

Use language like:

- "You confirmed"
- "User-confirmed"
- "Last recorded check"
- "Checked at [time]"
- "Recorded at [time]"

Avoid language like:

- "Safe"
- "Secured"
- "Verified"
- "Protected"

Required disclaimer:

> This app records what you confirm. It does not independently verify appliance, lock, or home status.

## Local Run

```powershell
cd checkout
& "C:\Program Files\nodejs\npm.cmd" install --no-audit --no-fund
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Open:

```text
http://localhost:3000
```

## Mobile Test On Same Wi-Fi

Double-click:

```text
run-mobile.cmd
```

Then open this on a phone connected to the same Wi-Fi:

```text
http://192.168.178.52:3000
```

Leave the command window open while testing.

## Suggested GitHub Repo Name

```text
checkout-pwa
```

## Suggested Next Steps

- Push to GitHub.
- Deploy to Vercel for HTTPS mobile testing.
- Run a 3-5 person pre-alpha test.
- Watch for friction in the first 20 seconds of the leaving-home flow.
- Ask testers whether the record reduces uncertainty without implying objective verification.
