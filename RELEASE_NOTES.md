# Release Notes

Version v0.5.5 — December 29, 2026

## Skill names

- Skills that share a name now say which one they are. Sigil of Fire hits show as "Flame Blast (Sigil of Fire)" instead of the same "Flame Blast" as the engineer's flamethrower skill.
- Warrior bursts show their adrenaline level, and elementalist skills that change with attunement show which one was used.

Version v0.5.4 — December 24, 2026

## Fight stats

- Cleanses and boon strips done by pets, spirits and other minions now count for the player who owns them, the same as Elite Insights 3.32 and later. Druids and other classes with minions show higher cleanse and strip numbers, and their squad ranks and support score move with them.
- On the map, enemy players now get a recent-casts lane like your squad. It fills in on logs recorded with arcdps from May 2026 onward; older logs don't record enemy casts.
- Fights are now read with axilog 1.28, which brings the stat fixes from its last twelve releases.

Version v0.5.3 — December 2, 2026

## Signed Windows installer

- The Windows installer is now code signed, so SmartScreen should stop warning you when you install or update AxiPulse.

## QoL Improvements

- Boon and condition icons are redrawn from the new class icon set, so they look consistent everywhere they appear: the movement tiles, the timeline boon lane, the boon state panel and the damage and defense skill rows.

Version v0.5.2 — November 2, 2026

## Squad counts

- Squad members who were in the squad but never fought (no hits, no casts, never entered combat) no longer count toward the squad. Squad sizes now match Elite Insights, and squad-wide boon generation is averaged over the people who were actually there.
- Allies on the newest arcdps build no longer show up as enemies, and squad members that arcdps tags with a bogus team no longer get filed as enemies either.

## Movement Replay

- Positions are more accurate. A player who is downed or standing still now stays put between position samples instead of drifting, so markers and distance-to-tag line up better with what happened.

## QoL Improvements

- More skills show their real name instead of a bare id.
- On the Glass surface, dropdown menus are now solid so you can actually read them, and the loading spinner is a new three-bar loader.

Version v0.5.1 — October 6, 2026

## Fixes

- If access is revoked and AxiPulse can't save that to disk, it now restarts straight into the block screen, so nothing keeps running behind it. Before, the block screen covered an app that was still running.
- The portable Windows build now restarts itself correctly after an access change. It used to restart the temporary copy it unpacks instead of the `.exe` you ran.
- Fixed a crash in Movement Replay when a fight loaded, and in the timeline when a lane went from no data to data.

Version v0.5.0 — October 5, 2026

## Access check

AxiPulse now checks a public access list when it starts and every few hours. Access to the Axi apps can be revoked for accounts, guilds or Discord servers that violate the terms of use, and a revoked install shows a block screen instead of the app.

The list is downloaded from `config.axi.link` and holds only one-way hashes. AxiPulse checks the account and guild that recorded each log (never other players) against it on your device and never sends them anywhere.

If the list can't be reached, AxiPulse keeps working as before. The README has a new **Access** section that spells out exactly what is checked and how to appeal.

Version v0.4.0 — October 1, 2026

## Pick how AxiPulse looks

Settings has a new **Surface** control beside the accent picker, with three choices. **Axi** is the look AxiPulse shipped in 0.3.0 — flat and outlined, square corners, hard offset blocks instead of blurred shadows — and it stays the default, so nothing changes unless you go looking. **Flat** keeps those shapes but rounds the corners and uses real shadows. **Glass** makes panels translucent, with depth and blur behind them.

Your choice sticks between launches, and switching it repaints everything at once — panels, buttons, the title bar, the charts.

## Fixes

- The Boon Performance chart kept the colours of whichever surface was active when it first drew. It now repaints with the rest of the app when you switch surfaces.
- The window controls sit on the title bar strip at full height instead of hanging off the status group, where they came out short and misaligned.
- On Flat and Glass the window's rounded corners are now actually round; the page used to paint square corners over them.
- Recessed areas are filled with the surface's own recess colour rather than the page colour, so wells read as wells on all three.

Version v0.3.0 — September 24, 2026

## AxiPulse has a new look
The whole app has been redrawn in axi-design, the visual language shared across the Axi apps. It is flat and outlined: square corners, hard offset blocks instead of blurred shadows, and colours used at full strength or not at all. Panels sit on the page as outlined blocks and lift toward you when you point at something you can click.

Nothing about what the app *does* has changed. Every screen holds the same numbers in the same places — the Pulse overview, the timeline, the maps, history, settings. This is a reskin, not a rebuild.

## Pick your accent colour
Settings has an accent picker with eleven colours in it. The one you choose repaints the app's chrome — buttons, highlights, the selected row in history, the active tab — and it sticks between launches.

Profession and chart colours are deliberately left alone. A Guardian is still Guardian blue whatever accent you pick, because those are the game's colours and recolouring them would make the charts lie.

## Charts read as length, not brightness
Bars and meters now show a quantity by how long they are rather than how bright they are. Faint used to mean "a little" and saturated meant "a lot", which is hard to judge by eye and harder still if you don't see colour the way the designer did. Length you can just compare.

## Reduced motion is respected
If your system is set to reduce motion, AxiPulse now honours it everywhere — spinners rest, the map pulse holds still, and panels stop sliding on hover. The indicators stay on screen and stay readable; they just stop moving.

## Smaller things
- No more downloaded webfonts. Text uses the fonts already on your machine, so the first frame after launch no longer reflows.
- Statistics line up in columns properly, because digits are now drawn at a fixed width.
- Tooltips on the maps and charts no longer get clipped by the panel they live in.

Version v0.2.1 — August 23, 2026

## Half your squad could show up as the enemy
On some fights the squad got cut clean in half: part of it stayed on your side, the rest were drawn as hostiles, and the enemy zerg you were actually fighting vanished from the report entirely. The giveaway was the enemy suddenly being labelled the wrong team colour.

The parser decided who was on your side from the *last* team it saw you on — and when you zone out of a map at the end of a fight, the game stamps you onto a couple of other teams on the way out. Whichever one landed last became "your team" for the whole log. It now uses the first one, which is the team you actually fought on.

Whether it hit a given log came down to whether a map transition happened to land inside the recording, so it broke some fights and left others fine. New logs are correct; anything you already have needs re-opening to pick up the fix.

## Elite specs show their real names again
The v0.2.0 note said a handful of specs would read as their base profession until the parser's spec catalog caught up. It has. Antiquary, Galeshot and Conduit are named now, so they stop showing up as Thief, Ranger and Revenant in the composition panel and the roster.

On the test log this was seven players across both teams reading as the wrong class. The parser now names every spec Elite Insights does — there is no remaining gap.

Version v0.2.0 — August 19, 2026

## Elite Insights is gone — logs parse inside the app now
AxiPulse used to download a ~90 MB Elite Insights bundle, need .NET 8 installed, and hand every log off to it as a separate program. All of that is gone. The parser now ships inside AxiPulse itself, so there's no download, no install step, no runtime to keep current, and nothing written to disk between the log and the screen. A dropped log renders in about a second.

Nothing is uploaded anywhere — that hasn't changed.

## Things that disappeared with it
- The .NET check and the modal that nagged you to install it.
- The Elite Insights install/update sections in Settings, and the EI and .NET steps in the Troubleshooter.
- The parse progress bar. There isn't enough parsing left to have progress.

NOTE: a handful of elite specs will show as the base profession (e.g. a Harbinger reading as Necromancer) until the new parser's spec catalog catches up. It affects specs it doesn't recognize yet, not your numbers.

Version v0.1.19 — June 21, 2026

## New app icon
AxiPulse has a new duotone **pulse** mark, part of a suite-wide icon refresh. Updated installer/taskbar icon and in-app logo. No functional changes in this release.

Version v0.1.18 — May 3, 2026

## Fixes

- Fixed a rare rendering glitch where the big gradient damage/healing number on the Pulse overview would paint as a solid colored block instead of text. Mostly happened on the first frame of a fight loading.

Version v0.1.17 — April 27, 2026

## Follow toggle now sticks between fights

The Map view's **Follow** button used to reset every time you switched to a different fight in history. Now it stays on. Toggle it once, page through your history, and the view keeps re-centering on you in each fight. Dragging the map still turns it off, and it resets when you restart the app.

## QoL Improvements

- Stat cards on dashboards no longer glow on hover unless they're actually clickable. Less visual noise on cards that were never meant to do anything.

Version v0.1.16 — April 26, 2026

## What's New modal

Pops up automatically when you launch a new version for the first time and tells you what changed. If you skip a few versions in a row, it now shows you the notes for every release in between, newest first — so an upgrade from v0.1.10 straight to v0.1.16 doesn't quietly hide five releases worth of changes.

You can also pull it up any time from Settings → About → "What's New" if you want to revisit the current release's notes.

## QoL Improvements

- Notes load from the live GitHub release first, with the bundled `RELEASE_NOTES.md` as an offline fallback, so post-release edits to the notes propagate automatically.
- Escape and clicking outside the modal both close it.
- Links in release notes open in your system browser.

Version v0.1.15 — April 26, 2026

## Boon Performance breakdown (Pulse → Boons)

New per-fight chart at the bottom of the Boons tab. The solid line is your own boon generation across the fight (in your profession color), with one dashed line per party member showing the stacks they actually had at each moment. Toggle between Stab and Might — defaults to Stab.

The left axis tracks your output (auto-scaled). The right axis is the 0–25 stack scale for the dashed party lines, so you can see at a glance whether your group is sitting at 25 stacks or barely covered.

Three overlays you can flip on/off in the header:
- **Party Damage** — red heatmap behind the chart, darker where your party took more damage.
- **Deaths** — skull icon on a member's line at the moment they died.
- **Distance** — pin icon when a party member averaged more than 600 units from the commander in that bucket.

Hovering any bucket pops a tooltip listing each member with their current stacks, distance, and a death indicator if relevant.

NOTE: When Elite Insights doesn't emit per-source state data for a fight, your generation line falls back to a flat estimate based on total generation across the fight rather than going to zero.

## QoL Improvements

- "Parse Random Log" in Settings now jumps to the Pulse tab the moment you click it, instead of waiting for parsing to finish.
