# MSME Khata — Changelog
## 1.8.0 — 27 Dec 2026 (all three apps)
- New "Verify before filing / submitting" card on GST, CMA, Loan Assessment and Stock Statement pages: automatic checks (practice data, balance sheet, invalid amounts, GSTIN formats, period, GSTR-2B entered, DP margins, current ratio and Nayak consistency, loan amount, existing limit) with pass / warning / fail and fix hints, plus owner sign-off checklist (name, date, ticks).
- Printouts carry "VERIFIED BY OWNER" or "NOT VERIFIED" with the check counts.
## 1.7.0 — 27 Dec 2026 (Trading and Mfg only; Service stays 1.6.1)
- Shared calculation source MEK_CALC: Nayak (sales 100L -> WC need 25L, bank finance 20L everywhere; 15L and 18.75L variants removed).
- Recommended limit = lowest of MPBF/Nayak eligibility, WC gap, Drawing Power, amount requested; Nayak tested on aggregate WC limits (existing + proposed); PROVISIONAL label when no existing limit / projected NWC blank.
- One current-ratio definition (CA / all current liabilities incl. CC/OD, GST payable, other, TL instalments due) on Analytics, CMA, pack, letter.
- DP margins must be 1-99% inside the calculation; blank/0/negative/100+ gives DP 0 with a Hindi message.
- Debtor advances carried forward into ageing and DP-eligible debtors (advance 10,000 before invoice 10,000 -> 90+ and eligible both 0).
## 1.6.1 — 27 Dec 2026
- CMA Form IV recommended amount: up to ₹5 Cr limit the higher of MPBF (Method II) and Nayak; above ₹5 Cr MPBF only (label shows which rule applied).
## 1.6.0 — 27 Dec 2026 (deep GST/bank audit, partial)
- CSV formula-injection guard on every CSV export.
- Practice-data watermark and heading on every printout while practice mode is on.
- GST challan: RCM tax recorded in the GST sheet can be paid even when ITC exceeds output.
- GSTR-1: credit notes of B2B sales are no longer netted into the B2C table.
- GST sheet: books ITC now includes expense ITC.
- Bank-wise reconciliation: first-day receipts/payments no longer double-counted in opening.
- Drawing power margins must be 1%-99%.
- Restore: warns for different business/sector and for an older backup (invoice-number reuse risk).
- NOT done (see report): GSTR-1 full tables, GSTR-3B tables, portal JSON, Tally GST, HSN post-2025 rates, filed-period lock, annualisation basis, projected BS/CF fixes, CMA pack export.
## 1.5.1 — 27 Dec 2026
- GST sheet: total cash line (net GST + RCM), excess-ITC carry-forward label, RCM-ITC wording, "2B not entered" note, no negative-zero.
- WIP finish tracking made reliable (waits up to 3 minutes). Unused Punjabi table removed. Punjabi scope stated correctly: GST/CMA cards show Hindi converted to Gurmukhi (reads less naturally). sw cache v34.
## 1.5.0 — 27 Dec 2026
- Punjabi (Gurmukhi) mode on everyday screens, menus, messages and Madad. Machine-assisted: Hindi labels converted to Punjabi; please have a Punjabi speaker review wording. GST/CMA cards remain Hindi/English.
- In-app "What's new" list (Madad screen). sw cache v33.
## 1.4.0 — 27 Dec 2026
- Version number shown in app and launcher. Mfg open batches (WIP). GST RCM / blocked ITC / GSTR-2B sheet. Home start checklist. Auto read-aloud switch.
## 1.3.0 — Hindi for help text and admin screens
## 1.2.0 — Hindi on daily screens (menu, headings, hints)
## 1.1.0 — Mfg batch-delete stock guard; Service bill lock + open-job profit; Madad WhatsApp hidden; email removed from launcher
## 1.0.0 — 26 Dec 2026 — first complete GitHub set (3 apps, launcher, service worker, manifests, icons)
