DAILY ALLOWANCE

A money journal. Set your budget once, log spending like a chat, and see how much you can still spend today.
If you spend less today, the days after get more.

WHAT IT CAN DO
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

WHAT TO TYPE
For spending, a name and an amount is enough (coffee 25k). Type help in the app to see this list.

SPENDING
  coffee 25k gopay   ->  add spending, with the wallet
  bensin 30rb kemarin   ->  Indonesian and past dates work
  kado 50k 3 des   ->  on a set date
  lunch 40k papa   ->  Dad's money, outside your budget
  rename coffee to kopi susu   ->  rename your latest entry with that name
  undo   ->  remove the last thing you added
  cari coffee   ->  search old entries

CHECK BEFORE BUYING
  bisa beli 200k?   ->  see what it does to your daily allowance
  can i buy 80k   ->  same, in English

PAYDAY
  belum gajian, cair 5 jan   ->  money not in yet, stay on last budget
  gaji masuk 4jt   ->  money is in, start a new period
  payday 2   ->  change your payday date
  sisa 500k   ->  set what you have left now

MONEY YOU DON'T TOUCH
  simpan 500k deposito   ->  move from this budget, not counted as spending
  isi deposito 2jt   ->  money already there, budget unchanged
  ambil 200k deposito   ->  bring it back into your budget
  titipan 300k mama   ->  holding someone else's money
  lunch 40k titipan mama   ->  spend their money, not yours

BUDGETS
  budget total 4jt   ->  monthly budget
  budget income 4jt   ->  income plan
  budget makan 30k x 3   ->  30k per meal, 3 times a day
  budget transport 300k, shopping 10%   ->  several at once
  budget shopping 0   ->  remove a category budget

CATEGORIES
  add category skincare   ->  new category
  rename Gifts to Presents   ->  rename one
  delete category church   ->  delete one, entries move to Other

IOUS AND SPLIT
  i owe Linda 50k   ->  you owe someone
  Rani owes me 25k due 28 des   ->  someone owes you, with a due date
  Rani paid 10k   ->  part or full payment
  split 150k with Rani, Linda   ->  even split
  ran = rani   ->  merge a nickname
  unmerge ran   ->  separate them again

BILLS AND EVENTS
  bill data 300k every 3 months last 5 dec   ->  repeating bill
  bill data next 10 jan   ->  change the next date
  event art market 200k   ->  spending cap for one day
  end event   ->  turn event mode off

TRIPS
  china mode   ->  works for all currencies; China uses yuan
  japan mode rate 110   ->  any country: rupiah for 1 unit (110 is an example)
  trip bali   ->  a trip in rupiah
  rate 2800   ->  set rupiah for 1 unit of the trip currency
  end trip   ->  back to normal

RECAP
  recap   ->  weekly and event recap
  help   ->  show this list

SETTING IT UP
1. Unzip, then upload index.html and sw.js to free hosting (GitHub Pages or Netlify Drop).
2. Open your site on your phone and choose Add to Home screen.
3. It starts empty: enter your own budget, payday and money left. To bring data over, tap Import data.

YOUR DATA
- A backup file is saved to Downloads about once a week, when you tap Add.
- Saved in this browser only. Clearing browser data deletes it, so back up now and then.
- Updating the files at the same web address keeps your data.
- Don't upload backup or Excel files to a public GitHub repository.

GOOGLE DRIVE SYNC (optional)
1. In console.cloud.google.com create a project and enable Google Drive API.
2. Set up the consent screen as External and add your email as a test user.
3. Create an OAuth client ID (Web application) with your site address under Authorized JavaScript origins.
4. In the app: Report > Google Drive sync, paste the client ID, tap Sync with Drive.
On a second device, sync before setting up a budget.

NOT INCLUDED IN THIS COPY
- Reading receipt photos (type the items instead)
- Phone notifications (use Add to calendar on a bill)
