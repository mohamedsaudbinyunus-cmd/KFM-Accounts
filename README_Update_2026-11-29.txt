IMPORTANT: publish database.rules.json in Firebase (Realtime Database > Rules) BEFORE testing payments - it adds the missing "trx" section.

KFM Accounts update - 29 Nov 2026
Upload together: index.html, KFM_Accounts_Enterprise_2026.html, sw.js (database.rules.json and admin.html unchanged).

1. Phone dock: Home | Accounts | + Add | Others | More
   - Accounts opens Books, Ledgers, Statements & checks.
   - Others opens Trade, People & documents, Tax / assets / tools.
   - More opens every page with search.
2. Dashboard: "Financial health - market view" candlestick chart (open/high/low/close),
   Net worth / Cash / Assets / Receivable, 1M-3M-6M-1Y, MA3 line, volume bars,
   hover or touch crosshair, trend, volatility and max drawdown. Hide/show it in Customize.

KNOWN PROBLEM IN THE FILE YOU SENT: the script that starts with the profile menu / plan cards (function payHTML)
is cut off in the middle - the end of payHTML, renderAccount and renderPaywall are missing - so the browser rejects
that whole script (profile menu, subscription screen, plan locks). Restore it from your last working backup.
