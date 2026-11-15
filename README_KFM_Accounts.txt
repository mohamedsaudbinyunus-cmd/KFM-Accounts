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

