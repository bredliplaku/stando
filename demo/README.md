# Stando demo

`bredliplaku.com/stando/demo/`: the real app over invented data. Nothing here is a copy of the app: the page loads the live `index.html` and scripts, so an update to Stando reaches the demo by itself.

- `backend.js`: the sample (all dates follow the day it is opened) and a stand-in for Supabase. It keeps the visitor's changes in their own browser, under names that start with `stando-demo:`, and makes a fresh sample after 3 days or with Start again. A new database function that the app calls needs its counterpart here (`steps`).
- `demo.js`: loads the app, makes one institution's words general (`WORDS`), and adds the bar and the sample cards to tap: a pile for each kind of card (`piles`), saying what it does on that screen. A card is dragged onto the phone, or tapped. The cat companion and the holidays are left out.
- `system.html`: an invented school system, for "Add to your system".

The page's own security rule (`connect-src`) refuses any connection to the database. `?as=lecturer` or `?as=student` opens the demo as that person; those are the two people a visitor can be.
