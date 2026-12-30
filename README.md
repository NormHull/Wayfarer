# Wayfarer v2.16

Open-world interactive storytelling with an AI Narrator. Everything runs in your
browser: stories are saved on each device, and messages go straight from your
browser to the AI provider you choose. There is no server and no database.

## What's new in v2.16

- **MOSS-Image in Picture this scene:** choose it under "For". You get a
  caption in plain descriptive prose (no tags or weights), the shape sentence,
  and a negative prompt line, with the image size to set in MOSS-Image
  (1664 × 928, 1024 × 1536 or 1248 × 1248).

## New in v2.15

- **Set it up with the Narrator:** on a new story's start screen, the Narrator
  interviews you one question at a time (world, tone, who you are, what you
  carry, where it opens, anything to keep off the page), with suggestions you
  can tap. Say "surprise me" to let it choose. **Finish** fills in Setup, You,
  Characters, Places and Threads, then you begin. Optional: the tabs still work
  as before.
- **Picture this scene** has fewer limits: only two rules remain (no real
  people, and never sexualize anyone who might be a minor).

## New in v2.14

- **Import a transcript:** in Stories, bring in a role-play played elsewhere by
  pasting it or choosing a text file. Wayfarer finds who said what (you choose
  which label is you and which is the Narrator), condenses the older part into
  the journal, keeps the latest messages word for word, and fills in your
  character, inventory, characters, places and threads.

## New in v2.13.2

- **150-word cap on image prompts:** the prompt-writer is told the limit, and
  anything longer is trimmed at a clean break, keeping the shape and
  Midjourney or negative-prompt endings. A word count shows under the prompt.

## New in v2.13.1

- **Picture this scene sticks to the moment:** the chosen passage now leads the
  request, the premise is no longer sent, and character and place lists are
  used only for appearances. A preview shows which passage is being pictured,
  and an optional Focus on box lets you steer it.

## New in v2.13

- **Picture this scene:** in a Narrator reply's ••• menu. Writes a prompt for an
  image generator that depicts that moment, for ChatGPT-style tools,
  Midjourney or Stable Diffusion, in landscape, portrait or square, with an
  optional art style saved per story. Copy it and paste it into your image tool.

## New in v2.12

- **Delete your own messages:** each of your messages, in or out of character,
  has a ••• menu with Delete message, Delete message and reply, and Copy text.
  Undo appears for a few seconds afterwards.

## New in v2.11.1

- **No more zooming on iPhone** when tapping the message box or other text
  boxes: they now stay at 16px or larger on touch screens.

## New in v2.11

- **Three looks:** Lantern (the original), Scriptorium (an illuminated
  manuscript) and Starlight (deep space). Choose in Settings; saved per device.

## New in v2.10

- **Message times:** each message shows when you sent it or when the
  Narrator's reply arrived. Switch them off in Settings (saved per device).
  Messages from before v2.10 have no time recorded.

## New in v2.9

- **Delete a reply:** in a Narrator reply's ••• menu. Deleting the latest reply
  also undoes what it changed; older replies are removed as text only. Undo
  appears for a few seconds afterwards.

## New in v2.8.1

- **Word limit followed more closely:** it now has its own section near the top
  of the Narrator's instructions, and a short reminder goes with every turn.
  Replies that still run over show their word count.

## New in v2.8

- **Reply length as a number:** in each story's Setup tab, type the most words
  the Narrator may use per reply, from 15 to 250. Existing stories carry over
  (Short 70, Medium 150, Long 250).

## New in v2.7.2

- **Reload Wayfarer button** in Settings: saves everything, checks for a newer
  version and restarts. Useful in the home-screen app, which has no reload
  button.

## New in v2.7.1

- **Stronger "never act for my character" rule:** the Narrator's instructions
  now open with it, give examples of what's not allowed, ask the Narrator to
  check every reply, and repeat it at the end. Continue and the opening turn
  remind it too.

## New in v2.7

- **Sorting:** the Characters, Places and Threads tabs can be sorted by
  recently updated, A to Z, or the order they were added. Each tab remembers
  its choice on each device.

## New in v2.6

- **Choose what the Narrator tracks:** in each story's Setup tab, switch
  Characters (with their feelings), Places or Threads off. The Narrator then
  doesn't see that list and won't change it. Nothing is deleted, and you can
  still edit the list yourself.

## New in v2.5

- **Threads tab:** quests, promises, debts and mysteries, added and resolved by
  the Narrator, who brings open ones back into the story.
- **Relationship notes:** each character shows how they feel about you, kept up
  to date by the Narrator.
- **Reply menu (•••):** edit a Narrator reply, branch a new story from that
  moment (the original is untouched), or copy its text.
- **Export as a book:** in Stories, tap **Book** to save a clean, readable copy
  or open it to print or save as a PDF.
- **Search:** the magnifying-glass button searches the whole story.
- **Suggested:** three ideas for what you could do next. Tap one to put it in
  the message box.
- **Story text size:** a slider in Settings, saved separately on each device.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets phones and tablets install it to the home screen |
| `sw.js` | Lets it open without a connection, and keeps it installable |
| `icons/` | App icons |

Keep these files together, and don't rename them.

## Put it on GitHub Pages

1. Sign in to GitHub and click **+** (top right) > **New repository**.
2. Name it `wayfarer`, choose **Public** (free GitHub Pages needs a public
   repository), and click **Create repository**.
3. On the new repository's page, click **uploading an existing file**.
4. Drag in everything from this folder (`index.html`, `manifest.webmanifest`,
   `sw.js`, `README.md` and the `icons` folder), then click **Commit changes**.
5. Open **Settings** > **Pages**. Under **Build and deployment**, set **Source**
   to **Deploy from a branch**, the branch to **main** and the folder to **/ (root)**,
   then click **Save**.
6. After a minute or two the page shows your address:
   `https://YOUR-USERNAME.github.io/wayfarer/`

The code is public, but it contains no stories and no keys. Anyone who finds the
address gets an empty app and has to bring their own API key.

### Updating to a new version later

Open the repository, click **Add file** > **Upload files**, drag in the new
files and commit. They replace the old ones, and your saved stories are not
affected. Installed copies pick up the new version the next time they open
while online, or straight away with **Settings > Reload Wayfarer**.

## Install it on your devices

- **iPhone and iPad:** open the address in Safari, tap **Share** >
  **Add to Home Screen**. Use it from the home screen icon, not a Safari tab:
  Safari can clear saved data from sites you haven't visited in about 7 days,
  but home screen apps are kept. The installed app also has its own storage,
  separate from Safari.
- **Android:** open it in Chrome, tap the menu > **Add to Home screen** or
  **Install app**.
- **Computer:** in Chrome or Edge, click the install icon at the right of the
  address bar.

Enter your API key once on each device (Settings).

## Moving stories between devices

In **Stories**, tap **Export all** (or **Export** for one story). On a phone this
opens the share sheet, so you can save it to Files, AirDrop it or email it. On
the other device, tap **Import** and pick the file.

- A story you don't have yet is added.
- A story you have is updated if the file is newer.
- If both devices changed it since they last matched, you choose: keep this
  device's version, use the file's, or keep both.

A **Not exported** label, and a dot on the Stories button, mark stories with
progress that hasn't been exported from this device yet.

## Staying out of search results

The page asks search engines not to list it (a `robots` "noindex" tag), so it
shouldn't turn up when people search the web. It's a request that the major
search engines honor, not a lock: anyone who has the link can still open it.
The repository's own page on github.com is separate and can still appear in
GitHub's search.

## Running it without a website

`index.html` still works opened straight from your computer, including with
local models (Ollama, LM Studio). Installing and offline use only work
from the website.
