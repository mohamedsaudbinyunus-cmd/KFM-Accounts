ADVANCED LOCKS (v21)
  * Duplicate-payment lock: every TrxID is claimed once, globally (trx/<ID>). The same ID can never be submitted by two accounts.
    The app now saves the payment and the claim in one atomic step; IDs must be letters/numbers only.
  * No silent admin edits: an admin write to a user's data is refused unless it carries a server-timestamped
    adminEdit marker in the same update. The user can read adminEdit/<uid>.
  * Payment records are frozen once created: amount, years, method, TrxID, sender, date cannot be changed by anyone.
    Status can only go pending -> approved/rejected, never back.
  * Profile createdAt is immutable. Subscription end date is capped at 11 years ahead.
  * An admin cannot remove their own admin flag (no accidental lock-out).
  * Re-publish database.rules.json AND upload index.html, KFM_Accounts_Enterprise_2026.html, admin.html, sw.js together.
    Old payments made before this update keep working (the checks apply to new records).

v22 UPGRADE (18 Nov 2026)
  * App Lock: 4 or 6 digit passcode (Settings > Privacy & security). Auto-lock timer, lock now, Face ID / fingerprint
    (where the device supports it), blur in app switcher, wrong-code lockout. Stored only on the device, salted + hashed.
  * Accessibility: text size slider, bold text, high contrast, colour-blind friendly colours, grayscale, reduce motion,
    larger touch targets, underlined links. Hide-amounts privacy mode (tap a number to reveal).
  * Date format choice. Cash book can be shown as 1, 2 or 3 columns (single, double, triple with discount columns).
  * Dashboard: Pro insights (3-month cash forecast and runway, 16-week spending calendar, period comparison).
  * Upload index.html, KFM_Accounts_Enterprise_2026.html and sw.js together. database.rules.json is unchanged.

v23 UPGRADE (18 Nov 2026)
  * 7-DAY FREE TRIAL: every new account (no subscription record yet, not an admin) automatically gets plan "trial" for 7 days.
    The app writes it once (subs/<uid>); database.rules.json now allows exactly that one self-created trial record (max 8 days, only if none exists).
    A trial card with a progress bar shows on the dashboard, and an "Upgrade" sheet appears while the user is mid-use
    (after ~4 minutes of activity, once per day, twice a day in the last 3 days). After 7 days the normal paywall appears with a "free trial ended" message.
  * SETTINGS now work like iPhone Settings: profile card, search, and category pages (Account, General, Accessibility, Appearance,
    Accounting, App Lock & Privacy, Data & Backup, About) with a Back button.
  * You MUST re-publish database.rules.json, then upload index.html, KFM_Accounts_Enterprise_2026.html and sw.js together.

v23.1 FIX
  * App Lock now belongs to each signed-in account (set it in Settings > App Lock & Privacy after logging in).
    The login screen is never covered by a passcode. After login, if that account has a passcode, the lock screen appears;
    signing out removes the lock screen, and other accounts on the same device are not affected.


=== v24 – Face ID + finishing ===
- Face ID / Touch ID / Fingerprint: after you create a passcode the app offers to turn it on; also a big button on the lock screen. Needs https. Passcode always works as backup.
- Launch splash (once per session, skipped if Reduce Motion is on).
- "What's new" sheet shown once after update.
- Offline indicator pill; press/focus/scrollbar/selection polish.
- Home-screen shortcuts (Dashboard, Cash Book, Settings) via ?p=page.
