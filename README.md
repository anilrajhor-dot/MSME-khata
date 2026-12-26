# MSME Khata — GitHub Upload Bundle (26 December 2026)

Upload ALL files in this folder to one GitHub Pages repository root (or one folder).
Do not rename files. Do not use Netlify production deploy.

## Files
- index.html — Hindi picture-choice launcher (Trading / Service / Manufacturing)
- ME Trading Khata.html + manifest-trading.json + icon-trading-192.png + icon-trading-512.png
- ME Service Khata.html + manifest-service.json + icon-service-192.png + icon-service-512.png
- ME Mfg Khata.html + manifest-mfg.json + icon-mfg-192.png + icon-mfg-512.png
- sw.js — offline shell (exact filenames)

## GitHub Pages steps
1. Create/open repository, upload all files above to root (or chosen folder).
2. Settings → Pages → Deploy from branch main / root (or folder).
3. Open the live URL, test each app, Add to Home Screen, switch off internet and reopen (offline test).
4. Phone-test: sale 500g from Kg stock, dozen/piece, box pack, manual margin %, CMA/Loan tile, GST enable tile, backup/restore, WhatsApp share. Send screenshots.

## What changed in this build
- One-question sale/purchase: unit/parts conversion (Gram/250g/500g/Kg/Quintal, ml/Litre, Piece/Dozen, Box pack size saved per item), price/rate per stock unit or per chosen unit.
- Manual margin % in one-question sale with cost, Last price vs Margin price labelled chips, margin price is default (last price no longer silently overrides), optional save margin for item; item margin + box pack editable in stock hub; global margin shortcut.
- Home: big Bank & CA / All Features tiles — CMA/Loan application, Loan readiness, Margin, Training, GST enable (visible even when GST off), P&L/Balance Sheet.
- Manufacturing: BOM material and karigar quantity unit converter; make output dozen/box guidance.
- Punjabi (pa-IN) voice in one-question mic when Punjabi language selected.
- Edit traps: Debtors/Creditors tab switch disarms edit; settled party option restored after failed save; opening one-question flow disarms pending edit.
- All original classic features preserved (CMA Forms I–VI, loan application/proposal, GST, books, reports, backup).

## Practice sample data (full year)
- sample-data-trading.js / sample-data-service.js / sample-data-mfg.js — PRACTICE data, 1 Apr 2026 to 31 Mar 2027 (sales, purchases, expenses, udhaar, cash book, loans; Service jobs/AMC, Manufacturing BOM/production/karigar).
- Load: open app -> home -> orange Practice sample button. Real data is snapshotted first; Exit practice restores it. Take Backup All first anyway.
- If sample file deleted from GitHub: re-upload it beside the app, or tap Practice button and pick the file from phone. It can also be imported via Data -> Import Backup File, but that REPLACES data — use Practice button instead unless you have a backup.
- Reset practice: Exit practice, then load sample again for a fresh copy.

## Honest limits
- Static + syntax tested here; NOT phone/hosted tested yet. Supervised pilot only — not for unchecked GST filing or bank submission.
- Madad WhatsApp button stays hidden until an approved dedicated support number is given. Do not use personal number.
- Take Backup All before updating an existing installed app; data is on the phone.
