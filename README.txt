KFM Accounts - full app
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
