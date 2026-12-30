# Game night: bingo, Christmas trivia, Who's most likely to, Picture Bingo and Whose Eyes?

Version 3.18 (last changed in v3.18)

Five live party games on one website. One person runs the game on a computer, everyone else plays on a phone, and a projector or TV shows the big screen. Players don't need an account. They join once, and their phones follow you from game to game.

- **Bingo night** is 75-ball bingo.
- **Christmas trivia** is a timed quiz where faster right answers score more.
- **Who's most likely to** has everyone secretly vote for the person who fits a prompt best.
- **Picture Bingo** gives everyone a 5x5 sheet of things to photograph.
- **Whose Eyes?** shows a pair of eyes. Players tap the right name, and faster right answers score more.

Allow about 15 minutes, on a computer. You need a free GitHub account and a Google account.

| File | What it does |
| --- | --- |
| `index.html` | The landing page: open a room, pick a game, join from a phone |
| `bingo.html` | Bingo: caller board, player cards and big screen |
| `trivia.html` | Christmas trivia: host screen, player phones and big screen |
| `screen.html` | The big screen. It stays full screen while the games change |
| `night.js` | Shared code: the room, and moving everyone between games |
| `sound.js` | The sound effects for every game, with mute and volume |
| `likely.html` | Who's most likely to: caller screen, player phones and big screen |
| `prompts.js` | The prompts for its three editions. Edit these if you like |
| `picture.html` | Picture Bingo: caller screen, player phones and big screen |
| `picture-prompts.js` | The things to photograph in its two editions. Edit these if you like |
| `eyes.html` | Whose Eyes?: photo setup, host screen, player phones and big screen |
| `questions.js` | The trivia questions. Edit these if you like |
| `firebase-config.js` | Your Firebase settings (you fill this in) |
| `database.rules.json` | Security rules (you paste these into Firebase) |

Firebase moves its menus from time to time. If a name below doesn't match, use the search box in the console.

## Part 1: Firebase (passes the calls to the phones)

### Step 1. Create a project

1. Go to <https://console.firebase.google.com> and sign in with Google.
2. Create a new project and name it, for example `bingo-night`.
3. Google Analytics and Gemini are optional. You can turn both off.
4. Click **Create project**. Stay on the free Spark plan; no card is needed.

### Step 2. Create the database

1. Open **Databases & Storage > Realtime Database**. Don't pick Firestore, which is a different product.
2. Click **Create database**.
3. Choose the location nearest you.
4. Choose **Locked mode**, then finish.

### Step 3. Turn on anonymous sign-in

This lets the game tell phones apart. Players never see a sign-in screen.

1. Open **Security > Authentication**. Click **Get started** if it appears.
2. On the **Sign-in method** tab, choose **Anonymous**, enable it and save.

### Step 4. Publish the security rules

These stop players from calling balls, changing scores, or seeing the PIN, the trivia answers or other people's photos. The games won't run without them.

1. Go back to **Realtime Database** and open the **Rules** tab.
2. Delete everything in the box.
3. Open `database.rules.json` in a text editor, copy all of it, and paste it in.
4. Click **Publish**.

The `/* … */` line near the top is only the version number. If Firebase ever objects to it, delete that line.

### Step 5. Copy your settings into the game

1. Go to the project overview page and click the **Web** icon (`</>`). If you don't see it, click **Add app** first.
2. Enter any nickname. Leave Firebase Hosting unticked. Click **Register app**.
3. Firebase shows a `firebaseConfig` block. Keep that page open.
4. Open `firebase-config.js` in a text editor. Replace each `PASTE_YOURS` with the matching value, keeping the quote marks. Ignore any extra values Firebase shows.
5. If there is no `databaseURL` in the block, copy the address at the top of the **Realtime Database > Data** tab. It starts with `https://` and ends in `firebaseio.com` or `firebasedatabase.app`.
6. Save the file.

These values are safe to publish. They identify your project, and the rules from step 4 protect it. GitHub may still email you about an exposed Google API key. For this file, that is expected.

## Part 2: GitHub Pages (serves the page)

### Step 6. Upload the files

1. On <https://github.com>, create a new repository, for example `bingo`. Make it **Public**, which free accounts need for Pages.
2. On the new repository's page, choose **uploading an existing file**.
3. Drag in all fifteen files themselves, not the zip or the folder. `index.html` must be at the top level.
4. Click **Commit changes**.

### Step 7. Turn on Pages

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
4. Wait a few minutes and refresh. Your address appears, in the form `https://YOUR-NAME.github.io/bingo/`. That is the landing page, and the only address anyone needs.

## Part 3: Run the night

1. Open the address on a computer. Choose a PIN of at least 6 characters and click **Open the room**.
2. Click **Open the big screen**. It opens in a new tab. Drag that tab onto the projector and click **Full screen**. Set your computer to extend its displays, not mirror them, so your own screen stays private.
3. Players scan the QR code, or open the address and type the four-letter room code and a name.
4. Pick a game. Every phone and the big screen open it by themselves.

**Switching games**

Click **Switch game** in any game, then pick another one. Phones and the big screen show "Next up" for a moment and then move. Nobody has to join again.

- Nothing moves until you pick, so you can open the menu and go back.
- Your place is kept. If you leave bingo halfway and come back, the called balls and cards are still there. Trivia scores, votes and photos are kept too.
- A phone that is locked or offline catches up when it wakes.
- Leaving trivia in the middle of a question lets its clock run out. Switch between questions if you can.

**Sound**

Only the big screen plays sound effects. Phones stay silent, and the caller's screen only plays the bingo voice.

- **Bingo:** a pop for each ball and a cheer for a winner. The voice waits for them to finish.
- **Christmas trivia:** a tick for each of the last five seconds, a chime for the answer and a fanfare for the winner.
- **Who's most likely to:** a quick "ta-da" for each result, and a drumroll and cheer for the champion.
- **Picture Bingo:** a camera click for new photos and a cheer for a winner.
- **Whose Eyes?:** a countdown before each pair of eyes, a tick for each of the last five seconds, a "ta-da" when someone gets it and a cheer for the winner.

Browsers block sound until someone clicks the page. If the big screen shows **Click for sound**, click anywhere on it once. Clicking **Full screen** counts too. That lasts for every game, unless you reload the big screen.

Mute it or change the volume under **Big screen sound** on the caller's screen. That works when both are open in the same browser. Otherwise, move the mouse on the big screen and use the controls in its bottom left corner. Check that the sound goes to the projector or speakers, not the laptop.

When you finish, click **Close this room** to delete the room's data for every game.

To move to another computer, open the address there, open **I already have a room**, and enter the same room code and PIN. To run the big screen from a different computer, open your address with `screen.html` on the end, then enter the room code and PIN. Either way that computer gains caller access to the room, so use one you trust.

## Part 4: Play bingo

**Caller**

1. Call balls with the button or space bar, or start auto-call.
2. When someone claims bingo, their card appears already checked. Click **Confirm winner**.

**Big screen**

Before the first ball it shows the QR code and room code. After that it shows the current ball, the previous four, and the five players closest to bingo. When you confirm a winner, a full-screen celebration appears with their name and winning card. It stays up until you call the next ball or start a new game. Click it to hide it sooner.

The leaderboard runs one ball behind. When you draw a ball, it updates to show the standings before that ball, so it never gives away a bingo before the player calls it. The player list on the caller board is always up to date.

Players level with each other share a rank. Those with more ways to win are listed first. Only players joined on a phone appear.

**Players**

Tap numbers as they are called, or tick **Daub my numbers for me**. The Bingo button unlocks when the card wins.

## Part 5: Play Christmas trivia

**Host**

1. Pick your categories, how many questions, and how long people get to answer. For a round about one country, click **Untick all**, then tick that country.
2. Keep the host screen off the projector, because it shows the answers. Each player hangs a bauble on the big screen's tree.
3. Click **Start the game**. The answer is revealed when time runs out or everyone has answered. Click the big yellow button, or press the space bar, to move on.
4. After each question except the last, the big screen shows two lists: the three quickest correct answers with their times, and the top five on points.
5. After the last question, the big screen shows the winner and the top three.

Keep the host screen open during the game, because it does the scoring.

**Scoring**

A right answer earns 500 to 1,000 points, and faster is better. Wrong answers earn nothing and cost nothing.

**Your own questions**

- **Kept secret:** type them under **Your own questions** on the host screen, one per line, with the right answer first: `Who burned the turkey? | Uncle Bob | Mom | Grandpa`. They are saved in that browser only.
- **Permanent:** edit `questions.js`. The instructions are at the top of the file. Anyone who looks for that file on your site can read it, answers included.

## Part 6: Play Who's most likely to

**Caller**

1. Pick an edition: **Family friendly**, **Adults only** or **Christmas**. The Christmas one is suitable for families. Every new room starts on Family friendly. Picking Christmas turns the caller screen, the phones and the big screen red, green and gold.
2. Look over the prompts under **Coming up**. They are asked from the top. Change, delete or reorder them, or type your own, one per line. You can do this during the game too.
3. Click **Start the game**. You need at least two players.
4. When the votes are in, click **Reveal the results**, then **Next prompt**. The space bar does the same. The big screen shows the winner a graph of the five people with the most votes, and the top five players on points.
5. After the last prompt, or when you click **Finish and show the winner**, the big screen counts down third and second place, then reveals the champion with the final scores and what the room picked people for. Phones wait for the reveal, but your caller screen shows the winner straight away.

Prompts you type are saved in your browser with the edition you typed them in, so adult ones never turn up in the family edition. To change the built-in ones for good, edit `prompts.js`. Anyone can read that file on your site.

**Players**

Tap the name that fits best. You can vote for yourself, and you can change your vote until the results come up. Your phone always shows your points and your place.

**Scoring**

You score a point when the person you picked gets the most votes, even if that is less than half the room. If people tie for the most votes, a vote for any of them scores. Being picked earns nothing by itself. Players level on points share a place. Going to another game and back keeps the scores; **Play again** clears them.

**Are votes secret?**

Players and the big screen only get the totals. The caller's screen shows who has voted, but not who they picked. Points do give a hint: anyone who scores must have picked the winner. Someone technical with your PIN or your Firebase project could look the votes up until the next prompt starts.

## Part 7: Play Picture Bingo

**Caller**

1. Choose what wins: the **Full sheet** (all 25 photos), **One line** (across, down or diagonal) or **Four corners**. A full sheet takes much longer, so start with a line if time is short.
2. Pick an edition: **Indoor party** or **Christmas party**.
3. Look over the list. Each round picks 25 of them at random, and everyone gets the same 25 in a different order. Delete anything that won't work in your room, or add your own. It needs at least 25, and your changes are saved in your browser. To choose the 25 yourself, cut the list down to exactly those.
4. Click **Start the round**. People can still join after that.
5. When someone finishes, their sheet opens with the winning photos outlined. Click a photo to see it bigger. **Turn down** any that don't count, which reopens that square on their phone. If they're all good, click **Confirm**.
6. Then start a **New round**, or **Keep playing** for second place.

If two people finish close together, whoever's last photo reached Firebase first is checked first.

**Big screen**

It shows the six latest photos and the players closest to winning. When you confirm a winner, their sheet fills the screen. Photos appear there as soon as they arrive. To take one off, click **Hide** on your screen. A hidden photo still counts.

**Players**

Tap a square, then **Take the photo**. You can take it again or delete it until your sheet is finished. If the camera asks for permission, allow it. Keep the page open until the dots on a square turn into a tick.

**Where the photos go**

Phones shrink each photo before sending it, and the location saved inside it is left out. Only the caller, the big screen and the person who took it can load it from your database. You can also see the photos in your Firebase project. They're deleted when you start a new round, end the round or close the room, so remember to **close the room** at the end of the night. Tell people their photos may appear on the big screen.

## Part 8: Play Whose Eyes?

**Add the photos (you can do this days before)**

1. Open a room on the computer you'll use on the night, and pick **Whose Eyes?**.
2. Click **Add photos** and choose one photo of each person. A close, sharp photo works best, because the eyes fill the big screen. JPG and PNG both work. HEIC photos from an iPhone may need saving as JPG first.
3. Draw an oval around each eye by dragging across it. For the second eye you can just click its middle, and it gets an oval the same size. Drag an oval to move it, or its dots to resize it. Then type whose eyes they are and save. The next photo opens by itself. If the photo's file name is a first name, the name is filled in for you.
4. If the head is tilted, click **Level the eyes** once both ovals are on. The photo turns until the eyes are level. You can also turn it yourself with the **Turn the photo** slider. At the reveal, the photo turns back to the way it was taken.
5. You need at least two different people, and more is better. You can add several photos of the same person with the same name. Click a photo to change it.
6. Photos you marked with a box in version 3.13 are kept, but each one needs its ovals. Click it, adjust the two ovals and save.

**Moving the photos to another browser or computer**

1. Where you added them, click **Save all to a file**. It downloads one file ending in `.eyes`, with every photo, name and pair of ovals inside.
2. Copy that file to the other computer, for example on a USB stick.
3. There, open a room, pick **Whose Eyes?** and click **Load from a file**. The photos are ready to play straight away.

Use version 3.16 or later in both places if you've leveled any photos. Older versions ignore the turn. Files saved from 3.15 still load. Loading adds to whatever is already there. A photo that came from the same set is replaced by the copy in the file, not doubled. The file isn't locked, so anyone who has it can get the photos out. Keep it private, and never upload it to GitHub. It's also a good backup in case the browser's data is cleared.

**Where the photos live**

They are saved in that one browser on that one computer. They are not sent to GitHub, Firebase or the phones. Phones only get the list of names.

- Set up, host and show the big screen in the same browser on the same computer. Another browser won't have the photos unless you load them there.
- Don't use a private or incognito window, and don't clear that browser's site data before the party.
- They stay after you close the room. When you're done with them, click **Delete every photo**.

**Host**

1. Choose the time to answer: 10, 15, 20 or 30 seconds. Then click **Start the game**. After a three-second countdown, just the two ovals appear on the big screen, and every name in the game appears on the phones.
2. The round ends by itself when time runs out or everyone has guessed. To end it sooner, click **Reveal the answer now**.
3. The big screen opens out to the whole photo, says who it was and who was fastest, and shows the top five on points.
4. Click **Next eyes**, or press the space bar. After the last pair, the big screen shows the winner.

Your screen doesn't show the answer until the reveal, so you can play along on a phone if somebody else added the photos. Keep your screen open, because it does the scoring.

**Scoring**

The same as Christmas trivia. A right answer earns 500 to 1,000 points, and faster is better. Wrong answers earn nothing and cost nothing. Each player gets one guess per round, and it can't be changed. You can guess your own eyes. Times are taken when a guess reaches Firebase, so a phone with a slow connection is at a small disadvantage.

Do a trial run of any game with one phone before the real event.

## Good to know

- Firebase's free plan allows 100 connections at once, so plan for fewer than 100 people, counting the caller and the big screen.
- The free plan also includes 1 GB of storage and 10 GB of downloads a month. A Picture Bingo photo is at most about 0.1 MB and is usually downloaded twice, so 40 people filling whole sheets would use up to about 0.1 GB of storage and 0.3 GB of downloads.
- Firebase limits how many new players can join from one network in a short time. A large group on the same Wi-Fi may need some phones on mobile data.
- Use a PIN you don't use anywhere else. Anyone with access to your Firebase project can read it.
- Anyone who finds your address can open their own room. They can't touch yours without its PIN.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| "Paste your Firebase settings" | Finish step 5 and upload `firebase-config.js` again |
| "databaseURL is missing" | Step 5, item 5 |
| "Anonymous sign-in is off" | Step 3 |
| "Firebase refused…" | Step 4. Version 3.13 needs its own rules. Paste the whole file and click **Publish** |
| "Can't reach Firebase" | Check the connection, then check `databaseURL` for typos |
| "Connecting…" never goes away | Check that all fifteen files were uploaded, `night.js` included |
| "questions.js is missing or has a typing mistake" | Check your last edit for a missing quote mark or comma |
| No sound on the big screen | Click the big screen once. Then check that **Big screen sound** is on, and that `sound.js` was uploaded |
| A 404 page on GitHub | Wait a few minutes, then check that `index.html` is at the top level |
| "This photo is saved in the browser where it was added" | Whose Eyes? photos stay in one browser. Open the host screen and the big screen in the browser where you added them, or move them with **Save all to a file** |
| A photo won't send | Check the phone's connection, then take it again |
| The game reloads when the camera opens | The phone is short of memory. Close other apps and try again. Photos already sent are kept |
| An old version after a change | Wait a few minutes, then reload the page |

## Updating to a new version

Each file's first lines give its version and the version it last changed in. The page shows its version on the start screen and at the bottom of the caller or host screen.

1. Compare those with the version history below, and replace only the files that changed since your version.
2. Don't overwrite your filled-in `firebase-config.js`. The new copy has blank settings.
3. If `database.rules.json` changed, publish it again in Firebase (step 4).

## Version history

| Version | What changed | Files to replace |
| --- | --- | --- |
| 3.18 | Whose Eyes?: phones no longer show new points before the big screen's reveal | `eyes.html`. Replace the other pages too if you want their version numbers to match |
| 3.17 | Whose Eyes?: the same scoring as Christmas trivia, with a time limit | `eyes.html` and `index.html`. Replace the other pages too if you want their version numbers to match |
| 3.16 | Whose Eyes?: turn a photo so that both eyes are level | `eyes.html`. Replace the other pages too if you want their version numbers to match |
| 3.15 | Whose Eyes?: save the photo set to a file and load it in another browser | `eyes.html`. Replace the other pages too if you want their version numbers to match |
| 3.14 | Whose Eyes?: an oval around each eye instead of one box | `eyes.html`. Replace the other pages too if you want their version numbers to match |
| 3.13 | Whose Eyes?, a fifth game. Its photos stay in your browser | Publish `database.rules.json` again in Firebase, replace `index.html` and `night.js`, and add `eyes.html`. Replace the other pages too if you want their version numbers to match |
| 3.12 | Sound effects on the big screen in all four games | Add `sound.js`, and replace `bingo.html`, `trivia.html`, `likely.html` and `picture.html`. Replace the other pages too if you want their version numbers to match |
| 3.11 | Christmas trivia: sound effects on the big screen, with mute and volume | `trivia.html`. Replace the other pages too if you want their version numbers to match |
| 3.10 | Christmas trivia: the results screen shows the three quickest correct answers beside the leaderboard | `trivia.html`. Replace the other pages too if you want their version numbers to match |
| 3.9 | Christmas trivia: a new category, The birth of Christ, with 20 questions from the Bible | `questions.js`. Replace the other pages too if you want their version numbers to match |
| 3.8 | Who's most likely to: festive colors for the Christmas edition, and a countdown to the champion on the big screen | `likely.html`. Replace the other pages too if you want their version numbers to match |
| 3.7 | More Christmas prompts in Who's most likely to | `prompts.js`. Replace the other pages too if you want their version numbers to match |
| 3.6 | Updated Christmas prompts in Who's most likely to | `prompts.js`. Replace the other pages too if you want their version numbers to match |
| 3.5 | In Picture Bingo, everyone gets the same 25 things each round, in a different order | `picture.html`. Replace the other pages too if you want their version numbers to match |
| 3.4 | Picture Bingo, with an indoor party edition and a Christmas party edition | Replace `index.html` and `night.js`, add `picture.html` and `picture-prompts.js`, and publish `database.rules.json` again in Firebase. Replace the other pages too if you want their version numbers to match |
| 3.3 | In Who's most likely to, players score by voting with the majority, with a leaderboard on the big screen and each player's place on their phone | `likely.html`. Replace the other pages too if you want their version numbers to match |
| 3.2 | The big screen shows a graph of the top five after each prompt in Who's most likely to | `likely.html`. Replace the other pages too if you want their version numbers to match |
| 3.1 | Who's most likely to, with three editions | Replace `index.html` and `night.js`, add `likely.html` and `prompts.js`, and publish `database.rules.json` again in Firebase. Replace `bingo.html` and `trivia.html` too if you want their version numbers to match |
| 3.0 | A landing page to pick the game, one room code for the whole night, and players and the big screen move with the caller | Replace `index.html` and `trivia.html`, add `bingo.html`, `night.js` and `screen.html`, and publish `database.rules.json` again in Firebase |
| 2.3 | The bingo caller can no longer pick a ball. Every ball is drawn at random | `index.html`. Replace `trivia.html` too if you want its version number to match |
| 2.2 | The bingo leaderboard on the big screen updates when the next ball is drawn | `index.html`. Replace `trivia.html` too if you want its version number to match |
| 2.1 | Seven country categories and more food questions, plus tick all and untick all | `trivia.html` and `questions.js`. Replace `index.html` too if you want its version number to match |
| 2.0 | Christmas trivia | Add `trivia.html` and `questions.js`, replace `index.html`, and publish `database.rules.json` again in Firebase |
| 1.3 | Version numbers in every file and on the page | `index.html` |
| 1.2 | Full-screen winner celebration on the big screen | `index.html` |
| 1.1 | Big screen page for a projector or TV | `index.html` |
| 1.0 | First GitHub Pages and Firebase version | All files |
