KFM Accounts v91
- User app : index.html
- Admin app: kfm-ctl-bf551150187669bd.html   (secret file name. Never link to it publicly. Bookmark it.)
  To change the secret name: rename the file; nothing else needs editing.
- Real data is NOT in these files any more. Everything is read from Firebase after login.
- Publish database_rules.json in Firebase Console > Realtime Database > Rules.
- Recommended in Firebase Console: restrict the Web API key to your domain, turn on App Check,
  enable email-enumeration protection, and keep the admin login on a strong password with 2-step.
