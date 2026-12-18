# Wayfarer v2.3.1

Open-world interactive storytelling with an AI Narrator. Everything runs in your
browser: stories are saved on each device, and messages go straight from your
browser to the AI provider you choose. There is no server and no database.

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
while online.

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

## Visit notifications

Each time Wayfarer is opened from the website, it sends a push notification
saying which kind of device opened it (for example "iPhone, installed app").

1. Install the free **ntfy** app (App Store or Google Play), or open
   https://ntfy.sh/app in a browser.
2. Tap **+** (Subscribe to topic) and enter this topic:
   `wayfarer-l3zx5v4lmylt70`
3. On each of your own devices, open Wayfarer > **Settings** and tick
   **This is my device**, so only other people's visits notify you.

The topic name is in the public code. Anyone who reads the code could see the
notifications or send fake ones, so it's random and hard to guess. To change it
or turn notifications off, edit `NOTIFY_TOPIC` near the top of the script in
`index.html` (use `''` to turn them off).

Notifications don't say who opened the site. They only say what kind of device
it was. The ntfy service sees the visitor's internet address, as any website
they connect to would.

## Running it without a website

`index.html` still works opened straight from your computer, including with
local models (Ollama, LM Studio). Installing, offline use and visit
notifications only work from the website.
