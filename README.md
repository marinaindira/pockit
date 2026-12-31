# Pockit

A money journal. Set your budget once, log spending like a chat, and see how much you can still spend today.
If you spend less today, the days after get more.

## What it can do

- Daily allowance until payday, budget left, category budgets and meal budgets
- Chat input in English or Indonesian, with suggestions while you type
- 'Can I buy this?' check and a warning when a category reaches 80%
- Repeating bills, event mode, trip mode in other currencies
- Payday by chat: money late, money in, money left
- Import old entries from Google Sheets, Excel or CSV (under Report)
- Export and import a data file between apps (through Google Drive)
- Pockets for deposito or other people's money, leftover to savings, payday split, streak
- IOUs, split bill, nicknames, savings goals
- Weekly recap, graphs, search, Excel export, backup

## What to type

For spending, a name and an amount is enough (coffee 25k). Type help in the app to see this list.

## Spending

- `coffee 25k gopay`: add spending, with the wallet
- `bensin 30rb kemarin`: Indonesian and past dates work
- `kado 50k 3 des`: on a set date
- `lunch 40k papa`: Dad's money, outside your budget
- `rename coffee to kopi susu`: rename your latest entry with that name
- `undo`: remove the last thing you added
- `cari coffee`: search old entries

## Check before buying

- `bisa beli 200k?`: see what it does to your daily allowance
- `can i buy 80k`: same, in English

## Payday

- `belum gajian, cair 5 jan`: money not in yet, stay on last budget
- `gaji masuk 4jt`: money is in, start a new period
- `payday 2`: change your payday date
- `sisa 500k`: set what you have left now
- `bulan ini 2jt`: a different budget for this period only

## Money you don't touch

- `simpan 500k deposito`: move from this budget, not counted as spending; any wallet name works
- `rename deposito to tabungan`: rename a wallet
- `isi deposito 2jt`: money already there, budget unchanged
- `ambil 200k deposito`: bring it back into your budget
- `titipan 300k mama`: holding someone else's money
- `lunch 40k titipan mama`: spend their money, not yours

## Budgets

- `budget total 4jt`: monthly budget
- `budget income 4jt`: income plan
- `budget makan 30k x 3`: 30k per meal, 3 times a day
- `budget transport 300k, shopping 10%`: several at once
- `budget shopping 0`: remove a category budget

## Categories

- `add category skincare`: new category
- `rename Gifts to Presents`: rename one
- `delete category church`: delete one, entries move to Other

## IOUs and split

- `i owe Linda 50k`: you owe someone
- `Rani owes me 25k due 28 des`: someone owes you, with a due date
- `Rani paid 10k`: part or full payment
- `split 150k with Rani, Linda`: even split
- `ran = rani`: merge a nickname
- `unmerge ran`: separate them again

## Bills and events

- `bill data 300k every 3 months last 5 dec`: repeating bill
- `bill data next 10 jan`: change the next date
- `event art market 200k`: spending cap for one day
- `end event`: turn event mode off

## Trips

- `china mode`: works for all currencies; China uses yuan
- `japan mode rate 110`: any country: rupiah for 1 unit (110 is an example)
- `trip bali`: a trip in rupiah
- `rate 2800`: set rupiah for 1 unit of the trip currency
- `end trip`: back to normal

## Recap

- `recap`: weekly and event recap
- `help`: show this list

## Setting it up

Live address once GitHub Pages is on: https://marinaindira.github.io/pockit/

1. Upload index.html, sw.js, manifest.webmanifest, icon-192.png and icon-512.png to this repository, then turn on Settings > Pages (Deploy from a branch, main, / root).
2. Open the address in Chrome on your phone and choose Install app or Add to Home screen.
3. It starts empty: enter your own budget, payday and money left. To bring data over, tap Import data.

## Your data

- Works offline after you have opened it online once. Drive sync and the AI converter need internet.
- A backup file is saved to Downloads about once a week, when you tap Add.
- Saved in this browser only. Clearing browser data deletes it, so back up now and then.
- Updating the files at the same web address keeps your data.
- Don't upload backup or Excel files to a public GitHub repository.

## Google Drive sync (optional)

1. In console.cloud.google.com create a project and enable Google Drive API.
2. Set up the consent screen as External and add your email as a test user.
3. Create an OAuth client ID (Web application) with your site address under Authorized JavaScript origins.
4. In the app: Report > Google Drive sync, paste the client ID, tap Sync with Drive.
On a second device, sync before setting up a budget.

## Not included in this copy

- Reading receipt photos (type the items instead)
- Phone notifications (use Add to calendar on a bill)
