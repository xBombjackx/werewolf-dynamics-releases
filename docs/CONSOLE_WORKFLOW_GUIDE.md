# Making Your DAW Feel Like a Console — Studio Workflow & Routing Guide

*How to organize tracks, gain-stage at `0 VU`, order your inserts, build analog submix buses, and route compressors, sidechains, and sends across the Werewolf Dynamics suite. For outboard chassis physics and rack slot order, see [docs/RACK_GUIDE.md](RACK_GUIDE.md). For per-plugin modes and sonic notes, see [docs/PLUGIN_CHARACTER_GUIDE.md](PLUGIN_CHARACTER_GUIDE.md).*

---

## Why an In-the-Box Mix Feels Flat (and What a Console Actually Does)

A modern DAW gives you infinite headroom, 200 independent tracks, and no electrical rules. That freedom is also why in-the-box mixes often sound like separate audio files stacked on top of each other instead of one record:

- **Tracks come in way too hot.** Virtual synths and normalized sample packs hit `-3` to `0 dBFS` straight out of the gate. Patch an analog preamp, tape stage, or opto compressor onto a signal that hot and you slam the input transformer 15 dB past its sweet spot before you touch a knob.
- **Every channel is an island.** On a real desk, every channel runs through the same family of preamps, summing resistors, and shared power rails. When the kick and bass hit together, the bus supply breathes.
- **Everything goes straight to the master.** Skipping submix buses means you have no drum glue, no guitar pocket, and no easy way to ride the whole vocal stack or FX returns as a single fader.
- **Twenty different reverbs fight each other.** Real studios have three or four dedicated send spaces (a plate, a tape echo, a spring tank, a doubler) that multiple tracks share, which puts the whole band in the same room.

This guide gives you a repeatable desk template and signal-flow playbook so your DAW behaves like a wired recording room from track 1 to the final print.

---

## 1. Step Zero: Gain Staging & Calibration (`-18 dBFS = 0 VU`)

Every Werewolf Dynamics module is calibrated to the same studio reference:

- **`-18 dBFS RMS = 0 VU`**
- **`0 dBFS digital peak = +18 dBu`**

At `0 VU`, preamps sit right where their iron starts to thicken without turning fuzzy, compressors track smoothly in the middle of their threshold range, and tape machines round transients without dulling the top end.

### The 60-Second Session Prep

1. **Trim before you mix.** Before loading EQs or compressors, pull down loud stems and virtual instrument outputs using clip gain (or the input trim on **WD Summer Channel**, **WD Pre**, or **WD Strip**).
2. **Check with WD VU.** Drop **WD VU** on a track or submix bus. Aim for steady body elements (vocals, bass, rhythm guitars, pads) to hover around **`0 VU`** (`-18 dBFS RMS`). Percussive hits (kick, snare, claps) move faster than a VU needle, so let their peaks land around **`-10` to `-6 dBFS`** on your DAW peak meter.
3. **Stay honest about loudness.** Louder almost always fools your ear into thinking a chain sounds better. Whenever you are auditioning a new vocal, drum, or 2-Bus chain, wrap it with **WD Delta Send** in the first slot and **WD Delta Return** in the last slot:
   - Turn on **`Match`** on **WD Delta Return** to loudness-match your wet chain against the dry input automatically.
   - Flip **`Delta`** on to hear *only* the difference your chain is creating — saturation harmonics, transient shave, or EQ shifts — completely sample-aligned across any plugin latency.

---

## 2. Session Architecture: Organizing Your DAW Like a Large-Format Desk

Stop routing every track straight to the Stereo Out. Build eight submix buses in your template and treat them like the eight group faders on a hardware console.

```text
  INDIVIDUAL TRACKS                  SUBMIX BUSES (Groups 1-7)            MIX BUS (Group 8)
  =================                  =========================            =================
  Kick, Snare, Toms, OH, Rooms  ---> [ Group 1: DRUMS        ] ---+
  Bass DI, Bass Grit, Sub       ---> [ Group 2: BASS         ] ---+
  Rhythm L/R, Leads, Acoustic   ---> [ Group 3: GUITARS      ] ---+
  Keys, Synths, Pads, Samplers  ---> [ Group 4: KEYS/SYNTHS  ] ---+---> [ Group 8: 2-BUS ] ---> Out
  Lead Vox, Lead Doubles        ---> [ Group 5: LEAD VOCAL   ] ---+
  BGVs, Horns, Strings          ---> [ Group 6: BGV / ORCH   ] ---+
  Aux 1-4 (Plate/Echo/Spring)   ---> [ Group 7: FX RETURNS   ] ---+
```

### The 8-Group Desk Template

| Group | Bus Name | What Feeds It | Suggested Desk Bank |
| --- | --- | --- | --- |
| **Group 1** | **Drum Bus** | Kick, snare, toms, hi-hat, overheads, rooms, parallel drum crush | `WD-A US STEEL` (fast punch) |
| **Group 2** | **Bass Bus** | Bass DI, dirty bass split, synth sub | `WD-N BRIT IRON` (thick low-mid weight) |
| **Group 3** | **Guitar Bus** | Rhythm L/R, solos, acoustic guitars | `WD-N BRIT IRON` (midrange authority) |
| **Group 4** | **Keys & Synths** | Electric piano, organ, polysynths, pads, arps | `WD-T TUBE CONSOLE` or `WD-S BIG CLEAN` |
| **Group 5** | **Lead Vocal** | Main vocal, lead doubles, vocal throws | `WD-N BRIT IRON` or `WD-G GERMAN BROADCAST` |
| **Group 6** | **BGVs / Horns** | Harmonies, gang vocals, brass, strings | `WD-T TUBE CONSOLE` (bloom and glue) |
| **Group 7** | **FX Returns** | Shared Plate, Tape Echo, Spring, Doubler auxes | `WD-T TUBE CONSOLE` or `WD-S BIG CLEAN` |
| **Group 8** | **2-Bus / Master** | Groups 1–7 land here | `WD-S BIG CLEAN` (modern) or `WD-N BRIT IRON` (warm) |

### Three Ways to Put Console Iron on Your Tracks

1. **WD Summer Channel (tracks) + WD Summer (bus):** The pure console summing workflow. Put **WD Summer Channel** on your tracks and **WD Summer** on the matching bus (`Group 1..8`). Changing the desk bank on **WD Summer** (`WD-N BRIT IRON`, `WD-S BIG CLEAN`, `WD-A US STEEL`, `WD-T TUBE CONSOLE`, or `WD-G GERMAN BROADCAST`) syncs every **WD Summer Channel** in that group, and `Group Power` / `Group Delta` let you A/B the whole desk at once.
   - **What `CROWD` does:** A real console bus does not sum channels cleanly in isolation. When kick, snare, bass, and guitars all fire together on a chorus downbeat, the active channels pull against the same group supply rail. `CROWD` scales bus saturation and rail sag with how many channels are actively driving the group.
   - **Automatic channel spread:** **WD Summer Channel** hashes your DAW track name automatically so Channel 1 ("Kick") and Channel 2 ("Snare") get slightly different component tolerances without you touching a knob.
2. **WD Strip (tracks, with `Console Out` on) + WD Summer (bus):** If you want a complete fixed-latency channel strip (Preamp, Desk EQ, Compressor, Output Clipper, and internal supply rail) in one window, load **WD Strip** on your tracks and engage its rear-panel **`Console Out`** assigned to the matching `Group 1..8`.
   - **Default L/R match — open up stereo tracks with `Pair Drift` and `Unit 1..8`:** Out of the box (`Unit 1`, `Pair Drift` at `0%`), Left and Right channels are calibrated to match so center elements never pull to one side. Once your balance is set, flip to the rear panel and turn up **`Pair Drift`** on stereo tracks, overheads, keyboards, or buses to differentiate Left and Right component tolerances—or stagger **`Unit 1..8`** across neighboring tracks and dual-mono L/R pairs (for example, Kick = `Unit 1`, Snare = `Unit 2`, Left Guitar = `Unit 3`, Right Guitar = `Unit 5`) so each side runs through a different box and breaks up sterile digital symmetry across your stereo field.
3. **WD Rack 2.0 (8-Slot In-Process Lunchbox & `External Frame 1..4`) vs. WD Summer (`Group 1..8`):** Keep the two shared-power systems straight in your head:
   - **`Group 1..8` (WD Summer)** is **the mixing console** — channels pushing into a shared summing amplifier and group rail.
   - **WD Rack 2.0** is **the 8-slot in-process 500-series lunchbox** sitting next to the desk — load up to eight Werewolf modules serially (`Slot 1 -> Slot 8`) inside one plugin over one shared power supply, copper bus-bar voltage drop (Slot 1 stiffest, Slot 8 softest), adjacent-bay capacitive bleed, `Macro 1–8`, constant-PDC bypass/solo, and `Bus 1` sidechain/MIDI forwarding, 100% Track-Freeze and single-stem bounce safe with zero shared memory. For standalone plugins on separate DAW tracks that should share a chassis across the session, opt into the rear-panel **`External Frame 1..4`** bridge. See [docs/RACK_GUIDE.md](RACK_GUIDE.md) for full chassis details.

---

## 3. "What Goes First, What Goes Last" — The 6 Channel Insert Laws

When you walk into a studio, audio moves through hardware in a specific physical order for a reason. Follow these six slots from top to bottom on any track:

```text
[1. Front End] -> [2. Cleanup] -> [3. Dynamics] -> [4. Tone & Air] -> [5. Tape / Desk] -> [6. Peak Shave]
  Converter /      HPF &           Transient /      Musical EQ /       Multitrack Print    1-2 dB Clip
  Preamp           Resonance       Fast -> Slow     Color Boosts       & Channel Exit      Before Fader
```

### Slot 1 — The Front End (Converter & Preamp)
Real microphones and guitars hit a preamp transformer (**WD Pre**) and an AD converter (**WD Outboard**) *before* they ever touch an EQ or compressor.
- **Virtual synths, soft keyboards, and samplers:** In-the-box instruments skip the analog front end completely, which is why they can sound papery or overly sharp. Put **WD Outboard** first (`90s R-2R` for classic hardware-sampler midrange density, `Nickel / Iron` for warm line-transformer body, or **WD Deck** with `Vinyl Wear` when you want dusty turntable/vinyl texture), followed by **WD Pre** (`Mic` or `Line` with `Hi/Lo Z` impedance). Now every EQ and compressor downstream has real harmonic overtones to grab onto.

### Slot 2 — Cleanup & Resonance Control (Before Nonlinearities)
Cut what you do not want *before* compressing or saturating:
- Roll off sub-rumble with a high-pass filter (**WD Summer Channel**, **WD Strip**, or **WD XQ** HPF).
- Catch harsh mic rings, boxy room nodes, or fizzy cab whistles with **WD Damper**.
- **Why here?** If 50 Hz mic-stand rumble or a sharp 3.2 kHz whistle hits a compressor first, the compressor ducks the entire track every time that garbage frequency flares. If it hits a saturator first, it creates ugly intermodulation mud across the midrange.

### Slot 3 — Transient Shaping & Serial Dynamics ("Fast Catcher Into Slow Rider")
- If a shell or picked instrument needs more crack or less ring, put **WD Transient** first so your compressor reacts to the shaped envelope.
- **Never make one compressor do 10 dB of heavy lifting alone.** Split the work into two gentle stages:
  1. **Fast peak catcher first:** **WD FET** or **WD Duress**, catching just **`2–3 dB`** off sudden spikes so nothing pokes out.
  2. **Slow musical rider second:** **WD Opto**, **WD 1B**, or **WD Mu**, gliding **`3–4 dB`** to hold phrases steady and forward.
- Or run the whole sequence inside one **WD Clamp** instance (`Slot A: FET` -> `Slot B: Opto` -> `Slot C: VCA`), where all three stages pull from one shared power rail.

### Slot 4 — Musical Tone & Air EQ (`Pre Comp` vs. `Post Comp`)
Both orders are valid, and they do different jobs — that is why **WD Strip** includes the **`EQPos`** (`Pre Comp` / `Post Comp`) switch:
- **EQ before compression (`Pre Comp`):** Boosting +4 dB at 3 kHz before a compressor makes the compressor push back *harder whenever 3 kHz gets loud*. You get punchy, self-taming attitude. Great on rock snares and aggressive guitars.
- **EQ after compression (`Post Comp`):** Once dynamics are controlled, broad passive boosts (**WD Tec**), silky air bands (**WD Airframe**), console shelves (**WD XQ**), or top-end sheen (**WD AX** or **WD 361** `Type A` High-band `Encode`) open the track directly without causing the compressor to clamp shut.

### Slot 5 — Tape & Console Channel Exit
- **WD Tape** acts as the multitrack tape return: **`15 ips`** adds thick low-mid head bump and rock weight (drums, bass, guitars); **`30 ips`** stays open and airy while softly rounding harsh digital edges (vocals, keys, 2-Bus). Leave **WD Tape** in **`ECO`** while mixing (`~3%` CPU per instance) — it automatically upgrades to 16x oversampled **`HQ`** during your DAW's offline bounce.
- **Where does WD Summer Channel go?** Two classic studio placements both work:
  - **Last on the track (Channel Exit):** Your plugins act like outboard gear patched before the console channel amp hits the summing bus.
  - **First on the track (Desk Input):** Your track hits the console line input first, then goes out to your channel inserts. Pick one convention per session and stick to it so gain staging stays predictable.

### Slot 6 — Final Peak Shaving & Metering
Shave stray, inaudible micro-transients right before the fader using **WD Strip** `Clip` or **WD Outboard** (`Soft-Clip AD`), taking just **`1–2 dB`** off the tallest stick clicks or vocal consonants. You will barely hear those 1–2 dB disappear on the solo track, but your 2-Bus compressor and final limiter will suddenly breathe twice as easily.

---

## 4. Studio Chain Recipes ("Build It Like This")

Treat these as starting templates, not rigid rules. Set input trim around `0 VU` first, then adjust to the song.

### A. DI Keyboards, Soft Synths & Samplers ("De-Sterilizing In-the-Box Keys")

**The problem:** Virtual pianos, ROMplers, and soft synths often sound glassy, unnaturally wide, and detached from live drums or guitars.

**The chain:**
1. **WD Outboard** — `90s R-2R` for punchy multibit hardware-synth mids, or `Nickel / Iron` for electric piano and organ warmth. Push input slightly past `0 VU` to round off digital crispness.
2. **WD Pre** — `Tube` or `German Broadcast Pentode` for lush keys and pads; switch to `4-Track Cassette Channel` for cassette grit (or follow with **WD Deck** `Vinyl Wear` for dusty record-platter wobble).
3. **WD Opto** or **WD Mu** — `1–2 dB` of gentle leveling so chords sit in one pocket instead of jumping out on dense voicings.
4. **WD Dimension** (Mode `I` or `II`) for wide, motionless bucket-brigade chorus without seasick pitch wobble — **or** **WD Reel** (`ADT Double`) for organic dual-deck stereo doubling.
5. **WD Summer Channel** (`Group 4`).

---

### B. Drums & The Drum Bus (`Group 1`) + Parallel Crush

#### Individual Shells
- **Kick:** **WD Sub** (only if a thin kick needs synthesized low-end weight — short `Decay`, blended lightly) -> **WD Transient** (`+Attack` for click, slight `-Sustain` to dry out room boom) -> **WD Strip** (`American Discrete Op-Amp` pre, `FET` catching `2–3 dB`, `American Proportional-Q Steel EQ` `Post Comp` boosting `50–60 Hz` and `4 kHz` beater click while dipping `300 Hz` cardboard, `Clip` shaving `1.5 dB`, `Console Out -> Group 1`, `Unit 1`) -> **WD Outboard** (`Reference Clean`, **`TX Enable: ON`**, Beacon named `"Kick"`).
- **Snare:** **WD Damper** (only if a resonant overtone rings too hard) -> **WD Strip** (`American Discrete Op-Amp` pre, `FET` with medium-slow attack so the crack gets past the detector before clamping, `American Proportional-Q Steel EQ` adding `180–220 Hz` body and `5–8 kHz` snare wires, `Clip` catching top stick peaks, `Console Out -> Group 1`, `Unit 2`).
- **Overheads & Rooms:** **WD Pre** (`Class-A British Console` on overheads for midrange meat; `German Broadcast Pentode` pushed hard on room mics for explosive trash) -> **WD Mu** or **WD Duress** on room mics to make the room bloom between snare hits -> **WD Summer Channel** (`Group 1`).

#### Drum Bus (`Group 1`)
1. **WD Summer** (`Group 1`, **`WD-A US STEEL`**, moderate `Drive` so shells hit iron together).
2. **WD VCA** (`Tilt Bus`, `4:1`, `10–30 ms` attack so kick and snare punch through, fast or `Auto` release, **`2–3 dB`** gain reduction).
3. **WD Tec** — gentle `60 Hz` boost-and-attenuate low-end weight + broad `10 kHz` shelf for cymbal air.
4. **WD Tape** (`15 ips`, `American` formula for rock low-end thump).

#### Parallel Drum Crush (Blended Into `Group 1`)
Send Kick, Snare, and Toms (skip cymbals if they get splashy) to a parallel Aux routed into `Group 1`:
- **WD FET** (`All-Buttons` smash) **or** **WD Annihilator** (three-band shared-rail distortion with the low band tight and mids pushed hard).
- Pull the parallel fader all the way down, then bring it up **`10–20%`** underneath the dry kit until the drums feel thick and glued without sounding squashed.

---

### C. Bass Guitar & Synth Bass (`Group 2`)

#### Single-Track Anchor Chain
1. **WD Pre** — `Class-A British Console` or `Tube`, pushed slightly warm so bass harmonics read clearly on laptops and phone speakers.
2. **WD Clamp** — `Slot A: FET` catching pluck spikes (`2–3 dB`) -> `Slot B: Opto` pinning sustain steady (`3–4 dB`).
3. **WD Tec** — gentle `100 Hz` weight.
4. **WD Berth** (`Role: Carve`, keyed from the `"Kick"` Beacon on **WD Outboard** or `Bus A`, `Low Cut 30 Hz` / `High Cut 220 Hz`, carving `2–3 dB`). Because **WD Berth** carves only the kick's low-end footprint, the bass pick attack at `800 Hz–2 kHz` stays completely untouched while the kick punches cleanly through the bottom.
5. **WD Summer Channel** (`Group 2`, `WD-N BRIT IRON`).

#### Pro Studio Split Option (Clean Low Anchor + Dirty Mid Grit)
Duplicate the bass track into two channels feeding `Group 2`:
- **Bass Low:** Low-pass around `200 Hz`, compress firmly with **WD Opto** so the sub floor never wobbles.
- **Bass Grit:** High-pass at `200 Hz`, drive through **WD Annihilator** or **WD Pre** (`4-Track Cassette Channel`), and blend underneath. You get aggressive fuzz that never steals sub weight.

---

### D. The Guitar Bus (`Group 3`)

#### Individual Left & Right Rhythm Tracks
1. **WD Damper** — light touch around `2.5–4.5 kHz` to smooth out amp-cab fizz and harsh pick whistles before any bus saturation.
2. **WD Pre** — put `Class-A British Console` (`Unit 1`) on the Left rhythm guitar and `American Discrete Op-Amp` (`Unit 3`) on the Right rhythm guitar. Giving Left and Right slightly different iron makes double-tracked guitars feel wider and more dimensional immediately.
3. **WD XQ** — `HPF 80–100 Hz` (keeps bass and kick clean), gentle `LPF 10–12 kHz` if high-gain cabs hiss.
4. **WD Summer Channel** (`Group 3`, `WD-N BRIT IRON`).

#### Guitar Bus (`Group 3`)
1. **WD Summer** (`Group 3`, **`WD-N BRIT IRON`**).
2. **WD Mu** or **WD Opto** — `1–2 dB` of slow glue so palm-mutes and open strums sit at the same front-to-back distance.
3. **WD Airframe** — gentle `2.5 kHz` or `5 kHz` presence lift plus a touch of `20 kHz` air if the mix needs shimmer.
4. **WD Berth** (`Role: Carve`, **`Target: Mid`**, keyed from Lead Vocal on `Bus B`, `400 Hz–4 kHz`, `1.5–2.5 dB` max depth).
   - **Why `Target: Mid` is the secret on guitars:** The wide Left and Right guitar walls stay full volume at the sides of the speakers, while only the center phantom image steps back 2 dB whenever the singer opens their mouth. The vocal locks into the middle without making the guitars sound small.

---

### E. Lead Vocal (`Group 5`) & Backing Vocals (`Group 6`)

#### Lead Vocal Chain
1. **WD Damper** — light cleanup of harsh room rings or boxy resonance before compression, followed by **WD Snakecharmer** (crossoverless sibilance rider) to ride unvoiced "S" bursts cleanly with `Ess Level` and optional `Soften` without dulling voiced consonants or air.
2. **WD Pre** — `Class-A British Console` for forward rock/pop authority, or `German Broadcast Pentode` for intimate, silky presence.
3. **WD FET** — `4:1`, fast release, catching **`2–3 dB`** on loud consonants and belt peaks.
4. **WD 1B** or **WD Opto** — **`3–4 dB`** of smooth optical leveling so quiet verse lines stay right up front.
5. **WD Tec** or **WD Airframe** — broad `12–20 kHz` lift for open breath without harshness.
6. **WD 361** (`Type A`, High-band `Encode` blended lightly) — adds that classic airy vocal sheen that cuts through dense guitars without boosting harsh `3–4 kHz` bite.
7. **WD Berth** (`Role: Send Key`, **`Bus B`**) — zero-latency bit-exact passthrough broadcasting your lead vocal straight to the Guitar Bus and Keys Bus.
8. **WD Summer Channel** (`Group 5`).

#### Backing Vocals Bus (`Group 6`)
1. **WD Summer** (`Group 6`, **`WD-T TUBE CONSOLE`**).
2. **WD Clamp** — tighter group leveling so harmonies move as one pad.
3. **WD Reel** (`ADT Double`) or **WD Brigade** — subtle stereo spread to pull harmonies off the center line.
4. **WD XQ** — gentle `1–2 dB` dip around `2.5–3.5 kHz` so the lead vocal always owns the front row.

---

### F. The 4 Shared Studio FX Sends (`Group 7` — Always 100% Wet)

Instead of loading 20 separate reverb inserts, build four stereo Aux tracks at **100% wet** and send your tracks to them using your DAW's Aux Sends. Route all four Aux Return tracks into **`Group 7` (`WD Summer`)** so you have one master FX fader and subtle console glue across your spaces.

| Aux | Role | Plugin & Starting Setup | Best Sources |
| --- | --- | --- | --- |
| **Aux 1** | **Main Plate** | **WD Plate** (`Mix 100%`, `Steel` for bright pop/rock or `Gold` for dense warmth, `Pre-Delay 25–45 ms`, `Low Cut 150–250 Hz`, `High Cut 7–9 kHz`, slight built-in **`Ducking`** so tails bloom between phrases) | Lead vocal, snare, strings, acoustic guitar |
| **Aux 2** | **Tape Slap / Throw** | **WD Echo** (`90–135 ms` single-head slap or tempo dotted-eighth throw with tape flutter) **or** **WD Brigade** (dark bucket-brigade delay that tucks naturally behind dry vocals) | Lead vocal, guitars, synths, snare throws |
| **Aux 3** | **Character Spring** | **WD Spring** (mono or narrow-stereo tank with metallic splash) | Rhythm guitar, snare rimshots, organ, dub stabs |
| **Aux 4** | **Width & Doubling** | **WD Reel** (`ADT Double`, `15–28 ms` offset with gentle varispeed drift) **or** **WD Dimension** | Mono lead guitars, mono synths, vocal doubles |

---

### G. The Analog 2-Bus / Mix Bus (`Group 8`) & Stem Glue

**Turn your 2-Bus chain on early.** Once your rough fader balance sits around `0 VU`, engage your 2-Bus chain *before* doing detailed track EQ. Console iron, bus compression, and tape supply a large part of the weight and top-end glue that people otherwise try to force onto every individual channel.

#### 2-Bus Chain (`Group 8`)
1. **WD Summer** (`Group 8`, **`WD-S BIG CLEAN`** for tight modern clarity or **`WD-N BRIT IRON`** for warm vintage weight; `Bleed Floor 5–15%`).
2. **WD VCA** (`Console Bus`, `2:1`, `10–30 ms` attack, `Auto` release, internal **`SC HPF 80–100 Hz`** so heavy kick/sub does not pump the cymbals, kissing just **`1–2 dB`** of gain reduction) — **or** **WD T-Bar** when you want velvety vari-mu tube density instead of crisp VCA snap.
3. **WD MasterQ** — broad `0.5–1.5 dB` tonal tilt, elliptical **`Mono Below`** below `80–100 Hz` to center sub energy, and optional `Match` curve against a reference track (your solved curve stays intact across DAW stop/start resets and project saves). Add **WD Airframe** (`40 kHz` `Air` band) if you want effortless open sheen.
4. **WD Loudness** (optional) — `Full` or `3-Band` at `20–45%` `Effect` with `Nickel` `Iron` and `Open +6 dB` for steady upward density on the 2-Bus or stems ahead of tape and final limiting.
5. **WD Span** (optional) — subtle transformer M/S width enhancement when the chorus needs an extra 5–10% reach without phase drift.
6. **WD Tape** (`30 ips`, `Swiss` or `Reference` machine with `GP9` or `456` stock, needles kissing `0 VU`; leave in **`ECO`** while mixing and let it auto-switch to 16x **`HQ`** on offline export).
7. **WD Outboard** (`Nickel / Iron` or `Soft-Clip AD`, shaving just the final `0.5–1.5 dB` of stray peaks ahead of your final brickwall ceiling).
8. **WD VU** — last slot monitor to confirm average headroom and true peaks.

#### Bonus 2-Stem Trick (`WD Horse Girl`)
If you mix into two main stems — **Instruments** and **Vocals** — insert **WD Horse Girl** across the pair. Its coupled two-channel EQ and shared saturation let the backing track and vocal dynamically push and pull against each other so the vocal sits *inside* the mix instead of pasted on top.

---

## 5. Routing Compressors & Zero-Wire Sidechains

### Serial vs. Parallel ("New York") Compression
- **Use the built-in `Mix` knob** on **WD FET**, **WD Clamp**, **WD Strip**, **WD VCA**, and **WD Duress** for instant parallel blend with zero phase comb-filtering (dry and wet stay locked inside the plugin's fixed latency).
- **Use a dedicated Parallel Aux Bus** when you want to **EQ the crushed signal differently** from the dry signal — for example, high-passing a smashed drum bus at `80 Hz`, scooping `400 Hz` boxiness, and rolling off `10 kHz` cymbals before blending it back into `Group 1`.

### Zero-Wire Cross-Track Sidechaining (No DAW Routing Spaghetti)
Every DAW handles external sidechains differently. The Werewolf suite gives you two zero-wire ways to link tracks directly across your session:

1. **WD Outboard (`'WBCN'` Sidechain Beacon):**
   - Put **WD Outboard** on your key track (e.g., Kick or Lead Vocal). Choose **`Reference Clean`** if you want bit-exact `0.00` passthrough with zero color, or pick a converter mode (`Nickel / Iron`, `90s R-2R`) if you want tone too.
   - Turn **`TX Enable`** on, choose `Pre-FX` or `Post-AD` tap, and label the Beacon (e.g., `"Kick"`).
   - On any receiving track (**WD VCA**, **WD Duress**, **WD Berth**, or **WD MasterQ**), pick `"Kick"` as the Beacon source. No DAW sidechain buses required.
2. **WD Berth (`Send Key` `Bus A..H`):**
   - Drop **WD Berth** set to **`Role: Send Key`** on your anchor tracks (`Bus A` = Kick, `Bus B` = Lead Vocal). Passthrough is bit-exact and zero-latency.
   - Drop **WD Berth** set to **`Role: Carve`** on Bass (`Bus A`, `Stereo`, `30–220 Hz`) and Guitars/Keys (`Bus B`, `Mid`, `400 Hz–4 kHz`).
3. **Standard DAW `Ext SC` (`Bus 1`, self-contained and Track-Freeze safe):**
   - Available across **WD Opto**, **WD 1B**, **WD Mu**, **WD T-Bar**, **WD FET**, **WD VCA**, **WD Duress**, **WD Strip**, **WD Clamp**, **WD Damper**, **WD Plate**, **WD Snakecharmer**, **WD Horse Girl**, **WD Delta Return**, and **WD Berth** (and forwarded to hosted slots inside **WD Rack 2.0**) whenever you want to key dynamics, ducking, carving, or delta reference directly from a DAW sidechain bus or muted ghost-kick track.

---

## 6. Quick-Reference Studio Cheat Sheet

| Studio Goal | Where to Patch It | Modules | Starting Move |
| --- | --- | --- | --- |
| **Check headroom & gain staging** | Top of buses & end of 2-Bus | **WD VU** | Trim tracks so body hovers at `0 VU` (`-18 dBFS RMS`) |
| **Loudness-matched chain A/B** | First + last slot of any chain | **WD Delta Send** + **WD Delta Return** | Enable `Match`; flip `Delta` to hear only what changed |
| **Make soft synths/keys feel analog** | Slot 1 on instrument track | **WD Outboard** -> **WD Pre** | `90s R-2R` or `Nickel / Iron` into `Tube` / `Pentode` |
| **Remove harsh ring before saturation** | Slot 2 (before comp/drive) | **WD Damper** | Catch whistle/cab nodes lightly before nonlinear stages |
| **Smooth, loud lead vocal** | Vocal insert slots 3–6 | **WD Snakecharmer** -> **WD FET** -> **WD 1B**/**WD Opto** -> **WD 361** | Clean sibilance ride -> `2–3 dB` fast catch -> `3–4 dB` slow ride -> light `Type A` air |
| **Punchy, glued drum bus** | `Group 1` bus | **WD Summer** -> **WD VCA** -> **WD Tape** | `WD-A US STEEL`, `Tilt Bus` (`2–3 dB` GR), `15 ips` tape |
| **Kick & bass lock cleanly** | Kick (`Send`) + Bass (`Carve`) | **WD Outboard** (`'WBCN'`) or **WD Berth** | Carve `30–220 Hz` `2–3 dB` on Bass keyed from Kick |
| **Vocal pocket in huge guitars** | Lead Vox (`Bus B`) + Guitar Bus | **WD Berth** (`Target: Mid`) | Carve `400 Hz–4 kHz` `1.5–2.5 dB` in `Mid` only |
| **One cohesive room across the mix** | 4 Aux Sends -> `Group 7` | **WD Plate**, **WD Echo**/**WD Brigade**, **WD Spring**, **WD Reel** | 100% wet returns, `Low Cut` + `High Cut` on plate, ducking on |
| **Analog 2-Bus glue & print** | `Group 8` (Master Bus) | **WD Summer** -> **WD VCA**/**WD T-Bar** -> **WD MasterQ** -> **WD Loudness** -> **WD Tape** -> **WD Outboard** | `1–2 dB` bus GR (`SC HPF 80–100 Hz`), `25–40%` upward density, `30 ips` (`ECO` live -> `HQ` bounce), `0.5–1.5 dB` final soft-clip |
