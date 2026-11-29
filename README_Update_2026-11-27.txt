KFM Accounts interface update

Updated files
- index.html
- KFM_Accounts_Enterprise_2026.html
- admin.html
- sw.js

What changed
- Added the Export design — Excel & PDF settings subpage.
- Restyled the subscription screen with clear term cards for 1, 2, 3 and 5 years. Totals are calculated from the annual price configured by the administrator; no discount or feature tier is invented.
- Refined the payment method cards for bKash, Nagad, bank transfer and hosted checkout, with layouts that reflow on phone screens.
- Added a secure-checkout setup panel in the admin payment settings.
- Kept the existing transfer submission and administrator review workflow.

Payment status
The hosted checkout option is a design placeholder marked “Merchant setup required.” No card, bKash or Nagad charge is processed by that option. Live gateway payment needs an approved merchant account and a server-side integration with provider validation. Do not put gateway passwords or card details in the HTML or Firebase Realtime Database. Do not send credentials in chat.

Publishing
Replace the matching app files with the updated files above and publish them together. The database rules were not changed. Follow the existing README's Firebase rules and static-hosting instructions for your project.

Plan offer update
- Admin can set Starter, Basic, Pro and Ultra current price, old/comparison price, monthly or yearly term, and offer bullets. Discount badges are calculated from the entered prices.
- Re-publish database.rules.json with index.html, KFM_Accounts_Enterprise_2026.html, admin.html and sw.js.
- Starter, Basic, Pro and Ultra progressively unlock larger page groups. Admin can edit prices, billing period and the offer bullet copy; app access follows the tier page groups.
- Hosted card / wallet checkout remains setup-required; bKash, Nagad, Rocket and bank transfers still use admin review.

Tier features
Starter: dashboard, daily entries, cash book, journal, ledger, chart of accounts and core reports. Basic adds debtors/creditors, sales/purchases, expenses, income, receipts, vouchers and statements. Pro adds inventory, POS, payroll, fixed assets, VAT, budgets, bank reconciliation, cash flow, adjustments, closing and audit tools. Ultra unlocks all remaining pages, including operator tools, the data hub, web page, textbook layouts and advanced reports. Account, settings and introduction remain available to all plans.

Profile and navigation update
- Removed the Introduction page from app navigation and the workspace page list. Saved profile data remains available.
- Added profile editing to Settings. The Settings picture uses the same avatar and photo source as the app profile menu and top bar.

Mobile navigation update
- Refined the responsive mobile dock, made More open the page drawer, and moved Back to top above the dock. The center shortcut adapts to the current module, such as sales, stock, debtors or creditors.

Sequenced mobile navigation
- Reworked the phone dock around a raised center Add button, with Home, Journal, Ledger and More nearby. The More panel surfaces the profile, plan, language, theme and settings options, plus searchable feature groups in numbered order.

Admin plan access and mobile navigation
- Starter, Basic, Pro and Ultra each have editable feature switches in Admin. Saved Firebase plan settings control subscriber page access.
- The phone dock has a raised center Add button with Home, Journal, Ledger and More. More provides the profile, plan, language, theme and settings shortcuts, plus searchable feature groups in numbered order.

