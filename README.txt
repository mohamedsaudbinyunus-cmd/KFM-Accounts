KFM Accounts - full app (final, v78)
1) Firebase Console > Realtime Database > Rules: paste database_rules.json and Publish (do this first).
2) Upload EVERY file in this folder to your hosting, in the same folder (replace the old ones).
3) Open the site and press Ctrl+Shift+R (phone: close the app and open again).
Main app: index.html   |   Admin panel: admin.html

v74 changes
- admin.html now uses its own Firebase session ("kfm-admin"), so you can be signed in to the app (index.html) and the admin panel with DIFFERENT accounts on the same device. Logging out of one does not log out the other.
- index.html: frosted-glass sidebar (collapses to an icon rail, menu search, night-mode switch, user card) and a new warm gold app background. Login pages are unchanged.
- First time after uploading: sign in to admin.html once more (it now keeps a separate login).

v75 changes
- Receipt print (Receipts page > Print) now uses the cream ledger-paper layout: Particulars / Debit / Credit, double-rule total, green "Balanced / মিলেছে" stamp. Follows the app language (English / বাংলা).
- admin.html now has the same gold + glass look as the app (glass sidebar, glass cards, gold buttons, drifting liquid background). Admin login page is unchanged.
- index.html: "liquid glass" surfaces (blurred translucent cards, glossy edges, animated gold liquid background).

v76 changes (6 Dec 2026)
- Phone fix: the side menu no longer covers the screen. It opens from the menu button, scrolls, and closes by tapping outside, swiping left or choosing a page.
- New dashboard top: balance card, large Money in / Money out buttons, 8 icon shortcuts, search.
- "Old view" removed.
- Entrance, page, menu and button animations; lighter blur effects on phones.
- Statements table fits a phone screen. The floating + no longer overlaps the bottom bar on phones.
- After uploading: close the app completely and open it again (twice if the old screen still shows).

v77 changes
- Pages the admin has not permitted are now completely hidden for team members and subscribers: menu, bottom "Others" sheet, page search, dashboard shortcuts and the + buttons. Opening one directly is refused.
- New pages: My access, My entries, Where money was spent, Team activity (menu group "My work").
- admin.html: the permission lists include the new pages and show which extra pages each switch also controls.

v78 changes
- New pages (menu group "Shared with admin"): Customers & suppliers, Cash handover, Expense requests.
- Everything saved on them goes into the admin's book with the name, role and time of who added it. The admin (and Owner/Manager/Accountant) can edit, delete, approve or reject. Cashier/Operator can only add.
- Added to the admin permission list (Settings > Team role access) so each role can be switched on or off.

FINAL CHECKLIST
1) Firebase Console > Realtime Database > Rules: paste database_rules.json and Publish (no change needed from v75).
2) Upload EVERY file in this folder, replacing the old ones (index.html, admin.html, sw.js and the rest).
3) Close the app completely and open it again; if the old screen shows, do it once more.
4) Admin panel > Settings > Team role access: tick the pages each role may open, then Save.

v79 changes
- Admin > Settings > Team role access now has a switch for ALL 86 pages for each role (Owner, Manager, Accountant, Auditor, Cashier, Operator, Viewer). The 24 pages that were tied to a parent page (Command centre, Employees, Invoices, Day summary, ...) now have their own switch.
- Roles you saved before keep working as they were; after you press Save once, every page is controlled individually.

v80 changes
- admin.html > Settings is now a phone-style settings hub: search, profile card, quick tiles and grouped rows (Pricing, Plans, Free trial, Team role access, Mobile wallets, Bank, Online checkout, Support). Tap a row to open only that section; the Save button stays at the bottom. Unsaved edits are kept while you move between sections.

v81 changes (Aurora Gold finish: index.html + admin.html)
- New colour theme: deep obsidian + champagne gold with an emerald aurora glow (dark) and ivory/champagne with sage-mint glow (light). Glass cards now have a gold rim that brightens on hover; gold scrollbars, selection and focus rings.
- Motion: cards, table rows, lists and charts rise/grow in when you open a page or tab (they do NOT replay on live updates or while typing); liquid-gold primary buttons; gold ripple on tap/click; animated gold-sheen page titles; menu icons wiggle on hover; active menu item glows; bottom-bar pop; floating "+" pulse; modals, toasts and dialogs spring in.
- Ambience: slow drifting gold dust plus a soft light that follows the mouse (desktop).
- Respects your app's animation switch (Settings > animations off) and the phone's "reduce motion" - everything calm turns off.
- Sign-in pages and all app logic are unchanged. Nothing to change in Firebase rules.
- Upload index.html and admin.html (replace old ones), then close and reopen the app (twice if the old look shows).

v81b fix
- The finish layer now follows the palette chosen in Settings (and Night mode): background, sidebar, top bar, buttons, balance card, toast, scrollbars, gold dust and ripple all use the chosen colour. In admin.html the accent dots now work again and tint the whole panel.
