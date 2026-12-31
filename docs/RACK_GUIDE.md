# WD Rack 2.0 — User Guide

*How the 8-slot 500-series lunchbox chainer works, how the shared power supply and slot bleed behave, when to use External Frame 1–4, and how to chain modules across the 40-plugin Werewolf Dynamics v1.0.0 suite.*

---

## 1. The one thing to understand first

**WD Rack 2.0 is an 8-slot in-process 500-series lunchbox chainer.** Load up to eight Werewolf Dynamics modules directly inside one `WD Rack` instance on a track or bus. Audio flows serially from **Slot 1 -> Slot 8** through one shared power supply, one copper bus bar, and capacitive bleed between neighboring cards — all inside a single plugin with zero shared-memory dependencies.

Because everything runs in-process inside the rack's audio callback:

- **Signal order and physical slot order are the same inside the lunchbox.** Slot 1 processes first, Slot 2 processes second, and so on through Slot 8. Moving a module left or right changes both its position in the audio chain and where it sits along the copper bus bar's voltage drop.
- **100% Track Freeze and Single-Stem Bounce safe.** Because hosted modules run inside `WD Rack` with no cross-track bridge required, DAW Track Freeze, bounce-in-place, offline renders, and single-stem exports preserve the full shared-supply sag and neighbor bleed every time (set rear `LIFE` to `OFF` whenever you want sample-exact identical repeats for null tests).
- **Constant-PDC slot bypass and solo.** Bypassing or soloing any slot keeps the rack's reported latency constant so automation and A/B comparisons never glitch or drift out of phase.
- **Sidechain and MIDI forwarding.** `WD Rack` forwards its DAW external sidechain input (`Bus 1`) and incoming MIDI events cleanly to every hosted slot that supports them (such as compressors with `Ext SC` or `WD Deck` MIDI triggers).

If you also want standalone Werewolf modules sitting on *different* DAW tracks to share a power supply and neighbor bleed across the session, `WD Rack` retains **External Frame 1–4** as an opt-in rear-panel cross-track chassis bridge (see §6).

## 2. Quick start

1. Insert **WD Rack** on any track, submix bus, or 2-Bus.
2. Click any empty bay (`Slot 1`–`Slot 8`) to load a Werewolf Dynamics module directly into the lunchbox. Audio flows left to right from Slot 1 to Slot 8.
3. Reorder slots at any time to change serial processing order and physical adjacency, or use per-slot **Bypass** and **Solo** with constant latency compensation.
4. Map up to eight front-panel **Macro 1–8** knobs to any parameters across your hosted slots for single-knob sweeps, parallel rides, or live automation.
5. Turn the **Crosstalk** knob to taste. Zero removes adjacent-slot bleed and additive mains hum. Noon is a healthy vintage lunchbox. The top third pushes capacitive bleed into obvious lo-fi overload.
6. Watch the **Shared Supply Rail** meter breathe while the mix plays.

## 3. What the chassis shares

Four physical mechanisms, all derived from the same declared per-module current draws — there are no per-slot faders to manage.

**The shared supply rail.** Every module declares how much current it pulls at idle and under program. Loud moments on hungry modules drag one shared rail down for everyone in the rack, and each module's own circuitry decides how it reacts — sag makes tube stages grab a little sooner, drops a compressor's knee, or slows a tape motor. It is the *hits* that dip the rail: a rack full of idle gear barely loads the supply (it holds its quiescent current by spec), but transient program current above idle pulls the rail down on every hit and lets it recover in the gaps — that breathing is the sound. The rail meter on the rack's face shows it live: `1.000` is a rested supply. The **PSU Sag** knob scales the depth: `×1` is the honest measured supply, below is stiff modern regulation, `×8` is a dying transformer — and past `×8` the supply stops holding any line at all, up to a `×32` stop where every hit browns the whole rack out. A starving supply loses gain, not just headroom: every module's output level rides the rail (`−3 dB` at half rail, `−12 dB` at the `×32` floor), so when a heavy stage slams the chassis, every other slot audibly gives way. Sag is its own axis — the Crosstalk knob does not scale it (zero Crosstalk removes adjacent-slot bleed and additive mains hum on in-rack slots while leaving PSU Sag, PSU Ripple rail modulation — set Ripple to `0` to remove — and Bus Bar active; on External Frame 1–4 cross-track bridges, zero Crosstalk turns off the shared chassis physics while rack PWR, Δ, and PSU Δ still reach attached modules).

**Slot bleed.** Inside the lunchbox, each slot handoff adds high-passed capacitive left/right crosstalk across the backplane; on **External Frame 1–4** cross-track bridges, adjacent cards also couple capacitively so each module hears a bright, high-passed sliver of its immediate neighbors — edge and air, never bass. The **Crosstalk** knob spans a believable `−100` to `−45 dB` aggregate across its lower two-thirds, then sprints to obvious lo-fi. **Chassis Character** picks the flavor: **Console** is polite (only the highest frequencies couple, stiffer supply), **Broadcast** is a 1950s transmitter rack (bleed reaches further down, supply sags deeper).

**Rectifier ripple.** The chassis caps only charge at the mains peaks, so a working rack's rail wobbles at twice mains — `120 Hz` on a `60 Hz` wall, `100 Hz` on `50 Hz` — and a trace of hum leaks into every powered module, more the harder its neighbors pull. `×1` is the honest cap bank (hum down around `−70 dBFS` under load), `0` is perfect modern filtering, high is a bank of dried-out cans.

**The bus bar.** The supply enters at Slot 1 and everyone's current flows along one copper strip, so the far end of the chassis sees a slightly starved rail when the rack is working. `×1` is honest copper (a few percent at the far end of a full chassis), `0` is star wiring — position stops mattering — and high is a corroded strip that genuinely starves the last slots.

## 4. Slot order, Macros, and Sidechain / MIDI routing

Inside the 8-slot lunchbox, slot order defines both **signal flow** and **physical adjacency**:

- **Serial audio flow (`Slot 1 -> Slot 8`):** Each active slot feeds the next. Bypassing a slot routes audio cleanly around it while preserving constant PDC.
- **Slot handoff bleed:** Each active slot handoff applies high-passed L/R capacitive crosstalk scaled by **Crosstalk** (true two-neighbor card-to-card bleed applies on **External Frame 1–4** cross-track bridges, §6).
- **Power inlet proximity:** With **Bus Bar** above zero, Slot 1 gets the stiffest rail and the last occupied slot starves first. Parking a tube EQ, tape stage, or vari-mu at the end of the chain gives it the deepest sag character.
- **Macro 1–8:** Assign any hosted slot parameter to `Macro 1–8` with two-way sync. Macros automate cleanly as native host parameters on the `WD Rack` track.
- **External Sidechain (`Bus 1`) & MIDI:** Feed a key track into `WD Rack`'s DAW sidechain bus (`Bus 1`) and enable `Ext SC` on any hosted compressor, ducker, or spacer inside the rack. Incoming MIDI on the rack track forwards directly to MIDI-capable hosted slots (such as `WD Deck`).

## 5. Offline bounces, Track Freeze, and External Frame state lamps

- **In-process lunchbox (`Slots 1–8`):** Everything runs self-contained inside `WD Rack` with no cross-track bridge required, so Track Freeze, bounce-in-place, and single-stem offline renders stay completely freeze-safe (flip rear `LIFE` to `OFF` when you want sample-exact repeatable renders).
- **Opt-in External Frame (`LIVE` / `TAPE` / `IDLE`):** When you also bridge standalone plugins on *other* tracks via the rear-panel External Frame (§6), each bridged external slot shows a state lamp keyed to the **host timeline** (never the wall clock):
  - **LIVE** — that external module is rendering right now in this pass.
  - **TAPE** — the external track is frozen or not rendering during a single-track bounce, so its supply contribution replays from the last played pass.
  - **IDLE** — powered but transport-stopped; only its idle draw loads the rail.

## 6. External Frame 1–4: opt-in cross-track chassis bridge

In `v1.0.0`, **External Frame** is an opt-in rear-panel feature on `WD Rack` (`In-Rack Only` / `0` by default, selectable to `Frame 1`–`4`), while standalone rack-capable modules default to `Frame 1` (with `OFF` available on their rear panel to detach). Reach for External Frame when you want standalone Werewolf modules sitting on **separate DAW tracks** to share a power supply and neighbor bleed across the session:

1. Flip to the rear panel of `WD Rack` and choose **External Frame 1–4**.
2. On the rear panel of each standalone module you want on that chassis, confirm its **Chassis Frame** matches the chosen number (`1`–`4`, defaulting to `Frame 1`), or set any module you want isolated to `OFF`.
3. Use separate frames (`1`–`4`) to keep distinct rigs isolated — for example, a Console frame for mix-bus gear and a Broadcast frame for drum room tracks, or to isolate two open projects.

A standalone module set to `OFF` (or dialed to a frame with no rack attached) runs completely standalone with zero shared-memory overhead. Setting **Crosstalk** to zero on the rack turns off the shared chassis physics on attached External Frame modules (rack PWR, Δ, and PSU Δ still reach them; set a module's Chassis Frame to `OFF` or the rack to `In-Rack Only` to detach fully).

## 7. Chaining order: using the 40-plugin v1.0.0 suite in series

*For a full start-to-finish studio template — gain staging, 8-bus desk layout, virtual-synth front ends, guitar/drum/vocal bus recipes, and 2-bus routing — see [docs/CONSOLE_WORKFLOW_GUIDE.md](CONSOLE_WORKFLOW_GUIDE.md).*

Whether you load modules inside `WD Rack 2.0` (`Slot 1 -> Slot 8`) or as separate DAW inserts, hardware-honest signal order makes every stage work less hard:

- **Front end first.** Start virtual instruments, DI tracks, or dry stems with **WD Outboard** (converter line stage) and **WD Pre** (seven-law preamp) so every EQ and compressor downstream reacts to real transformer and tube harmonics.
- **Cleanup and resonance before compression.** Cut rumble (**WD XQ** HPF) and tame harsh mic rings (**WD Damper**) or vocal sibilance (**WD Snakecharmer**) before compressing so unwanted resonances do not trigger gain reduction.
- **Transient shaping and serial dynamics ("fast catch into slow ride").** Shape shell attack or room ring with **WD Transient** first, then pair a fast peak catcher (**WD FET** or **WD Duress**, `2–3 dB`) into a slow musical rider (**WD Opto**, **WD 1B**, or **WD Mu**, `3–4 dB`). **WD Clamp** also packages three compressor slots on one shared supply.
- **Musical EQ and air after compression.** Broad passive boosts (**WD Tec**), silky top-end air (**WD Airframe**), console shelves (**WD XQ**), mastering shaping (**WD MasterQ**), or top-end sheen (**WD AX** / **WD 361**) open the track cleanly once dynamics are settled.
- **Upward density, bus glue, and tape late.** On submixes and the 2-Bus, **WD VCA** or **WD T-Bar** delivers glue, **WD Loudness** adds upward density ahead of limiting, **WD Span** refines stereo width, and **WD Tape** acts as the final print stage.
- **Time, space, and modulation.** Patch **WD Plate**, **WD Echo**, **WD Spring**, **WD Brigade**, **WD Dimension**, **WD Reel**, and **WD Deck** on aux sends (or directly inside a dedicated FX `WD Rack` bay) so spaces glue together cleanly.
- **Cross-track pocket and chain verification.** Use **WD Berth** and **WD Horse Girl** to carve frequency pockets between competing tracks (using standard DAW `Ext SC` for self-contained Track-Freeze safety, or live link buses), and wrap any chain with **WD Delta Send** + **WD Delta Return** for sample-exact, loudness-matched A/B and difference monitoring.

Three worked `WD Rack 2.0` lunchbox chains:

**Lead vocal lunchbox:** `Slot 1` **WD Pre** (Class-A British Console, light iron) -> `Slot 2` **WD Snakecharmer** (clean sibilance ride) -> `Slot 3` **WD FET** (`2–3 dB` fast catch) -> `Slot 4` **WD 1B** or **WD Opto** (`3–4 dB` smooth ride) -> `Slot 5` **WD Airframe** (open `20 kHz` air).

**Drum bus lunchbox:** `Slot 1` **WD Transient** (subtle attack snap) -> `Slot 2` **WD VCA** (`Tilt Bus`, `2–3 dB` glue) -> `Slot 3` **WD Tec** (`60 Hz` weight + `10 kHz` air) -> `Slot 4` **WD Tape** (`15 ips` print).

**Mix bus lunchbox:** `Slot 1` **WD VCA** (`Console Bus`, `1–2 dB`) or **WD T-Bar** -> `Slot 2` **WD MasterQ** (`Mono Below` + gentle tilt) -> `Slot 3` **WD Loudness** (`25–40%` upward density) -> `Slot 4` **WD Tape** (`30 ips` print) -> `Slot 5` **WD Outboard** (`Soft-Clip AD`, `0.5–1 dB` peak shave).

## 8. Practical notes

- **Minimizing chassis physics.** On in-rack slots, setting **Crosstalk** to zero removes adjacent-slot bleed and additive mains hum while keeping serial audio chaining (`Slot 1 -> Slot 8`) active; **PSU Sag** (minimum `×0.5`), **PSU Ripple** (defaults to `0`, set `0` to remove rail modulation), and **Bus Bar** (`×0` for star wiring) remain independent controls on the shared supply rail. On **External Frame 1–4** cross-track bridges, zero Crosstalk turns off the shared chassis physics while rack PWR, Δ, and PSU Δ still reach attached modules (use `In-Rack Only` or module `OFF` to detach fully).
- **Defaults are hardware baselines.** `×1` on Sag and Bus Bar represents the measured hardware values, not "off" (PSU Ripple defaults to `0`). Turning any of them higher pushes beyond normal studio behavior: `×1` gives calibrated hardware response, mid-travel adds musical exaggeration, and the maximum settings serve as deliberate special effects.
- **CPU and latency.** The lunchbox rail and bleed math adds negligible overhead; CPU and reported latency come from the modules you load inside `Slots 1–8`, with constant PDC maintained across slot bypass and solo.
- **Resizable Native UI.** Drag the window corner or use the header zoom menu to scale the faceplate cleanly at any DPI.

*Questions this guide doesn't answer belong in the issue tracker — module deep-dives live in the per-module design notes.*
