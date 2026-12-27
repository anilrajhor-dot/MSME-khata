# Audit fix report (26 Dec 2026) — v4

## Fixed and tested (Trading, Service, Mfg)
- First open: choice screen "मेरी दुकान शुरू करें / नमूना देखें". Sample never becomes live data (uses Practice mode: banner + exit). Setup wizard now has Skip, SHG constitution, capital zero allowed.
- Opening debtors/creditors now show in balances and ageing alongside normal entries.
- Bill: stock check counts imported stock too; cost of goods drawn from indigenous then imported pool.
- GST: invoice tax in paise (no whole-rupee rounding); odd-paise CGST/SGST split (SGST = tax − CGST); GSTR-1 B2C table excludes B2B sales; new "GST challan paid" card (posts cash/bank, reduces payable, books stay balanced).
- Bank reconciliation date gap now uses true difference (earlier clamped to 0).
- Empty business: health score 0 and loan-readiness 0 (was 34%/55).
- Current ratio excl. TL denominator corrected; Drawing Power uses paid-stock method; depreciation capped at WDV and annual estimate on WDV; MPBF floored at 0 and 1st-method row added.
- Safety: AI advisor text escaped; eval removed from photo callback.
- Dates use India time (IST) everywhere; visible "ME Khata" renamed "MSME Khata".
- Phone Back button: closes flow, then goes to Home, then asks to press again to exit.
- NEW: one-question Purchase (🛒 माल ख़रीदा) and Supplier-payment (💳 सप्लायर को दिया) flows on Home, with undo.
- NEW: Simple menu cut to 10 flat items (Home, Sale, Purchase, Expense, Udhaar, Stock/Jobs, Cash/Bank, Reports, Backup, Help; GST added when GST is on). Bank/CA toggle still gives every screen.
- NEW: Home shows only the big buttons in Simple mode; the old dashboard is under "और जानकारी / More details".
- NEW: Service job card has parts/labour/other cost, shows profit, and can post the cost as a cash expense.
- NEW: Manufacturing "Make goods" asks labour/power/packing cost for the batch (cash/bank) and includes it in cost per piece.
- NEW: restoring a backup from a different business type shows a warning.
- PWA cache bumped to v4 so phones pick up the update.

## NOT done (be aware)
- Home de-clutter (old dashboard blocks still below the buttons).
- Service advance posting to books (advance stays a memo on the job card until the sale is booked).
- Cash-flow CC/advances/depreciation, DSCR single definition, MPBF independent NWC, SRI/CSP, import schema check, HSN net of returns, monthly-recon boundary.
- All-in-One / MultiUnit and your launcher index.html untouched.
- Tested in emulated 360px Chromium only, not on a real phone.

## Round 3 (after re-audit "check4")
Fixed and tested:
- Service job advance now posts to cash/bank + customer-advance liability when the job is created (choose cash or UPI/Bank).
- Service billing (job and rate-menu) no longer needs a stock item: a pure service bills in the easy flow. Final bill books full revenue once, adjusts the advance, and asks only how the balance was received (cash / UPI / udhaar). Test: job 10,000, advance 4,000, balance on udhaar then collected -> revenue 10,000 once, advance liability 4,000 -> 0, udhaar 6,000 -> 0, no phantom receivable, balance sheet balanced.
- Service/rate-menu bill asks GST rate and "amount includes GST" when GST is on.
- One-question Purchase now shows GST rate, GST amount and total before saving, with a GST-rate picker and "rate includes GST" toggle (1,180 incl. 18% -> 1,000 + 180). Previously the default rate was added silently.
- Credit option removed from GST challan, expense-payable and advance payment modes (challan could unbalance the Balance Sheet).
- Manufacturing BOM screen now says "raw material per piece (material only)"; costing summary label corrected.
- Job-cost labour box warns to keep 0 if the wage was paid through Karigar (avoid double count).
Still open: composition scheme, place of supply on single sales/purchases/expenses, GSTR-3B ITC carry-forward and exempt row, HSN net of returns, P&L period selector, cash-flow fixes, MPBF independent NWC, one DSCR/current-ratio definition, Hindi toasts in classic screens, Madad number (needs your number), AMC billing, karigar pending wages in batch cost / unpaid other-cost option, production delete after FG sold, phone test.

## Round 4
- Madad: WhatsApp number box and button hidden until a number is set in the app (Help video, Ask/Learn and Backup remain).
- Composition scheme now works: no GST charged, no ITC claimed; GST page shows an indicative composition tax note.
- HSN table nets sales returns and uses posted paise tax (10,000 sold - 2,000 returned = 8,000 / 1,440).
- GSTR-3B: opening ITC brought forward (enter once on the 3B tab), ITC utilised capped at output, exempt supplies row filled. Test: prior ITC 500 + ITC 200, output 1,440 -> payable 740.
- AMC "Serviced" now opens a bill (cash / UPI / udhaar) when the AMC has an amount.
- Production delete is blocked when the finished goods have already been sold.
- Loan readiness / loan file current ratio now includes short-term borrowings and GST payable.
- P&L, net profit and cash-flow headings now say "All time since start" instead of "Current Period" (a period selector is not built).
Still open: place of supply on single sales/purchases/expenses, cash-flow CC/advances/depreciation maths, MPBF independent NWC, one DSCR definition, Hindi toasts in classic screens, karigar pending wages inside batch cost / unpaid other-cost, P&L period selector, real phone test.

## Round 5 (all remaining items attempted)
Done and tested:
- Place of supply: a tick-box "customer / supplier in another state (IGST)" on the Sale and Purchase forms (GST on) sets IGST vs CGST+SGST per entry.
- Cash-flow statement: CC/OD borrowing row added, opening CC/OD read from Trial Balance, customer advances received included; statement still tallies.
- MPBF: optional "Projected Net Working Capital" input (Bank file ratio inputs) so a new borrower is not forced to MPBF 0; AI chat MPBF now 75% of working-capital gap and labelled indicative.
- One DSCR norm (1.25) in Loan Assessment, AI chat and loan file.
- Make goods: "not paid yet" option for batch labour/power cost (posted as payable) and pending karigar wages can be added to the batch (booked once as payable, karigar list shows them settled). Deleting the batch removes them.
- Common classic-screen messages now show Hindi + English together (about 40 core messages).
Not done / honest limits:
- A true P&L period selector (headings say "All time since start").
- Hindi for the remaining ~300 rare messages; real-phone, camera, voice, install and WhatsApp testing; hosted links (only via your GitHub Pages upload).
- Depreciation add-back: accumulated depreciation is already since-start in this app; no separate opening-accumulated field exists.

## Round 6 (26 Dec 2026)
- P&L: new From/To period filter (Financials > P&L). Period view uses cost recorded at each sale; all-time view unchanged.
- Service: edit job (work, estimate, technician), add more advance to a job, delete an unbilled job (advance refunded and reversed), technician shown on job list; AMC edit and confirm-before-delete; Karigar: remove an unpaid work entry.
- ~30 more Hindi + English messages (total ~70).
- Depreciation: not changed on purpose. Assets are entered at current written-down value, so there is no opening accumulated depreciation to add back.
- Still not possible here: real-phone tests, Madad WhatsApp number (needs your number), remaining ~270 rare English-only messages.

## Round 7 (26 Dec 2026) — response to Re-audit 2
- Current ratio: CC/OD outstanding now counted in current liabilities (CA 40 / creditors 13 / CC 12 → CL 25 → 1.60).
- Service: Simple-menu "Jobs" no longer crashes outside the hub (mzGo now opens the hub safely; menu uses hub).
- AMC "Serviced" no longer moves the next date until the bill is actually saved; cancelling the bill leaves the AMC due.
- Service bill finalisation (advance adjustment / balance receipt) runs immediately and keeps retrying up to 40 s instead of one 500 ms check.
- GSTR-3B opening ITC labelled as a one-time figure (3B here is all-time, so it is not re-applied monthly).
- Already done in rounds 5–6 (re-audit was run on an older copy): place of supply per bill, CC and advances rows in cash flow, MPBF projected NWC, single DSCR 1.25, karigar wages and unpaid costs in batch cost, P&L period filter, job edit/delete/top-up.
- Still open: receipt/payment edit-delete with party-ledger reversal, undo for all entry types, CMP-08 payment entry, head-wise GSTR-3B set-off, WIP in balance sheet, remaining English-only messages, real-phone tests, PWA hosting (your GitHub upload).

## Round 8 (26 Dec 2026) — response to Re-audit 3
- AI chat DSCR now uses the same basis as the rest of the app: (net profit + depreciation + interest) ÷ loan instalments, over the actual months of data (was NP ÷ 3 months). Leftover "1.50" DSCR texts changed to 1.25.
- Period P&L no longer double-counts production cost (Mfg): production-cost expenses are already inside cost of goods sold.
- Service bill finalise is idempotent (done-flag, stops if another screen is open) — no double adjustment of advance / receipt / AMC date.
- Place-of-supply tick is cleared before a service bill, so it cannot leak into it.
- Job numbers never reused after a delete (max + 1).
- Mfg: "Make goods" with unpaid cost now finalises with the same safe retry; a production-linked expense cannot be deleted on its own (delete the batch instead).
- Still open (not built): MPBF default for brand-new borrower (Method I shown only as comparison), cash-flow depreciation add-back since start, opening-CC split label, place of supply in invoice/returns/edits, receipt/payment edit-delete, undo for all entries, cost split labour/packing/power in Make, WIP in balance sheet, AMC visits-left, technician report, remaining English messages, real-phone tests, PWA hosting.

## Round 9 (26 Dec 2026)
- MPBF for a brand-new borrower (no existing bank limit, no projected NWC entered) now follows Method II: MPBF = 75% of current assets − other current liabilities (CA 40 / CL 15 → 15; Method I 18.75 still shown). Existing borrowers unchanged.
- Undo for every classic entry (sale, purchase, expense, receipt, payment, production, transfer, advance, returns): an "↩ Undo last entry" button appears for 10 minutes.
- Deleting a receipt/payment from the Cash Book now also removes its party-ledger entry (balance restored); refuses if no matching party entry is found. To "edit", delete and re-enter.
- Service: technician report on the Jobs screen (jobs, open, billed value per technician); AMC "total visits" field with "visits left" list; AMC edit keeps its id and last-service date.
- Still open: cash-flow depreciation add-back (since start), opening-CC split label, place of supply on invoice/returns/edits, Make-goods cost split (labour/packing/power) and WIP in balance sheet, composition CMP-08 payment, head-wise GSTR-3B set-off, ~270 English-only messages, real-phone tests, PWA hosting on your GitHub Pages.

## Round 10 (26 Dec 2026) — response to Re-audit 4
- Current ratio now also counts other liabilities and the next-12-month principal of term loans (instalment x 12 minus interest), besides CC/OD, GST and creditors.
- Service: a paid AMC visit now counts (visits-left goes down); a failed AMC edit changes nothing; double-tap on the service bill saves one sale only; job numbers are never reused (running counter); home tile renamed "जॉब / सामान".
- Cash-book delete of a receipt/payment is refused for CC/OD entries.
- Undo button hides itself when the 10 minutes are over.
- Manufacturing: deleting a batch with unpaid cost removes exactly the unpaid payable and restores the karigar's unpaid entries (tested: balance sheet balanced, cash unchanged); the cleanup now waits for your confirmation instead of a 400 ms timer; "Make goods" can no longer attach to a different, later batch.
- DSCR tab year-2 colour threshold 1.50 → 1.25.
- Still open: single DSCR definition across the projected DSCR tab / CMA / AI (they use different models), projectedNWC saved as 0 from the historical form, cash-flow depreciation add-back, opening CC split, place of supply on invoice/returns/edits, Make cost split + WIP in balance sheet, composition CMP-08 payment, head-wise 3B set-off, ~270 English-only messages, real-phone tests, PWA hosting.

## Round 11 (26 Dec 2026) — one definition of DSCR, DP, MPBF, CGTMSE, SMA/NPA
- DSCR (one formula everywhere): (Profit after Tax + Depreciation + Interest on Term Loan) ÷ (Term Loan Principal repaid in the year + Interest on Term Loan in the year). Same function drives: Loan Readiness, bank-ready file / proposal print + CSV, Loan Assessment DSCR tab, CMA bank ratios (Form VI), AI chat, FAQ/Help/AI prompt text. Year-wise, average and minimum shown. Benchmark: average 1.25 minimum acceptable, 1.50 comfortable (CMA benchmark table can change the minimum). CC/OD interest is not in the main DSCR; the DSCR tab shows an "EBITDA ÷ debt service incl. CC interest" line labelled "for information only". Test: PAT 1.2L + dep 30k + TL interest 40k ÷ (principal 60k + interest 40k) = 1.90 in both the loan files and the CMA.
- Drawing Power: paid stock (stock − creditors; unpaid stock gives no DP) after margin + eligible book debts (up to 90 days, FIFO) after margin. New "Drawing Power working" card on the Stock Statement page shows stock, creditors deducted, paid stock, margin %, eligible debts, margin %, DP, the sanctioned limit separately, and maximum drawing = lower of limit and DP. Test: stock 100, creditors 40, eligible debts 60, margins 25%/40% → 45 + 36 = 81; fully unpaid stock → 0.
- MPBF: Form IV shows Method II (Row 9), Method I (Row 10), the single headline (Row 11) and maximum borrowing = lower of headline, gap and latest Drawing Power (Row 12). A bank-policy selector (Not selected / Method I / Method II) sets the headline; with none selected the headline is the lower of Method I, Method II and the working-capital gap, with the method named. The old "CC-minus-cash" collapse is gone (existing borrower with CC 5: MPBF 15, not 5). TCA 40 / TCL 15: Method I 18.75, Method II 15, headline 15 (Method II); policy I → 18.75. The AI chat uses the same function.
- CGTMSE: no ceiling, cover % or fee is published; default cover % and fee are blank, and CMA / AI / readiness texts say "verify the current CGTMSE circular (date-stamped)".
- SMA/NPA: date check (Capital/Loans → loan tabs) and AI answer. Due 31 Jul 2026 unpaid → SMA-1 30 Aug 2026, SMA-2 29 Sep 2026, NPA 29 Oct 2026 (tested, plus the days around each date).
- Not changed: the projected DSCR uses booked depreciation only (no tax in the projection); the DPR / appraisal note in these three apps is the bank-ready file and CMA print, both now on the same DSCR.

## Round 12 — Re-audit 5 (v8)
Fixed: AMC visits-done now saved (sv) after Service bill; bill double-tap lock auto-resets after failed/early exit; DSCR depreciation = depreciation booked in last 365 days, else register estimate (tab, AI, CMA agree); AI chat labels now "since you started"; sales/purchase returns store GST type (inter-state returns reverse IGST, older returns back-filled from the original bill); cash-flow depreciation add-back = period depreciation expenses (not accumulated); opening CC/OD detected by loan type/label too.
Checked, no change needed: job numbers are not reused after delete.
Deliberately not changed: blank projected NWC with existing CC stays on Row 8 (your instruction: no CC-minus-cash collapse); CMA current-ratio definition; opening advances-received (no TB head).
Still open: see earlier list (projected NWC historical input, WIP in balance sheet, place of supply in quick flow, Hindi toasts remaining, real-phone tests, hosting).

## Round 13 — Re-audit 6 (v9)
Fixed: DSCR depreciation = larger of booked (last 365 days, future-dated excluded) and register estimate, so tab/AI/proposal/CMA use one source; AI "Monthly NP ₹0" line removed; Service bill lock no longer times out during a slow save (no late-tap duplicate) and now resets on every failure path (missing customer, failed save, poll give-up); edited purchases keep their GST type.
Not changed (deliberate): blank projected NWC stays on Row 8 (no CC-minus-cash collapse, per your instruction); cash flow is whole-period since you started, so no financial-year filter exists to apply.
Open: Hindi toasts, receipt/payment edit, WIP in Balance Sheet, Mfg cost split / DP with productions / AI MPBF, Service job-profit ex-GST and AMC contract dates, one-question-flow place of supply, 3B head-wise ITC, CMP-08, hosted phone test.

## Round 14 — "Complete all pending"
Done: AMC contract end date (new/edit form, list shows end + "ended" flag, expired contract cannot be marked done until renewed); job-profit note that GST is not part of profit; Mfg Drawing Power now uses closing stock incl. production finished goods; AI loan-eligibility MPBF now deducts CC/OD, other liabilities and next-12-month term-loan principal from current liabilities and passes CC as bank finance.
Not done (and why): WIP in Balance Sheet (manual CMA estimate with no posting; adding it would unbalance the BS — kept as memo); Mfg raw/labour/karigar cost split; karigar batch selection; receipt/payment edit; one-question-flow place of supply; 3B head-wise ITC; CMP-08 payment; ~270-325 English-only toasts per app; Madad number (needs your number); hosted phone test.

## Round 15 — Re-audit 7 (v10)
Fixed: AI/proposal DSCR now counts term-loan interest only (CC/OD interest excluded, so DSCR is 1.90 everywhere); Service job delete refunds only the advance still unadjusted (newest receipts reversed first); sw.js (cache v14) now falls back to the cached app page when offline.
Unchanged by decision: blank projected NWC stays on Row 8 (no CC-minus-cash collapse). Still open: see Round 14 list.

## Round 16 — pending (Service)
Done: Service home now has a direct "जॉब कार्ड / Job Card" tile (parts/stock reachable from the Jobs screen) and "आज का बिल" wording; technician report has From/To period, per-technician profit and an optional commission %.

## Round 17 — priority list
1 MPBF blank projected NWC (DONE, tested): TCA 40L, TCL 15L, CC 10L, NWC blank => 10L "Provisional MPBF capped at existing limit — enter projected NWC for enhancement assessment." NWC entered 10L => Method I 18.75, Method II 15, headline 15 (method named). No existing CC => unchanged (15).
2 Place of supply (DONE for sale, purchase, Service bill; tested): GST on => one question "Apne rajya mein / Dusre rajya mein"; other state => IGST (Rs 1,000 @18% => IGST 180, CGST/SGST 0), remembered per party. Returns already follow the original bill. NOT done: classic Invoice screen, GSTIN-based auto-suggest (no party GSTIN is stored).
3 Receipt/payment edit (DONE, tested): ✏️ in Cash/Bank list reverses old entry (party + cash/bank), pre-fills the form, audit log keeps old and new values, Undo restores the original for 10 minutes. Receipt 50 -> edit to 30 => balance moves 30, BS diff 0, undo => back to 50. Same for creditor payment.
4 GSTR-3B/CMP-08: NOT done (needs official GST position check).
5 Manufacturing cost split / WIP in BS: NOT done.
6 Hindi toasts: NOT done.
7 Madad: no number in code (MEK_MADAD_WA empty); WhatsApp button stays hidden until you supply an approved number.
8 Hosted phone test: local HTTP test only (manifest, 6 icons 200 OK, service worker controls page, offline reload opens app, cache v15). NOT done: real Android/iPhone install, screenshots, GitHub Pages.

## Round 18 — items 4, 5, 6
4 GST (DONE, tested): GSTR-3B tab has a month-wise, head-wise ITC carry-forward card (opening ITC entered head-wise, set-off per Sec 49A/49B + Rule 88A, cash payable by head, closing carry-forward, exempt supplies). Example: Oct IGST ITC 200 vs CGST/SGST output 90/90 => IGST 180 used, 20 carried; Nov output 50/50 => IGST 20 against CGST, cash CGST 30 + SGST 50. Composition: CMP-08 quarterly card (turnover net of returns, rate 1%/5%/6%, CGST/SGST halves, due 18th after quarter), payment entry with CPIN challan (posts expense + cash/bank, duplicate CPIN blocked). Rule sources checked 26 Dec 2026 (GST portal CMP-08 FAQ; Sec 49A/49B/Rule 88A summaries) — re-verify before filing. Not done: GSTR-4 annual return, ITC reversal/ineligible entry, HSN exempt table.
5 Manufacturing (DONE, tested): WIP (closing minus opening, CMA Reference Sheet) flows into closing stock, profit and Balance Sheet (WIP 10,000 => BS diff 0, profit +10,000, note shown on Financials). Make flow asks what the manual cost is for (labour/packing/power/job-work/wastage/other); batch stores material/karigar/category split, shown per piece on the done screen and on the Production page. Example: 10 pc, material 44 + packing 500 = 54.40/pc (4.40 + 50.00).
6 Hindi toasts (PARTLY, tested): ~205 of ~260 core English toasts per app now show Hindi only in Hindi mode (technical terms GST/GSTIN/HSN/IFSC/UPI/WhatsApp stay). Remaining are long technical/backup/encryption messages and toasts built from variables.

## Round 19 — Re-audit 8 (v11)
BLOCKING FIXED — receipt/payment edit: the edit no longer calls delete. ✏️ opens the form pre-filled with a "Cancel edit" bar; NOTHING changes until Save. On Save the old entry is reversed (party + cash/bank) and the corrected one posted as one step; if validation fails everything is restored. Audit log keeps old/new; Undo restores the original for 10 minutes. Tests (real confirm flow, not stubbed): receipt 5000->4500 (balance, cash -500, audit [5000,4500], BS diff 0), payment 5000->4500 + Undo back to 5000, abandon (navigate away) = no change, Cancel = no change, blank amount = restored. CC/OD entries: button hidden, message says delete and re-enter from the loan screen.
MPBF: CMA Estimate column now caps at the sanctioned CC limit (limit 10L / outstanding 6L / blank NWC => 10L; outstanding 0 => 10L); Projected NWC input added (Loan Assessment > Bank Ratio inputs, blank stays blank); historical blank no longer saved as 0; Recommended no longer exceeds the provisional cap; banner in Hindi in Hindi mode.
GST: old single-pool 3B card and old composition note removed (one figure only); 3B due date shown as the 20th (was 19th); CMP-08 quarters labelled FY (Apr–Jun = FY Q1), blank payment amount defaults to the balance, deleting a CMP-08 payment expense clears its challan.
POS: buyer GSTIN (optional) on the place-of-supply screen; different state code => IGST automatically, B2B sale reaches GSTR-1 B2B and leaves B2C (tested Trading + Service).
PWA: sw.js v17 offline fallback now serves the same page that was requested, or a Hindi/English "open once online" page (never another sector's app). Icons verified as real PNG.
Still open: invoice route and sale/purchase EDIT cannot change place of supply; Service job profit stays quote minus cost (GST note only); Mfg karigar batch selection, delete/edit batch after FG sold, classic production split; WIP opening asset; Hindi: ~50 core + dynamic toasts, confirms and GST cards; Madad number; real-phone install test.

## Round 20 (re-audit 9 / v12) — 26 Dec 2026
Fixed (tested, all 3 apps): fully-settled party editable (due 5000, receipt 5000, edit to 4500 => due 500); Cancel / tab switch / stale edit disarms, fresh receipt never reverses old; Credit and CC/OD blocked in edit with Hindi/English message, nothing changed; edit history card shown; undo keeps audit entry (marked undone); ✏️ in Cash and Bank views; edit bar survives failed save; saveLoanAssess keeps projectedNWC; MPBF blank NWC capped at sanctioned limit in all columns and rows 9/10 (TCA40/TCL15/limit10/out6 => 10L; NWC entered => 15L), AI uses entered projected NWC, Recommended labels say Provisional; CMP-08 challan cleaned in sv()/renderPage (no timer). sw.js cache v18.
Open: invoice route / sale-purchase edit place of supply; Service job profit ex-GST etc.; Mfg batch guard/karigar/WIP; GST HSN exempt/RCM; cashflow/current-ratio definitions; remaining Hindi toasts; expense-payable payment edit; Madad number; real-phone hosted test.

## Round 21 (feature persistence audit, P1 restores) — 26 Dec 2026
Added to one-question flows (all 3 apps): ⚖️ unit/parts conversion on sale qty and purchase qty (500 Gram of Kg stock = 0.5; 6 Piece of Dozen = 0.5; 1 Box x12 = 12 Piece; 2 Quintal = 200 Kg). Sale price step: shows cost, item margin, global margin, labelled "Last price" / "Margin price" buttons, margin-% input, live margin at typed price, "Save this margin for this item" (25% on cost 100 => price 125, item margin saved 25). Simple home: "All features — Bank & CA (CMA, Loan application, Margin, Training)" tile; "Turn on GST" tile when GST off. Hindi/English note on CMA Form IV about revised DP/MPBF/DSCR/CGTMSE. No classic feature removed. sw.js cache v19.
Not done: unit conversion in BOM/make/karigar quantity; item-margin edit in stock hub; Punjabi voice in one-question mic; pack-size master per item.

## Round 22 — 26 Dec 2026
Unit conversion groups added: ML/Litre (100 ML = 0.1 Litre), MM/CM/Metre/Feet. ML added to unit dropdowns. sw.js cache v20.

## Round 23 (check15) — 26 Dec 2026
Fixed: Training demo buttons no longer replace real books (blocked with Practice-mode message when books have data); one-question sale default price = margin price (last price kept as a labelled button); save-item-margin applies only after the sale is saved (abandon = nothing saved); margin price keeps paise; edit disarms on Debtors/Creditors tab switch and when any simple flow opens; bill-cart asks own/other state when GST on and no buyer GSTIN (other state => IGST); edit-sale keeps buyerGSTIN/gstType; units Pcs/Pc/Nos join the count group; Service job/technician profit uses bill amount WITHOUT GST once billed (GST-incl 11,800 @18% -> 10,000 - 6,000 cost = 4,000). sw.js cache v21.
Not done: demo regeneration (stock tie-out, GST fields), bill-cart/edit-sale paths only regression-tested (not exercised end to end), Nayak/projection-column MPBF, CC/OD correction route, AMC start date/0-visits, sbill failure message, Mfg items, MultiUnit and launcher (not part of this delivery), exact hosted bundle phone test.

## Round 24 — 18-month sample data + final GitHub set (26 Dec 2026)
- Embedded sample data replaced in all 3 apps: 1 Jul 2025 – 19 Dec 2026. Trading "Sunita Kirana Store" (2,181 sales, 210 purchases, GST, loan EMI, depreciation, open debtors/creditors); Service "Sharma Cooling & Repair Services" (1,136 bills, 58 jobs, 4 AMC contracts, spare parts, GST 18%); Mfg "Devi Agarbatti Works" (BOM batches, rejects, karigar wages, RM purchases, FG sales, GST 12%).
- If sample data is deleted: Practice mode / first-open "Try with sample data" reloads it (own books untouched; Practice is snapshot-guarded).
- Checks on each: Balance Sheet diff 0; stock replay equals stored stock; no negative stock/cash/bank on any day; GST ledger equals sales/purchase GST; cash/bank/debtors/creditors/loan tie to books; every menu page and hub opens with no JS error or NaN/undefined.
- Known: Mfg P&L counts "Production Cost" expense in both cost of goods and expenses (app logic, open item); sample data generated directly, not typed through screens; real phone/GitHub Pages hosted test still pending. sw.js cache v22.

## Round 25 — Final Audit 2 (check16) response (26 Dec 2026)
- Demo data: GST challan payments now recorded monthly (Trading payable ₹861, Service ₹8,815, Mfg ₹10,398 instead of never-paid ₹25k/₹3.1L); Trading has 159 B2B sales with buyer GSTIN; commencement date = 1 Jul 2025 in all three; Service AMC contracts have start date and visit counts; Service profile email/UPI cleaned. BS diff 0, stock replay ties, no negatives (re-verified).
- Launcher card colours now match app themes (Trading blue, Service teal, Mfg orange). sw.js cache v23.
- Icons: files in GITHUB-FINAL are true PNG (verified with `file`); the JPEGs seen in the audit bundle are not these — upload these.
- Audit bundle lacked Mfg HTML/manifest-service/Mfg icons — all are in GITHUB-FINAL.
- NOT done (still open): MPBF projection columns/Nayak, CC/OD correction route, open-job profit on legacy routes, AMC 0-visit stop, sbill lock message, bill-cart GSTIN compare, Hindi toasts, hosted phone test.

## Round 26 — Final Audit 3 response (26 Dec 2026)
- Mfg: stock replay used by Drawing Power (`computeBalancesAsOfDate`) now includes productions, consumed materials and write-offs, with purchases before sales on the same day. Demo replay stock = closing stock ₹83,255 (was ₹13,48,561).
- Trading demo: B2B sales (buyer GSTIN, state 09) are now intra-state CGST+SGST.
- sw.js v24: precache failures are logged and reported to the page (no silent 404 masking); index.html registers the service worker and shows missing files.
- Icons: 6 true-PNG icons are in the set (audit bundle lacked them).
- Still open: Mfg delete-after-sale guard, karigar partial allocation, WIP, BOM edit/unit conversion, karigar in batch cost; MPBF projection/Nayak; CC/OD route; GST leftovers; Hindi cards; Service open-job profit, AMC enforcement, sbill lock, unpaid job cost; edit-sale GSTIN/POS; hosted phone test.

## Round 27 — pending items (26 Dec 2026)
Fixed (all apps): MPBF projection columns (Year 1/2) now carry entered projected NWC + existing CC limit (entered ₹15L ⇒ [₹15L, ₹18.75L, ₹15L], blank ⇒ ₹10L provisional); Nayak labelled "indicative only"; Data → Load Demo now saves an Undo snapshot (10 min).
Service: AMC stops when visitsDone ≥ visits (closed, next date cleared, message); demo AMC visits/visitsDone/start/end consistent; sale-bill double-tap shows "Saving — wait"; 40-second timeout shows "check sales list, then retry"; open-job profit labelled estimate (before billing/GST). sw.js v25.
Still open: Mfg delete-batch-after-sale by batch history, karigar partial allocation, WIP, BOM edit/unit conversion, karigar wages in batch cost; CC/OD correction route; GST head-wise ITC/HSN/RCM/2B; Hindi CMA/GST cards; edit-sale GSTIN/POS change; unpaid job-cost liability; hosted phone test.

## Round 28 — complete menu + calculation audit (26 Dec 2026, 22:50 IST)
Automated audit (full-audit-script.js, Playwright, 420px) on each app with the embedded 18-month data: Trading 44/44, Service 47/47, Mfg 47/47 checks pass, no JS errors.
Calculations checked independently of the app code: sales/purchase/expense totals; GP and NP; stock replay per item and closing-stock value; cash and bank vs cashbook and never negative (running); debtors/creditors vs ledgers; ageing buckets add up; GST output/ITC/CGST+SGST+IGST/payable after challans/rate×taxable on every sale and purchase; loan outstanding, EMI formula, monthly interest = O/S×rate/12, interest expense = Σ interest; depreciation vs expenses and net block; current ratio and TNW; monthly sales sum; every sale and purchase line arithmetic; Mfg BOM consumption, yield, production cost, DP stock = closing stock, karigar wages; Service jobs/AMC.
Menus: every nav page (36) and the tabs inside them, all CMA/loan-assessment/projection tabs (63 clicks), one-question hubs — no undefined/NaN/[object]/Infinity, no errors.
Defects found and fixed by the audit: (1) Mfg — my stock-replay patch broke Historical Actuals (asOfDate undefined) — corrected; (2) demo Drawings register "From" column and loan lender name showed "undefined" — fields fixed; (3) demo loan-assessment rates were 0/10 — now match the loan; (4) rounded-up receipts left tiny credits making ageing differ by ₹0.4/party — receipts now exact. sw.js v26.
Regression suite (svc, p6, pend, p15, p23, p24, p27, p31, p33, p37–p42): pass. (buy.js needs old demo item names — fixture only.)

## Round 29 — Final Audit 4 response (26 Dec 2026)
- Icons no longer a point of failure: the three manifests now carry the icons inside themselves (data URIs) and each app's apple-touch-icon is embedded; sw.js v27 no longer precaches icon files. PNG files remain in the set as optional extras. Installation works even if the icon files are not uploaded.
- Karigar part-payment: a payment smaller than pending wages is allocated oldest-first (₹400 against ₹300+₹600 ⇒ first fully paid, second ₹100 of ₹600, pending ₹500). Amount is editable in the pay flow.
- Re-verified: audit 44/47/47 pass, all menus, edit/undo, first-open/practice.
- Still open: Mfg karigar wages inside batch cost / WIP / BOM edit, CC/OD correction route, GST head-wise ITC/HSN/RCM/2B, Hindi CMA/GST cards, edit-sale GSTIN/POS, Service unpaid job-cost liability, hosted phone test.

## Round 30 (26 Dec 2026) — shared/sector fixes
Fixed, each tested (audit.js 44/47/47 pass, regression suite pass, BS difference 0):
- CC/OD correction route: deleting a party receipt/payment made through CC/OD restores loan outstanding, party ledger and removes the cash-book entry. Example: outstanding 199000 -> 200000 after delete.
- Mfg BOM: "Edit this BOM" button; unit conversion on lines (50 Gram -> 0.05 Kg); save as updated BOM.
- GST: head-wise ITC table (CGST/SGST/IGST); HSN summary now includes exempt/nil-rated (0%) sales; RCM / blocked ITC / GSTR-2B guidance card.
- Hindi: GST, CMA and loan-assessment card labels translate when language = Hindi (~270 terms).
- Trading/Service/Mfg edit sale: GST type (intra/inter) and buyer GSTIN editable; invalid GSTIN rejected. Example: intra -> inter with 27ABCDE1234F1Z5 saved, GSTR-1 ok.
- Service: "post unpaid job cost as liability" button (credit expense Rs 1000 "Job #37 cost payable").
NOT done (honest): Mfg karigar wages capitalised inside batch cost and WIP asset (needs accounting redesign; risk to balance sheet); RCM/blocked ITC/2B are guidance only, not computed; Hindi covers GST/CMA cards only; no real phone / GitHub Pages hosted test.

## Round 31 (26 Dec 2026)
- Mfg delete batch: dated stock replay (productions, sales, returns, write-offs, purchases of that item). Blocks delete if finished goods would be short on any past date. Example: deleting the first demo batch (2025-07-04) is blocked; a fresh 10-unit batch with no later sales deletes fine. Balance sheet diff 0.
- Service: a billed (delivered) job cannot be billed again (button, open-flow and commit all locked). Open jobs show an "Open jobs - estimated profit" summary (example: 1 job, price 5,000, cost 1,500, profit 3,500) labelled as estimate, price taken before GST.
- Madad: WhatsApp button stays hidden; any number stored in data/backup is now ignored; only the MEK_MADAD_WA constant in code can enable it (currently empty).
- Hindi: ~100 more GST/CMA/loan-assessment labels and hints (untranslated text on those screens fell from 597 to 491 items, the rest is mostly names, numbers and long notes).
Still open: Mfg wages in batch cost + WIP; RCM/blocked ITC/2B calculation; remaining Hindi; real phone/GitHub Pages test.

## Round 32 (27 Dec 2026) — easier for less-educated users
- Simple mode already existed (default; Bank/CA screens hidden until switched on) — unchanged.
- Hindi on everyday screens: bottom menu, page headings, table heads, ageing, stock alerts, field hints (the grey lines under fields), register names, cash-book descriptions. English text on daily screens fell from ~733 to ~370 items; most of the rest are party/item names, admin/tech screens and long help paragraphs. Hints appear in Hindi about one second after a screen opens.
- Audit 44/47/47 pass; regression pass.
Open: long help paragraphs, Data/Settings/admin screens, Punjabi for the new strings, guided first-time setup, auto read-aloud, real-user test.

## Round 33 (27 Dec 2026)
Hindi added for help paragraphs and Data/Settings/admin labels (backup, snapshots, self-test, tax calculator, Tally export, guides). Audit 44/47/47, regression pass.
Open: Mfg karigar wages in batch cost + WIP; RCM/blocked ITC/2B calculation; Punjabi for new strings; guided first-time setup; automatic read-aloud; real-user and real-phone hosted test.

## Round 34 — Version 1.4.0 (27 Dec 2026)
Version numbering starts being shown: on every page bottom, side menu, Madad screen and launcher footer. Each delivery bumps it (this = 1.4.0, cache v32).
- Mfg karigar wages inside batch cost: already present in Make-goods flow; re-tested (wages 300 + manual 200 + material 44 = batch cost 544, payable 500, BS diff 0).
- Mfg WIP: open batches (start from BOM / list / finish / cancel). Finish opens Make flow with planned qty; completing marks the batch done. Raw material stays in stock value until finish; nothing posted before. Tested: start -> stock unchanged, BS diff 0; finish -> +100 FG, BS diff 0; cancel; data persists.
- GST ITC tab: RCM / blocked ITC / GSTR-2B working sheet (books ITC, blocked, 2B, claimable = lower, ITC at risk, extra in 2B, net payable, RCM cash tax). Memo only, not posted.
- Home: four-step start checklist for new businesses (hideable). Madad: auto read-aloud on/off.
Not done: Punjabi for new strings; real phone test.

## Round 35 — Version 1.5.0: Punjabi mode; audit 44/47/47 pass; regression pass.

## Round 36 — Version 1.5.1: audit 7 fixes; audit 44/47/47 pass.

## Round 37 — Version 1.6.0 (deep GST / bank audit, partial)
DONE & tested (Trading/Service/Mfg): CSV formula guard; practice-data print watermark; challan allows RCM tax; GSTR-1 B2B credit notes not netted into B2C; memo books ITC incl. expense ITC; bank-wise reconciliation first-day fix (opening 1000, receipt 500, payment 200 -> opening 1000, closing 1300, reconciles); DP margins 1-99%; restore identity/older-backup warning.
NOT DONE (needs larger redesign or a decision): GSTR-1 table-complete (B2CL, exports, exempt, CDN, advances, documents), POS state code and supplier GSTIN/invoice capture, GSTR-3B tables 3.1-6, one ITC figure on every screen and return-only month carry-forward, PMT-06 challan heads, CMP-08 export/RCM checks, post-Sep-2025 HSN rates and 40% slab (rates cannot be verified here), GSTR-1 JSON / return CSV export, Tally GST ledgers, filed-period lock, annualisation basis, seeded-default watermarking (Service/Mfg manual sales), MPBF recommendation cap (conflicts with the 'higher of MPBF and Nayak' convention - needs your decision), single ratio definitions, projected BS/CF tie and WC sign fix, DP stock-creditors/min(limit,DP), full CMA pack export, backup checksum, invoice series/reprint freeze, Service SAC + advance GST, Mfg job-work/ITC-04.

## Round 38 — Version 1.6.1
MPBF/Nayak rule per author decision: limit <= Rs 5 Cr -> higher of MPBF and Nayak; > Rs 5 Cr -> MPBF only. Tested at Rs 2 Cr and Rs 8 Cr in all three apps.

## Round 39 — Version 1.7.0 (Trading, Mfg)
DONE/tested: Nayak single answer; recommended-limit rule (MPBF 15L, Nayak 20L, DP 6L, requested 25L -> 6L; aggregate 6 Cr -> MPBF only); current ratio one definition (CMA This Year = Balance Sheet = 5.328 Trading / 13.544 Mfg); DP margins blank/0/-5/100 -> 0; advance ageing (10,000 before 10,000 -> 0); DP-eligible debtors 0 vs 10,000 without advance.
NOT DONE: NWC/TOL/FACR/PAT/depreciation/break-even single definition + printed definitions; one reconciled ITC figure across GST screens, return-only credit carry-forward, IGST expense ITC, period-wise RCM challan; Mfg GP definition and print basis, batch cost 16 / 17.84 / 96.15%, seeded manual sale removal, DP stock statement RM/WIP/FG split, WIP/karigar advance ageing; annualisation basis, projected statements tie, restore/import margin check.

## Round 40 — Version 1.8.0
Verify-before-filing card + sign-off added to all three apps (gstmodule, cma, loanassess, stockstmt). Tested: card shows on all four pages, counts shown, bad buyer GSTIN fails, sign-off saves, print block shows NOT VERIFIED/VERIFIED. Checks are only as good as the data the app holds; they do not replace portal validation or CA review.
