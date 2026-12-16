v90 NEW: database_rules.json has a new path favs/<uid>. Favourite pages are saved online per user and follow them to any device.
  >> Publish the new database_rules.json in Firebase Console > Realtime Database > Rules (without it favourites stay on one device; nothing breaks).

KFM Accounts - full app (final, v87)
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

v82 changes - BUSINESS PACK (index.html + admin.html + database_rules.json)
- New purchasable "Business Pack" (default 100 taka / year; change in Admin > Businesses > price). Buyer pays from Menu > Business Pack; Super Admin approves in Payments as usual.
- On approval the buyer becomes the OWNER of a separate business with their own data book and a 6-character Business Code (shown as XXX-XXX).
- Owner Control Center: Home, Team (add employees, role + page access per employee, pause/remove), Work (assign tasks), Inbox (messages + login alerts), Settings (business name, new code).
- Employees sign in from the login page > "Business Code" tab (code + email + password), or join with the code from an existing account. The owner gets a message each time an employee logs in. Employees see only the pages the owner allowed, plus "My Work".
- Login page shows the Business Pack (100 taka/year) card and the Business Code login.
- admin.html > new "Businesses" tab: every business, its owner, team, activity, data book, chat with owner, new code, pause, extend, delete; create a business for any user.
- IMPORTANT: Publish the new database_rules.json in Firebase (Realtime Database > Rules > Publish). Without it, business features are blocked by the server.
- Upload index.html and admin.html, then close and reopen the app (twice if the old screen shows).

v83 changes (9 Dec 2026) - Business Pack fixes
- Inbox fixed: the Owner Control Center no longer slides sideways and cuts off the left side (cause: the tab bar scrolled the whole panel). Inbox is now a messenger: thread list with unread counts, day separators, times, "Super Admin" shown once, Enter to send, and new messages appear live while you type.
- Anyone can buy the Business Pack: free-trial users, paid users and users whose plan expired. The Business pages were wrongly locked to Ultra only. Expired users also get a "Buy Business Pack" button on the subscribe screen.
- An active Business owner gets every KFM page and is not blocked by the subscribe screen.
- New card "What your business can use" (Owner Control Center > Settings, and on the Business Pack page): every feature, the roles you can give, and all pages by group.
- No database rules change needed. Upload index.html (and the other files), then close and reopen the app.

v83b - FREE BUSINESS PACK FOR EVERYONE (index.html + admin.html + database_rules.json)
- admin.html > Businesses > "Business Pack price": new switch "Free for everyone". Tick it and press Save.
- While it is on, every user (free trial, paid, expired) sees "Start my business - free", types a business name and the business starts at once: 1 year, own Business Code, no payment, no approval. Owners can press "Extend 1 year - free" near the end.
- Untick it to go back to paid (100 taka/year). Businesses already created stay active.
- IMPORTANT: publish the new database_rules.json (Firebase > Realtime Database > Rules > Publish), otherwise free start is blocked by the server.

v83c - BUSINESS PACK ACCESS (admin.html + index.html + database_rules.json)
- admin.html > Settings > "Business Pack access" (Team group): the same page switches as Team role access / Free trial. Tick the pages every Business may use, then press Save settings. Select all / Clear all buttons included.
- Switched-off pages are hidden for all business owners and all their employees. In the owner's Control Center the employee page list and the "What your business can use" card show only the allowed pages.
- A business owner who also has a normal paid plan keeps the pages of that plan. Account, Settings and My Work always stay open.
- Saving price / "Free for everyone" in the Businesses tab no longer erases this list.
- Publish the new database_rules.json again (Firebase > Realtime Database > Rules > Publish).


=== v84 additions ===
1. MESSAGE ADMIN (index.html): every signed-in user gets a floating chat button and a "Help > Message Admin" menu item. Quick-topic chips, unread badge, "Seen" ticks, replies appear live.
2. ADMIN > MESSAGES (admin.html): inbox with search, Unread/Open/Resolved filters, reply, quick replies, Resolve/Reopen, delete chat, "+ New" to start a chat with any user, unread badge on the tab and browser title.
3. SERIAL MENU: sidebar groups are numbered 1..N in working order (Overview, Setup, Daily work, New, Transactions, Shared, My work, Journals, Ledgers, Documents, Reports, Smart tools, Advanced, Team, Business, Help, App). To change the order edit the ORDER array in the script id="kfm-serial-menu" in index.html.
4. FIREBASE RULES: database_rules.json now has "support" and "supportMeta". PUBLISH THE NEW RULES in Firebase Console > Realtime Database > Rules, otherwise the chat shows a load error.
5. PROFILE CARD: the card at the bottom of the menu shows your photo and name; click it to open Settings > Account (change photo, name, phone, business). The arrow button on it still signs out.
6. TEAM MEMBERS: members of the admin's team no longer see the Business group and cannot open Business Pack / Owner Control Center / My Work. (Business employees keep their own limited menu.)
7. TEAM CHAT: the admin's team members get a "Team / Manager" tab inside the chat panel (💬 button or Help > Message Admin). They pick the Manager or any teammate and chat privately; unread badges and "new message" notices work. New Firebase rules: teamDir, teamInbox, teamDM (publish database_rules.json again). Teammates appear in the list after they open the app once.
8. 16 EMPLOYEE ROLES (+ Owner): Manager, Assistant Manager, Supervisor, Accountant, Bookkeeper, Auditor, Cashier, Sales Executive, Purchase Officer, Store Keeper, HR & Payroll Officer, Team Lead, Data Entry, Delivery Man, Operator, Viewer. They appear in Admin > Users (role list), Admin > Roles (cards + permission table), Team role access, and in the Business Pack "roles you can give". Add/edit/close/export limits of each role are in the PERM table (index.html) and the Roles table (admin.html).
9. CHAT TABS for team members: Admin | Manager (opens the manager chat directly) | Inbox (all conversations, search by name or role, unread first). Managers see Admin | Inbox.
10. ADMIN BROADCAST: Admin > Messages > the megaphone button sends one message to everyone, to all team members with a role, or to one role. Each person receives it in their Message Admin chat.
11. PUBLISH database_rules.json again (new roles are allowed in the rules).
12. An admin account that uses the main app can message the admin and reply in its own chat (rules updated; publish database_rules.json again).
13. TEAM LIST AUTO-FILL: when you open the admin app, it writes every role holder into teamDir, so Manager and Inbox show people even before they open the app. Needs the updated database_rules.json.


=== v85 additions (11 Dec 2026) ===
1. ADMIN > USERS > "＋ Add user": one form that creates the login (email + password), the role, the access days and a full member profile: PHOTO (upload or camera, cropped to ID size), full name, father's name, mother's name, DATE OF BIRTH, gender, blood group, ID number, phone, address, emergency contact, member number (auto from 10001), department/title, joining date, note. A live member-card preview updates as you type.
2. After creating you get the login details (copy button) and can print the card. Every row in Users also has "Details & card" to add or edit the same details for existing users and print their card (Print > Save as PDF works too). Photos show in the Users list; search also finds the member number.
3. Printable MEMBER CARD in the style of an admit card: navy header, orange band with the role, photo box, number/name/father/role/date of birth, phone/email/blood/joined/valid-until table, address, signature line.
4. COLOURFUL BUTTONS (index.html + admin.html): the golden buttons are now a flowing gold > orange > pink > violet > blue gradient with a light sweep; ordinary buttons have glass faces with a rainbow rim, each in a different colour; delete buttons are coral-red; active menu items and tabs are colourful too. Respects "animations off" and phone "reduce motion".
5. PUBLISH database_rules.json again (new "userCards" node). Without it the new form cannot save the details.
6. Upload index.html, admin.html, database_rules.json (and the other files), then close and reopen the app (twice if the old look shows).
7. Note: the new user is created with the Firebase email/password sign-in, so it must be enabled (it already is for the app). The admin stays signed in while the account is created.

=== v85b additions - MANAGER DASHBOARD + CASH HANDOVER RECEIVING (index.html) ===
1. New page "Manager dashboard" (menu group "Manager", first in the menu). Shown to the Manager, Assistant Manager and Owner of a team book, and to the admin. A Manager lands on it once each time the app is opened.
2. It shows: money in hand now, cash waiting to be received, received today / this month / in total, money in and out today, expense requests waiting (approve or reject right there), team activity today, and recently received cash. Quick buttons open New entry, Handovers, Requests, Team activity, Reports and Cash book. A red badge on the menu item counts what is waiting, and the Manager gets a pop-up when new cash is handed over.
3. CASH HANDOVER now works in two steps. Anyone with the page (cashier, operator, delivery man, store keeper...) counts the cash and presses "Hand over to manager": it is saved as Waiting. The Manager (or Assistant Manager, Owner, admin) presses Receive, counts the cash, and confirms the amount. Only then is it counted as received and added to the manager's cash totals. If the counted amount differs, the difference is shown. The Manager can also reject with a reason. Nobody can receive their own handover. Every receive/reject is written to the activity log with name and time.
4. Older handover records (before v85b) are kept and shown as "Old record"; they are not added to the received totals.
5. Nothing to change in Firebase rules for this part. Upload index.html and reopen the app.

=== v85c - one classic colour + serial menu (index.html, admin.html) ===
1. Buttons are now ONE classic colour (royal blue, light to dark shade of the same colour) instead of rainbow. Delete buttons stay red. To change the colour, edit the 4 values --kb1, --kb2, --kb3, --kbs at the top of <style id="kfm-colourful"> in index.html and admin.html.
2. Menu order: "Manager" (Manager dashboard) is now the FIRST group, then Overview, Setup, Daily work, New, Transactions, Shared with admin, My work, Journals, Ledgers, Documents, Reports, Smart tools, Advanced, Team, Business, Help, App. In "Shared with admin" the order is Cash handover, Expense requests, Customers & suppliers.
3. The small step numbers beside the menu group names are removed (the order stays). The only number left is the red badge on Manager dashboard when cash or a request is waiting.
4. Manager dashboard, Add user form and member card use the same blue colour.

v86 changes (11 Dec 2026)
- admin.html > Settings: new "Appearance" section at the top, same as the app: Light / Dark / Auto, 23 colour themes + "Your colour", Animations, Striped rows, Compact tables. The colour theme changes the whole admin panel (background, buttons, highlights). "Default" keeps the old look.
- Messages (admin) and Message Admin (app): new round + button next to the message box. Choose Photo, Camera or File. Photos are shrunk automatically; other files up to 400 KB. A preview shows before sending, and the other side taps the picture or file to open or download it.
- IMPORTANT: publish database_rules.json again (Firebase Console > Realtime Database > Rules > Publish). Without it, sending a file is refused.
- Business Pack: employees can no longer message the Super Admin (the app's message button and menu entry now read "Message Owner" and open the owner chat). The owner still has the Super Admin chat. database_rules.json also blocks it, so publish it again.
- Cash handover: the manager can now delete any handover (with a confirm that shows who/date/amount, and an entry in the activity log). Month selector (‹ month ›, drop-down, "All time", "This month") with monthly totals: received, handed over, difference, rejected. Manager sees the waiting list first; others see the hand-over form first.
- Manager dashboard: Delete (🗑) on waiting and received rows, and the same month selector on "Received cash"; the "Received" tile follows the chosen month.
- Menus: important items are now at the top. App: Manager, Overview, Message, Business, Cash handover (Shared with admin). Admin: Overview, Businesses, Messages, Payments, Users, Team, Console, then the rest.
- Admin menu is now in serial order with numbered headings: 1 Daily work (Overview, Businesses, Messages, Payments, Users), 2 People & access (Team books, Roles, Security, User data), 3 Money (Billing, Renewals, Reports, Bulk actions), 4 Tools (Console, Live timeline, Notify, Tools, AI assistant), 5 System (Settings). "দলের হিসাব" is now "Team books" in the English admin.
- Admin Overview: a new quick-action row (Messages, Payments, Users, Businesses, Renewals, Reports with live counts) sits under the numbers; "Needs attention" and "Latest payments" now come before the big market chart.
- Business Pack pages: the admin's "Business Pack access" list (Settings > Team > Business Pack access, or the new "Choose pages" button on the Businesses tab) now controls the business OWNER too, not only employees. A page you switch off is hidden for the owner even if the owner also has a paid plan. New "Essentials only" preset button. Press Save in Settings after choosing.

v87 changes
- Publish the NEW database_rules.json first (Firebase > Realtime Database > Rules). It adds Business Chat, voice messages and Business Pack access v3.
- Every switch (app and admin) now follows the chosen theme colour.
- New main dashboard (Dashboards > Home) with cash, KPIs, trends, alerts, targets and shortcuts. The old one is still reachable ("Classic dashboard").
- Separate dashboard per team role (Manager, Accountant, Auditor, Cashier, HR, Sales, Purchase, Store keeper, Data entry, Delivery, ...): menu "Dashboards" > "<Role> dashboard".
- 18 new pages: P&L, trend, category analyzer, spending calendar, weekly report, cash runway, net worth, monthly targets, category budgets, daily closing, attendance, leave, notice board, team leaderboard, delivery tracker, purchase orders, stock log, audit checklist.
- Admin > Settings > Business Pack access now lists EVERY page of the app (not only 62), plus the new pages. Save once to apply (stored as accessV 3). Plans, trial and roles also list the new pages; until you save, the new pages stay available as before.
- Voice messages: mic button in Support chat (user and admin Messages) and in Business chat.
- Business chat: business owner and employees talk to each other and to the whole team. Employees can never message the Super Admin (support is closed to employees; Business chat is private to the business).
- Not included: voice in team-to-team (non-business) direct messages.

v87 update 2
- Every team member (Manager, Accountant, Cashier, ...) now lands on, and can only open, THEIR OWN role dashboard. Nobody can open another role's dashboard. The owner/main account keeps the new main dashboard.
- The floating chat buttons are gone. One "Messages" button sits in the top bar (and one "Messages" menu entry). It opens Business chat (owner/employees), and owners find "Admin support" inside the same list. Users with no business open Admin support directly.
- iPhone: the status-bar area (clock/battery) now has a solid strip so page content no longer shows behind it.

v87 update 3
- All icons are now real line icons (SVG), not emoji, in the menu, dashboards, new pages and chats. Text typed by users inside messages is left as typed.
- Chat redesigned like WhatsApp: back button + name pill at the top; "+" , rounded input, camera, and a green mic button that turns into a green send button when you type. Same style in Admin support chat and Business chat.

v87 update 4
- The top bar (menu, Messages, search, profile) is now fixed at the top on every page, so the menu button never covers the content while scrolling (iPhone).
- Dashboard banner text is now always white and readable on every theme colour (green, gold, ...).

v87 update 5
- Top bar now starts below the iPhone clock / Dynamic Island (safe area), solid colour, always visible while scrolling.

v88 - Easy Home + All pages
- Home: Total assets, Liabilities, Net worth; Cash / bKash / Nagad / Bank / Savings cards (tap to open the account);
  Money in / Money out buttons; charts (balance trend 7/30/90 days, assets donut, income vs expense, spending donut);
  My shortcuts; Latest entries.
- All pages: every page you can open, with search, group chips and a star to pin shortcuts to Home.
  Reach it from the sidebar (top), the top bar, or the phone dock ("All pages").

v88b
- Main dashboard (Home / Dashboard) is only for the account holder (admin). Team members (Accountant, Cashier, Manager, etc.)
  cannot open it; they get their own role dashboard ("My dashboard"; Managers also get the Manager dashboard).
- Left menu shows only your favourite pages (pin with the star in "All pages"). A button at the top switches to the full menu;
  typing in "Search menu" also searches everything.

v88c
- Printing fixed for every page (Journal, Ledger, Reports...): prints only that page's data with a small header
  (business name, page title, date), white background, no menu/dashboard/buttons, Edit/Delete column removed,
  table headings repeat on each page, landscape automatically for wide tables. Works with Ctrl+P too.
- Home layout: all rows/boxes now line up with equal heights and widths.
