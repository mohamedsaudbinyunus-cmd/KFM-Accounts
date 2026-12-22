KFM Accounts (new edition, "Classic")
User app : index.html
Admin app: kfm-ctl-8331e3c0ec646261.html   (keep this file name private)
Firebase project: kfm-accounts  (separate from the old app; starts empty)

SETUP, in this order
1. Firebase Console > Authentication > Sign-in method: enable Email/Password and Google.
   (Apple, Microsoft, Facebook buttons work only if you also enable those providers.)
2. Realtime Database > Rules: paste all of database_rules.json and Publish.
   Do this before using the app. A database in test mode can be read by anyone.
3. Upload ALL files to a new host / new folder (https required).
4. Authentication > Settings > Authorised domains: add your web address.
5. Open the app and create your own account. Copy your User UID from Authentication > Users.
6. Realtime Database > Data: add   admins / <your UID> = true   (boolean). Then open the admin file.
7. In the admin app, set price, bKash/Nagad numbers and other settings.
