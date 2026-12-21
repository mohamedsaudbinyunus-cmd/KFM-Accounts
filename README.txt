KFM Accounts v93  (Apple design edition)
- User app : index.html
- Admin app: kfm-ctl-bf551150187669bd.html   (secret file name. Never link to it publicly. Bookmark it.)
- v92 admin: classic outline line icons (SF Symbols / Instagram style) replace all emoji and glyph icons.
- v92 changes: one unified Apple-style design (SF type, #f5f5f7 canvas, white cards, one blue accent, dark mode),
  new sign-in screens for both apps (inset grouped fields, segmented Personal/Business control, clean Business Pack card),
  iMessage-style chat bubbles in the user app chat and admin Messages. Old gold / black sphere login layers removed.
  No logic, database or rules were changed.
- Real data is NOT in these files. Everything is read from Firebase after login.
- Publish database_rules.json in Firebase Console > Realtime Database > Rules.

v93 changes (fix + polish):
- FIXED: the app no longer opens on "My account / Subscription and payment". Cause: the plan check ran before Firebase had
  confirmed you are an admin / active, so it wrongly said "This feature is disabled for your current plan" and sent you to
  My account. Now the app opens on Home, and the plan page only opens when you tap it yourself.
  (Expired / unpaid accounts still get the subscribe screen as before.)
- FIXED: the small message bubble (toast) was hidden behind the bottom bar. It now floats above it.
- NEW: real offline service worker (sw.js). App opens offline; new versions are fetched automatically when online.
- FIXED: messages that said "database.rules.json" now say the correct file name: database_rules.json.
- Manifest colours now match the app; safe-area / tap polish for iPhone.
Upload ALL files to your host (replace the old ones). Then close the app fully and open it twice so the new version loads.

v94 changes (phone <-> laptop sync fix):
- NEW: Settings -> Cloud sync -> "Sync check". Shows the signed-in email + account ID, Firebase connection, admin/subscription status,
  entries on this device vs in cloud, and tells you in plain words what is wrong (different account, rules not published,
  expired subscription, offline, wrong clock).
- NEW: buttons "Send this device's data to cloud" (use on the phone) and "Get cloud data onto this device" (use on the laptop).
  Get... downloads a backup file first.
- FIXED: sync timestamps now use Firebase server time, so a wrong phone/laptop clock can no longer make one device ignore the other.
- FIXED: "Checking..." no longer hangs forever; after 10 seconds it says it cannot verify and points to the Sync check.
Upload ALL files (replace old ones). Close the app fully and open it twice.

v95: "Checking..." now resolves in 3 seconds (connection pre-warmed). Admin page: login opens YOUR OWN books automatically; new "My data" tab button; admin check has an 8s timeout with a clear error.
