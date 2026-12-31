<div align="center">
<img src="favicon/favicon.svg" alt="Stando Logo" width="120" height="120" />

# STANDO
**S**mart **T**ap **A**ttendance **N**etwork & **D**ata **O**rganiser

</div>

Stando keeps course attendance in one place. Lecturers record attendance by
tapping student cards against a phone, then review and manage the records.
Students can check their attendance and submit absence requests from their browser.

Part of [bredliplaku.com](https://bredliplaku.com).

## Using Stando

Sign in with your authorised Google account to see your courses and the tools
available to you. Contact an administrator if you need access. After 30 minutes
without activity Stando signs you out, after a one-minute warning, but never
while scanning or while attendance on the device waits to sync.

| User | What you can do |
|---|---|
| Students | View your attendance, register your card or a friend's (choosing the programme), request an excused absence with a supporting document, and trust your own phone to sign in there with your card. |
| Teaching assistants | Everything a student does. In the courses assigned to them: scan, add records, add or delete times on the records they made, and send an unknown card for approval. |
| Lecturers | Take attendance, correct records, review absence requests, send a student's card for approval, change their courses' programmes, sections and archiving, and trust their own devices. |
| Administrators | Everything above, plus the student list, card approvals, staff, courses (with their teaching assistants, icon and colours), programmes, the class devices everyone uses, and every trusted device. |

Every dialog closes with the **×** in its title bar, a tap outside it or Escape.
If something in it was changed, Stando asks first: **Save**, **Discard** or
**Keep editing**. In the short forms (a student, a staff member, a programme),
Enter saves, as Ctrl+S does in any dialog.

The banner at the top shows the course on screen: its code above its name, such
as **CE 121 / Civil Engineering Drawing**, and the browser tab reads
"CE 121 Civil Engineering Drawing Attendance". Administrators set a course's
name in **Settings → Courses**; until then the banner shows the code alone.

### Taking attendance

Choose a course and start scanning. Scanning works only on a trusted device:
one you registered, or a class device an administrator registered. On any other
device, **Start scanning** opens **Settings → Trusted Devices** instead, where
you register it. Each card tap records the student's
attendance. A card that is not in the student list still records attendance,
but plays the failure sound and turns the scan result orange. The same card
tapped again within a minute is not recorded twice: Stando says **Already
scanned**, with the failure sound. You can search
records by name, card, date or group to find an entry or make a correction:
**/** goes to the search box of the list on screen, Escape empties it, and a
search that finds nothing offers **Clear search**. Resting the pointer on a
day's date shows its weekday and how many students have a record that day.
In a record's **Edit**, **Select** ticks several of its times to change their
group or delete them together.

To change many records at once, choose **⋯ → Select records** (or hold a row
on a phone), then tap the rows or **Select all**. The bar at the bottom copies
them to another of your active courses (a global administrator: any course),
on a day you choose or their own days, adds or removes an hour, moves them to
another group or day, or deletes them. **×** or Escape stops selecting.

Scanning locks Stando so the phone can be left on a desk: the lock screen only
records attendance, showing each student's name in large type under the clock.
An unknown card shows ••••••••, there and in the scan result on an unlocked
phone; its Card ID shows in the attendance list. Tap the count of recorded cards to see the cards scanned so far. Any lecturer of
the course on screen taps their staff card to unlock it; a tap again (or 30
seconds untouched) locks it again. This needs your own card in
**Settings → Staff**; without it, scanning works but does not lock. A phone that
has confirmed a card once also unlocks with it offline. The lock covers every
Stando tab in the browser and stays after a reload. The ways out sit on one
**Exit** track at the foot of the lock screen, on **Staff ID** unless another is
being tried: **Biometric** (below) and, without a card, **Sign out**, which ends
the session instead.

On your own phone, the **Biometric** switch on its row in **Settings →
Trusted Devices** lets the lock screen open with the phone's fingerprint, face
or PIN (Windows Hello on a computer): tap **Biometric** on it. It is
kept on that device for your account, works offline, and also lets scanning
lock without a staff card. Anyone who can unlock the phone can then unlock
Stando, so turn it on only on a phone that is yours.

While locked, Stando fills the screen: the browser's address bar and tabs and
the phone's status and navigation bars go, and cards are still read. The
phone's Back, or a swipe from an edge, shows them again; the next tap on the
lock screen fills it again. Unlocked, scanning goes on in the browser as usual,
and the lock button fills the screen again. A website cannot lock the phone itself. For
that, turn on Android's app pinning once in the phone's security settings
(**App pinning**, or **Pin windows** on Samsung, asking for the PIN before
unpinning), then pin Chrome from the recent apps screen. The phone then stays on Stando, keeps scanning, and leaves it only with
the phone's PIN. Do not let the phone lock its own screen while scanning: a
locked or dark screen reads no cards.

The phone reads cards only while Stando is on screen, so the screen stays on
whenever Stando is open. To spare an OLED screen, the lock screen moves by a
couple of pixels every two minutes. If Stando goes off screen anyway (the power button, another app
or tab, or the phone's own NFC screen), cards tapped meanwhile are not recorded,
and the lock screen says when and for how long, for example "Stando couldn't
read cards at 12:34 for 11 s". The same goes for a tap outside Stando's window
(an app beside it, or the phone's own panels): the browser stops reading cards
until Stando has the focus again, so the lock screen and the scan button say
**Tap the screen to resume** (or **Paused**) until the next tap inside it.

Card scanning uses Web NFC: it needs an Android phone with NFC switched on, a
browser that offers Web NFC, and an HTTPS website. Android stops reading cards
while any app uses the camera, even in the background (a security-camera app,
for example), so scan on a phone whose camera is free. Stando checks the browser
itself rather than its name: Chrome on Android works, and any other browser that
offers Web NFC (some Chromium-based Android browsers do) gets the scan button
too. iPhones and computers cannot scan. You can view records without a card
reader.

Students register their Student ID by scanning it in **Register Card ID**
(**Update Card ID** once a card is registered, for a new card). The card is read
from its chip; the Student ID No. printed on it is not used, and the Card ID that
is read stays hidden. iPhones cannot scan, so a classmate with an Android phone
taps **Scan for a friend** in the corner of the same dialog: they scan the card,
type its owner's name and email, choose the programme and tap **Send**. The
request is the friend's, scanned by them. Before submitting, students choose
their programme; an administrator can change it when approving the card.

**New cards** shows each card's Card ID with the UID it was read from; the Card
ID is always worked out from the UID. A card scanned by a friend says so, for
example "Scanned by Ana Hoxha for Arben Krasniqi". Approving opens with **Use UID** on; turn it off to save the Card ID
only.

On the sign-in page a card signs its owner in, but only on a device trusted
for them: one they registered, or (for staff) a class device an administrator
registered. Students and teaching assistants trust their phone in their profile
(**Card sign-in**). Anywhere else a student's card is greeted with their name,
as a check that it works, and a staff card is refused. This needs the current
`kiosk-login` function (see [Deploy the functions](#deploy-the-functions)).

### Trusted devices

Each person's trusted devices are their own. Several people may register the
same phone: each gets a row of their own, which only they rename, remove or set
**Biometric** on. People see only their own devices; global
administrators see everyone's. A device a global administrator registers (a
class tablet) is trusted for everyone, for scanning and for staff card sign-in,
but not for students' cards.

Changes and scans upload by themselves a couple of seconds after they are made;
the status at the top says **Saving…**, then **Saved**. The refresh button on
the Attendance and Students panels syncs everything at once. If the connection
drops, changes stay on that device (**Saved offline**) and upload when it is
back.

### Student list and exports

Global administrators manage the student list in the **Students** tab, where
each student has a programme and the list can be filtered by programme. Opening
it stops scanning. Upload an Excel or CSV file instead of entering everyone by
hand: use **⋯ → Import → Download template** for a starting file, then review the
preview:

- **Merge** adds new students and updates those with a matching card ID or email.
- **Replace All** replaces the entire student list.

A card is known by its **Card ID**, the number a scan shows. Its **UID** (the
chip's own number, such as `b5:01:fa:ce`) is optional: under **More settings**,
turn on **Use UID** to type or scan it, and the Card ID then follows it. Cards
saved with a UID open with it on; turning it off and saving removes the UID and
keeps the Card ID. The same applies to staff cards. A scanned card request also
opens with it on, and turning it off just leaves the UID out.

Lecturers export a course's attendance from **⋯** above its records.
**Export to Excel** saves a spreadsheet for marking: a **Summary** sheet with a
row for each student and a column for each day (the times recorded that day,
then the student's days and times in total), and a **Records** sheet listing
every time with its group. **Export** saves the backup file that **Import**
reads back. Exported files are named after the course and the day, such as
`CE 121_attendance_2026-11-15.xlsx`. For courses using
EIS, **Add to EIS** copies a day's attendance; the
[EIS userscripts](extensions/) (installed with a userscript manager such as
Tampermonkey) fill it in on the EIS page.

<details>
<summary>Student import format</summary>

The template uses **Name**, **Card ID**, **Email** and **Programme**, and exports add
the card's **UID** (such as `b5:01:fa:ce`). Imports also accept the older **Student ID**
and **Hardware UID** headings.

Programme is optional. Use a code from **Settings → Programmes** (such as
`BA CE`) or its full name; an unknown programme stops the import at that row.
Instead of a column, you can choose one programme for every student in the file.
Students the file gives no programme keep the one they have.

Store card IDs as text to retain leading zeros; separate multiple IDs with
semicolons. Leave UID empty when it is unavailable. Each student needs
a name and either a card ID or email. Imports need an internet connection.

</details>

## Use Stando on another website

1. Sign in and click your photo or name. Lecturers choose **Download index.html**
   in **Settings → My Courses**; administrators find it at the top of
   **Settings → Courses**.
2. Upload the downloaded file as `index.html` to an HTTPS website folder,
   for example `https://example.com/attendance/`.
3. Ask the administrator to approve the website (below).

On your website, Stando doesn't show the cat companion. To show it, add
`data-stando-cat` to the `embed.js` script tag in your `index.html`:

```html
<script defer src="https://bredliplaku.com/stando/embed.js" data-stando-cat
  onerror="document.getElementById('stando-load-error').hidden = false"></script>
```

That shows Stando's pixel cat. `data-stando-cat="vector"` shows the vector one
instead, as on the other pages of a website that uses it. A new download leaves
the attribute out, so add it again after re-downloading.

The cat itself (its drawing, bubble and behaviour) is shared with the other
websites and has one copy, `https://bredliplaku.com/js/cat-companion.js`, in the
bredliplaku.github.io repository; change it there. Where it sits in Stando is set
on `#cat-companion` in [index.html](index.html), and what it says in
`setupCatCompanion()` in [js/scripts.js](js/scripts.js).

The holiday decorations come from `https://bredliplaku.com/js/holidays.js`, shared
like the cat. That file has every holiday and its days; one added there reaches Stando
by itself. Lights stand on elements marked `data-holiday-decor` (the sign-in card, the
header).

They are on unless a lecturer turns off **Holiday decorations**, beside **Stando on
your website** in **Settings → My Courses** (administrators: **Courses**). One checkbox
covers every holiday. The website being visited decides, not the course:

- On a lecturer's website, their choice counts for every visitor. A course two
  lecturers share has the decorations on one's website and not on the other's.
- On `https://bredliplaku.com/stando/`, which is nobody's, a lecturer's choice counts
  for themselves. Everyone else has them.

A downloaded `index.html` says whose website it is (`data-stando-lecturer`, the staff
id of whoever downloaded it), so each lecturer downloads their own. A file from before
that has no such name and counts as nobody's: it has the decorations only with
`data-stando-holiday` on the script tag. To make it follow the setting, download it
again or add `data-stando-lecturer`.

Every visitor signs in with their own account and sees the courses they can
access. App updates reach the page without another download.

## Administration

### Approve a new website

1. In Supabase, open **Authentication → URL Configuration → Redirect URLs** and
   add the page address, such as `https://example.com/attendance/`. On a domain
   only you publish to, `https://example.com/**` covers every folder.
2. Open **Edge Functions → Secrets** and save `STANDO_ALLOWED_ORIGINS` with the
   **complete** comma-separated list of approved websites, such as
   `https://example.com,https://example.org`. Saving replaces the whole value,
   and it is hidden afterwards, so keep your own copy of the list.
3. Optional: for Google's automatic sign-in prompt (One Tap), add the website to
   **Authorized JavaScript origins** of the Google Cloud OAuth client.

Without step 2 the page works, but emails and staff card sign-in fail there.
Sign-ins and trusted devices are separate on each website.

### Programmes

Administrators keep the list of study programmes in **Settings → Programmes**.
Each has a code (`BA CE`) and an optional full name (`Civil Engineering`),
shown to students as they choose.

Students are linked to a programme, not to its spelling, so:

- **Rename** a programme to correct its code or name; every student in it
  follows at once.
- **Archive** a programme you no longer offer. Its students keep it, but new
  registrations and new students cannot choose it.
- **Delete** a programme only to remove one made by mistake. If students are in
  it, you choose another programme and they move there first. Their cards and
  attendance are not affected.

Courses belong to programmes too, one or several (a course shared by two
degrees): add them under **Programmes** in the course's settings. Wherever
someone's courses span two or more programmes, Stando groups them by programme,
and a shared course shows under each: the course buttons, **Settings → Courses**
(with a Programme filter) and the course list of an absence request. Someone
whose courses are all in one programme sees no grouping. Each programme's courses
are led by its code in bold (`BA CE`; the full name on hover): on a computer the
codes stand in a column of their own, beside their courses; on a phone each code
is centred on a line of its own, between two hairlines. The chosen course shows its full name. The copy of a shared course you choose is selected and its other copy
is outlined (tapping it says where it is already selected); the group sliders
(Theory, Lab, A, B) get their own **Group** label beside them.

Programmes are listed A–Z by code everywhere. In a programme or course list,
typing a code (`BA CE`) shows just that programme, or its courses.

### Settings

Administrators and lecturers open **Settings** from their photo or name. Both
see the same tabs: Courses (a lecturer's own, as **My Courses**), Programmes,
Staff and Trusted Devices. A course opens in cards, as in Syllabase: Course and
Dates beside Sections and People on a computer, Appearance under them, and one
column on a phone. Lecturers change only its programmes, sections and archiving;
everything else, and the Programmes and Staff tabs, is theirs to read. Lecturers still register and manage their own trusted devices. They also turn the
[holiday decorations](#use-stando-on-another-website) on or off for their website.
An editor opened from Settings opens above it, and saving refreshes the list
under it.

### Teaching assistants

A teaching assistant is a student with a staff entry whose role is
**Teaching Assistant** (**Settings → Staff**), formerly "Student". Administrators
assign them to courses under **People** in a course's settings: one list of
staff, each with their role, to search or narrow to lecturers, assistants or
those chosen. Ticking someone adds them as their role says. In those courses
they see the whole attendance list, scan on their own phone (no trusted device
needed; scanning locks as it does for lecturers, unlocked with their staff card
on a phone they trusted or with **Biometric**), choose the group, **Add** records, use **Add 1 hour** and
**Delete my latest time** on the rows they recorded, and send an unknown card's
**Register student** request. They have no Edit, no ⋯ menu and no Add to EIS.
Everywhere else they are a student. A lecturer's change to a record makes it
the lecturer's.

Their staff card signs them in only on a trusted device, so a card someone else
picks up opens nothing. They trust their own phone in their profile (**Card
sign-in**), where they also rename or remove it and turn on **Biometric**; they
see only their own devices.

### Staff without access

The role **Staff** (**Settings → Staff**) only keeps someone's card on file, so a scan
shows their name. They have no access: their card does not sign in, and a course's
**People** does not offer them. A lecturer changed to Staff loses their courses at once,
but stays listed on them until removed there.

### Course icon and colours

Administrators set each course's look under **Appearance** in its settings, laid
out as Syllabase's, with a live preview. The **Course Icon** shows on the
course's button: type a Font Awesome class (`fa-solid fa-cube`) or paste the
`<i>` tag Font Awesome copies; the magnifier opens Font Awesome's free icons.
Empty keeps the list icon. The five **Theme Colours** are Syllabase's: primary
(banner, title bars, course buttons and dates), secondary (requests, warnings
and unknown cards), tertiary (information), accent (scan times) and success
(adding and approving). Red, for deleting, is the same in every course. While a
course is open, the whole page takes its colours, for everyone, in light and
dark mode: in dark mode the banner and title bars are the course's colour
deepened, and text in a dark colour is lightened until it reads, keeping its
hue. **Reset to default colours** puts Stando's back. Lecturers see their
courses' appearance without changing it.

### Staff names and email signatures

Staff photos and default names come from each person's Google account after
their first sign-in. In **Settings → Staff**, leave a name or photo empty to use
the Google one, or enter a name, or the `https://` address of a photo, to
change it.

Approval and rejection emails are signed by whoever clicked, and replies go to
them. A name that starts with an academic title signs in full
("Assoc. Prof. Dr. Ana Hoxha"); other names sign with the first name ("Ana").

## Setup and maintenance

### What Stando runs on

| Service | Used for | Remember |
|---|---|---|
| GitHub Pages | Hosts this repository at `https://bredliplaku.com/stando/`. | Publishing = pushing to `main`. |
| Supabase | Sign-in, database, uploaded documents, and the `kiosk-login` and `send-email` functions. | Settings and secrets below. |
| Google Cloud | The OAuth client behind **Sign in with Google** and One Tap. | Supabase's Google provider uses its client ID and secret. |
| Resend | Sends every email, from an address on `bredliplaku.com`. | The domain must stay verified in Resend; its DNS records live at Porkbun. |
| Porkbun | Domain and DNS for `bredliplaku.com`. | Keep Resend's DNS records when changing DNS. The BIMI record shows the logo at `https://bredliplaku.com/miscellaneous/profile.svg` (personal website) next to emails. |

### Supabase settings

**Edge Functions → Secrets**

| Secret | Value |
|---|---|
| `RESEND_API_KEY` | From Resend → API Keys. |
| `MAIL_FROM` | The sender, such as `Stando <attendance@bredliplaku.com>`. It must use the domain verified in Resend. |
| `STANDO_ALLOWED_ORIGINS` | The approved websites (see above). |
| `STANDO_APP_URL` | Optional. Set only when Stando moves to a new address. |

**Authentication → URL Configuration:** the Site URL is Stando's address;
Redirect URLs list every page people sign in from.

If emails stop arriving, check that the domain is still verified and the API
key still valid in Resend, then look at the `send-email` logs in Supabase.

### Deploy the functions

After changing a function, open it in **Supabase → Edge Functions**, replace
`index.ts` with the file from [supabase/functions](supabase/functions/), and
click **Deploy updates**. Each file is self-contained. With the CLI:
`supabase functions deploy send-email` (or `kiosk-login`).

Database changes go in `supabase/migrations/`: run a new file once in
**Supabase → SQL Editor** before publishing the app that needs it.

### Addresses

| Address | What it is |
|---|---|
| `https://bredliplaku.com/stando/` | Stando itself: this repository (`APP_URL` in [js/website.js](js/website.js)). |
| `https://bredliplaku.com/attendance/` | A personal-website folder with a global administrator's `index.html` and a forwarding `embed.js` for pages downloaded before the rename. |

Every downloaded `index.html` loads Stando from the address it was downloaded
from, so any address that ever served Stando must keep serving `embed.js`.

### Rename the repository to `stando`

This repository already points at `https://bredliplaku.com/stando/`, so work in
this order:

1. Rename the GitHub repository from `attendance` to `stando`, then push.
2. Straight away, add two files to `attendance/` in the personal website
   repository: your downloaded `index.html`, and this `embed.js`:

   ```js
   // Stando moved. Files downloaded earlier load this script; forward them.
   const script = document.createElement('script');
   script.src = 'https://bredliplaku.com/stando/embed.js';
   if (document.currentScript?.hasAttribute('data-stando-cat')) script.setAttribute('data-stando-cat', document.currentScript.getAttribute('data-stando-cat'));
   script.onerror = () => document.getElementById('stando-load-error').hidden = false;
   document.head.appendChild(script);
   ```

   It passes `data-stando-cat` (and its value) on to the new script tag, so a page
   that shows the cat companion keeps it, and the same cat.

3. In Supabase, keep `https://bredliplaku.com/attendance/` in Redirect URLs and
   add `https://bredliplaku.com/stando/` (or use `https://bredliplaku.com/**`).
   Set the Site URL to `https://bredliplaku.com/stando/` and redeploy both
   functions.

The domain stays the same, so nothing else changes and nobody is signed out.

### Move to a new domain later

1. Publish Stando at the new address, such as `https://stando.al/`, and set
   `APP_URL` in [js/website.js](js/website.js) to it. Update the absolute
   `/stando/` paths in [404.html](404.html) to the new folder.
2. In Supabase, update the Site URL and Redirect URLs, set `STANDO_APP_URL`, and
   keep `https://bredliplaku.com` in `STANDO_ALLOWED_ORIGINS`. Add the new domain
   to the Google Cloud OAuth client.
3. Point the forwarding `embed.js` at the new address, and keep one at every
   earlier address, including `https://bredliplaku.com/stando/`.

Sign-ins and unsynced attendance belong to each domain: sync every scanning
device first. People then sign in again and trusted devices need approval again.

## Contributing

Bug fixes and improvements are welcome through pull requests.

## License

MIT License. See [LICENSE](LICENSE).

<div align="center">
<small>© 2025-2026 Bredli Plaku. All Rights Reserved.</small>
</div>
