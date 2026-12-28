# Sati 1.2

A personal meditation timer, Theravāda practice library and haiku journal. Sati runs at a domain root or under a GitHub Pages repository path. It needs no build or Sati account.

## Update from 1.0 or 1.1

1. In the existing app, choose **Settings → Backup and restore → Download backup**. Keep the JSON file private.
2. Replace the Sati site files at the same GitHub Pages address with the extracted contents of this ZIP. Include the entire new `audio` folder. The former `cue-00.mp3` through `cue-17.mp3` files are no longer needed. Leave browser storage intact.
3. Open your usual site while online. Let it download the update, close every Sati window including the installed app, then reopen it. Check for four practices under **Meditate**. If the old version appears, refresh while online, check **Settings** for the update message and close all windows once more.
4. Sati reads your existing history, haiku, settings, presets and bookmarks in the same browser at the same address. History keeps the original practice names. If your last timer used a removed practice, it opens with mindfulness of breathing and keeps your other settings. Open an affected preset to choose its replacement practice once.
5. When moving devices or addresses, restore a backup in Sati 1.2. A 1.0 backup without a journal preserves the writing already on the device. Backups made by 1.1 and 1.2 include writing and revisions, and replace the destination journal on confirmation.

## The four practices

Open **Meditate** and choose a practice to read its guide, then select **Set up meditation**. You can also read the guide straight from **Session settings**. Calm (samatha) and insight (vipassanā) develop together. Each day brings a suggested practice and a short reflection. The four practices rotate over four days, with 28 reflections in all.

- **Mindfulness of breathing (Ānāpānasati)** follows Ajahn Sona’s *Meditations on Breath & Loving-Kindness*, PDF pp. 3–10. Stay at the point of contact and know each breath from beginning to end.
- **Loving-kindness (Mettā)** draws on the same booklet, PDF pp. 12–25. Start where kindness comes naturally and let it reach all living beings.
- **Walking meditation (Caṅkama)** follows [Wat Pa Tam Wua’s walking guide](https://www.wattamwua.com/blog/theravada-walking-meditation/). Keep one focus as you walk, stop, turn and begin again.
- **Satipaṭṭhāna** draws on the introduction and chapters I–II of Bhikkhu Anālayo’s *Satipaṭṭhāna Meditation: A Practice Guide*, PDF pp. 1–41. Whole-body awareness supports seven contemplations across four foundations. The body includes anatomy, elements and death. Feelings and mind each form one contemplation. Dhammas include the hindrances and the factors of awakening.

The guides and prompts are short adaptations written for Sati. Under **Settings → Practice sources** you can find the references. The two source PDFs are not bundled. All four guides work offline.

## Write a haiku

Open **Mindfulness → Haiku**. Bookmark the site address ending in `/#haiku` for quick access or look for the journal shortcut on supported launchers.

- **Capture fragment** saves a few words or an observation. Open the fragment and choose **Start haiku** to make a draft with a copy of the text and details. The fragment stays in your journal.
- **Write haiku** opens three lines. Press Enter to advance a line, or paste three lines into the empty first line. Use as many lines as the poem needs. The optional counter estimates English syllables and can be wrong. There is no required count.
- **Details & notes** holds the location, weather, season and inspiration. You supply any place information yourself. **Season words** offers Japanese kigo and prairie observations. Within the editor, tap a word to append it to the last line you selected.
- **Writing guide** has an original example and short exercises on observation, the cut, juxtaposition, seasonal associations, rhythm and revision.
- The app saves as you write. **Done** closes your entry. **Mark complete** moves a poem from Drafts to Completed. **Reopen draft** lets you change its status again. Poetry is kept separate from meditation durations and streaks.
- **Versions** keeps prior work as you reopen and revise. Use **Save version** before trying an alternative or **Copy to new draft** to work on a separate poem. When you restore a version, Sati keeps the newer writing in the history too.
- The journal lists newest creations first. Use the bookmark on a poem or fragment to favourite it. Search across your writing, details and notes. Combine status, season and favourite filters.
- **Export image** previews Willow, Paper and Night layouts. **Download PNG** saves a copy of the poem without your details, notes or revisions. On phones that support it, you can also press and hold the preview to save it.

## Put it on GitHub Pages

1. Extract the ZIP. Use a dedicated repository or a new folder within one. Keep your personal backup files out of the repository.
2. Upload the extracted files and the complete `assets` and `audio` folders together. Place `index.html` at the top of the folder you plan to publish. Use the extracted contents. Include `.nojekyll` when possible.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select the branch with the files, typically `main`, then the corresponding folder, either `/(root)` or `/docs`. Save.
4. Open the resulting HTTPS address. For a project site, this is usually `https://USERNAME.github.io/REPOSITORY/`. The app can be publicly visible. Sati keeps practice records and settings in the browser. Anyone with access to that browser profile can view the history.
5. In **Settings**, wait for **Ready offline**. The first visit downloads the app, fonts, artwork, bell and 12 spoken prompts. Outside reading links require a connection.
6. Open the URL in Chrome on Android. Use **Add to Home screen** and select **Install** when offered. On iPhone, open in Safari and use **Share → Add to Home Screen**. Launch the installed app while online once and check **Ready offline** again.

Opening the HTML file directly from a folder will not run the full app. For a local desktop test, run `python3 -m http.server 8080 --bind 127.0.0.1` inside the extracted folder. Visit `http://127.0.0.1:8080/` on that computer.

## First sit

- **Today → Begin practice** starts a ten-minute breathing meditation on first use. The regular suggestion changes each local day, starting with the first day you used Sati. The duration, screen and sounds follow your last formal session.
- **Customize** lets you choose a practice, open its written guide, set whole minutes or choose Open, and preview the bell and voice. Select an interval shorter than the session. Choose how often to hear the three prompts for that practice. They repeat in order. The first cue falls within the session. Sati moves prompts away from bells.
- **Meditate** has all four guides, your most recent setup and named presets. Reuse a name to replace an existing preset after confirming.
- **Display** changes the view during a sit. Timer counts up in Open mode. Progress shows a repeating one-minute ring in Open mode. Ensō keeps a still circle. Blank hides the controls after a few seconds. Tap to reveal them.
- Keep Sati in front and turn up media volume. Screen wake is requested when supported. Device locking, other apps and power saving can suspend audio or delay bells. Elapsed time continues while running. Sati skips missed intermediate sounds when it resumes.
- Paused time is excluded. Timed sessions save automatically when finished. To end early or complete an open sit, choose **Finish → Finish and save**. Discard leaves the log unchanged. A reload in the same tab can recover an interrupted session if the browser retained its session data.
- **Mindfulness** includes nine short exercises, eight gāthās and bookmarked reflections. Completed short exercises count as practice. Reading a verse or reflection alone does not add time.
- **History** groups sessions by the local date when they started. The week begins Monday. A streak counts distinct consecutive days ending today, or yesterday if you have not sat yet today. One day with several sessions counts once.

## Daily reminder

Choose the bell on Today and pick a local time. Download the calendar file and **import it** into a calendar that supports recurring events. Check the alert after importing. This is a daily ten-minute event with an alert at its start. Change or remove it in the calendar. Importing multiple copies can create duplicates. If the calendar does not handle ICS files or alerts, create a repeating alarm in the phone’s Clock app with the same time and select all seven days. You can use the phone alarm without creating any account.

## Back up before moving

**Settings → Backup and restore → Download backup** saves history, presets, saved reflections, the full haiku journal and settings in a readable JSON file. Keep it private. Moving between browsers, installations, addresses or devices can give you a separate history. Use **Choose backup to restore** at the destination, check the counts, then confirm replacement. A 1.1 or 1.2 restore replaces the current data in that location. The app does not synchronize across devices. Restoring the saved reminder time does not install a calendar event or alarm.

## Files and later changes

- `app.js` handles screens, controls, audio, reminders and local storage.
- `core.js` holds the schedule, clock, date calculations and backup validation.
- `haiku.js`, `haiku-art.js`, `poetry.js` and `haiku.css` provide writing, revision history, reference materials and PNG export.
- `content.js` contains guides, original reflections, gāthās, transcripts and source references.
- `icons.js`, `sati.css`, `assets/` and `audio/` supply the interface, artwork, fonts and audio.
- `manifest.webmanifest` and `sw.js` provide installation metadata and offline access. If you change files, revise the cache version in `sw.js` and list any new offline assets there. Publish the files together, then close all Sati windows and reopen online.

The spoken prompts and bell were generated with AI for Sati and edited for playback. The still life and willow illustration were generated for Sati. Lora and DM Sans are bundled with their SIL Open Font License files. The daily reflections, exercises and gāthās are original writing.

[GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Android alarm instructions](https://support.google.com/clock/answer/2840926?hl=en) · [Browser screen wake limitations](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)

