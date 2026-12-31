# Werewolf Dynamics — Analog Collection (v1.0.0-beta)
![Downloads](https://img.shields.io/github/downloads/xBombjackx/werewolf-dynamics-releases/total)

Analog gear, simulated from the circuit up. Forty free audio plugins (**40 Core, 0 Preview**) built as live circuit solvers with native JUCE 8 vector UIs — VST3 and CLAP for Windows and Linux x86_64 (Beta), plus Universal VST3, AU, and CLAP for macOS (`arm64 + x86_64`).

Most "analog modeled" plugins take a static measurement and fit waveshapers over it. These solve the circuit while your audio runs through it: tube bias shifts under load, transformer cores saturate from magnetic flux (so lows saturate before highs), and optical cells remember program history. If a meter moves or a transfer curve bends on screen, the running circuit caused it.

In **v1.0.0-beta** (**WD Analog Bundle 1.00 BETA**), all 40 plugins have graduated to Core with **WD Rack 2.0** (an 8-slot in-process 500-series chainer), two new processors (**WD Loudness** and **WD Snakecharmer**), **WD Horse Girl v2**, a rear **`LIFE`** hardware movement switch across 35 hardware-modeled modules (`ON` adds subtle natural movement so repeated passes never render identically; `OFF` locks renders sample-for-sample for null tests and stem bounces), matched L/R factory defaults (`Unit 1`, `Pair Drift 0%`), and the updated 42-page **[Studio & Console Workflow Guide (PDF)](https://xbombjackx.github.io/werewolf-dynamics-releases/WerewolfDynamics-Studio-Guide.pdf)**.

Grab the latest installers and bundles from the **[Itch.io release page](https://xbombjackx.itch.io/analog-collection)** or **[GitHub Releases](https://github.com/xBombjackx/werewolf-dynamics-releases/releases/tag/v1.0.0-beta)**.

## Live in Your Browser (22 WebAssembly Plugins + 17 A/B Demos)

Run real C++ plugin engines directly inside your browser using WebAssembly (no uploads, local file drop supported):

- **[WD Opto — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/opto.html)** — optical cell chemistry + tube/transformer stage (`Match` autogain)
- **[WD Mu — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/mu.html)** — remote-cutoff dual-triode variable-mu compressor with bias, 6 time constants & `Auto` autogain
- **[WD 1B — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/1b.html)** — all-tube optical compressor (`12 dB` soft knee, Fixed / Fix-Man / Manual timing)
- **[WD T-Bar — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tbar.html)** — mastering variable-mu compressor (`~0.035%` THD, `0–1 ms` lookahead)
- **[WD FET — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/fet.html)** — microsecond JFET limiter + All-Buttons ratio network
- **[WD VCA — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/vca.html)** — stereo VCA bus compressor (Console Bus, RMS Punch, Tilt Bus)
- **[WD Duress — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/duress.html)** — eight curve families, British Mode, residual drive
- **[WD Tec — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tec.html)** — passive tube program & midrange EQ with saturating inductors
- **[WD XQ — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/xq.html)** — five EQ circuits (Precision, Console E/G, Discrete 550, Inductor 73) with dynamic bands and line-stage drive
- **[WD Pre — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/pre.html)** — seven preamp circuits behind one stepped input stage with `Match` autogain
- **[WD Tape — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tape.html)** — hysteresis tape machine across `3.75` to `30 ips`
- **[WD Echo — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/echo.html)** — motor-driven tape loop delay with 3 heads & spring tank
- **[WD Brigade — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/brigade.html)** — analog bucket-brigade delay where time drives clock rate & dark filters
- **[WD Spring — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/spring.html)** — dispersive steel spring reverb tank
- **[WD AX — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/ax.html)** — phase-aligned harmonic exciter + dynamic sub-bass `Girth`
- **[WD 361 — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/361.html)** — four-band upward compander encoder & decode processor
- **[WD Span — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/span.html)** — transformer difference-channel stereo widener with bit-exact mono fold
- **[WD Summer Channel — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/sumch.html)** — zero-latency five-console channel strip with per-track tolerance variation
- **[WD Summer — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/summer.html)** — summing bus amp modeling shared desk density & transformer saturation
- **[WD Annihilator — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/annihilator.html)** — three-band saturation lab across eleven drive circuits (Triode, Diode, Iron, Tape, Pentode, Wavefolder, BJT Fuzz, and more) with `Match Bypass` autogain
- **[WD Damper — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/damper.html)** — dynamic resonance suppressor that cuts narrow whistles while keeping vocal body intact
- **[WD Outboard — Live](https://xbombjackx.github.io/werewolf-dynamics-releases/live/outboard.html)** — mastering converter simulator (`Reference Clean`, `Nickel/Iron`, `90s R-2R`, `Soft-Clip AD`)
- **[17 Sample-Locked A/B Audio Demos](https://xbombjackx.github.io/werewolf-dynamics-releases/demos/)** ([full website tour](https://xbombjackx.github.io/werewolf-dynamics-releases/)) — switch circuits mid-phrase with a 12 ms crossfade, loudness-matched.

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/mighty_bombjack)

## Core Lineup (40 Plugins — 0 Preview)

**WD Opto** — optical tube leveling amplifier with optical cell memory, two voicings (`WD-2A` tube, `WD-3A` solid-state), and continuous THD/Iron/Tilt controls.

<img src="assets/wd-opto-front.png" width="340" alt="WD Opto faceplate">

**WD Mu** — variable-mu compressor built around a simulated remote-cutoff dual-triode push-pull stage, six time constants, front-panel bias control, and rear-panel mismatched tube trims.

<img src="assets/wd-mu-front.png" width="340" alt="WD Mu faceplate">

**WD FET** — JFET limiting amplifier spanning four circuit laws, three output stages (`Class A`, `Push-Pull`, `Triode`), microsecond attack, and coupled All-Buttons resistor ladder.

<img src="assets/wd-fet-front.png" width="700" alt="WD FET faceplate">

**WD VCA** — stereo VCA bus compressor offering Console Bus, RMS Punch, and American discrete bus tilt detectors on one gain cell.

<img src="assets/wd-vca-front.png" width="700" alt="WD VCA faceplate">

**WD Duress** — eight-curve compressor family from `1:1` warm saturation through opto-style `10:1` and `Nuke` brickwall crush, with `Dist 2`/`Dist 3` modes and British Mode.

<img src="assets/wd-duress-front.png" width="700" alt="WD Duress faceplate">

**WD Clamp** — three reorderable compressor slots (`Opto`, `Mu`, `FET`, `VCA`) on one shared supply rail, live measured transfer curves, and a `-10 / -20 dB` input pad.

<img src="assets/wd-clamp-front.png" width="700" alt="WD Clamp faceplate">

**WD Tec** — passive program low/high shelf and midrange EQ sections coupled through live magnetic inductor cores and push-pull tube makeup.

<img src="assets/wd-tec-front.png" width="700" alt="WD Tec faceplate">

**WD XQ** — one parametric EQ face driving five distinct topologies (clean digital, two consoles, stepped American graphic/bell, and 1973 inductor law) with per-band dynamic mode.

<img src="assets/wd-xq-front.png" width="714" alt="WD XQ faceplate">

**WD Pre** — seven preamp topologies behind one stepped input stage (`Precision`, `Class A 73`, `Op-Amp 12`, `Tube 76`, `Porta`, `Clean E`, `Tube Tone`) with `Match` autogain.

<img src="assets/wd-pre-front.png" width="340" alt="WD Pre faceplate">

**WD Tape** — full studio and portable magnetic tape machine modeling record electronics, hysteresis core, bias oscillator, head bump, gap loss, and transport wow/flutter.

<img src="assets/wd-tape-front.png" width="700" alt="WD Tape faceplate">

**WD AX** — phase-aligned harmonic exciter adding upper sidebands and decay-weighted low-end weight without boosting EQ peaks.

<img src="assets/wd-ax-front.png" width="340" alt="WD AX faceplate">

**WD 361** — single-ended four-band upward compander encoder and decode processor spanning `A-Type`, `Broadband`, and treble `B-Type` topologies.

<img src="assets/wd-361-front.png" width="340" alt="WD 361 faceplate">

**WD Strip** — standalone channel strip uniting 7 preamps, desk/parametric EQ curves, 5 compressor engines, gate, tilt, and shared internal power supply.

<img src="assets/wd-strip-front.png" width="820" alt="WD Strip faceplate">

**WD Summer Channel** — zero-latency per-track desk channel with five selectable console voicings, per-track component variation, and loudness-neutral overdrive.

<img src="assets/wd-sumch-front.png" width="340" alt="WD Summer Channel faceplate">

**WD Summer** — summing bus partner receiving live channel loading and power-rail sag from linked `WD Summer Channel` tracks.

<img src="assets/wd-summer-front.png" width="700" alt="WD Summer faceplate">

**WD Rack** — 8-slot in-process 500-series chainer with a pinned slot strip, compact Rack overview, shared power-supply sag, neighbor bleed, bus-bar drop, two-way Macro 1–8 links, per-slot/master/PSU Delta, and optional rear External Frame 1–4 bridging.

<img src="assets/wd-rack-front.png" width="340" alt="WD Rack faceplate">

**WD Echo** — motor-driven continuous magnetic tape loop delay with three repro heads, physical splice modulation, spring reverb tank, and Forward/Palindrome/Reverse arrow.

<img src="assets/wd-echo-front.png" width="700" alt="WD Echo faceplate">

**WD Brigade** — analog bucket-brigade delay where delay length sets the clock rate and naturally closes reconstruction filters into dark repeats.

<img src="assets/wd-brigade-front.png" width="340" alt="WD Brigade faceplate">

**WD Spring** — physical dispersive steel spring reverb across `Combo Pan`, `Studio Outboard`, and `Tall Console` tanks with nonlinear spring tension chirp.

<img src="assets/wd-spring-front.png" width="340" alt="WD Spring faceplate">

**WD Span** — difference-channel transformer stereo widener where saturating lows tighten toward center while mono fold stays bit-exact.

<img src="assets/wd-span-front.png" width="340" alt="WD Span faceplate">

**WD Delta Send / Return** — auto-correlated delay finder, loudness-matched chain delta monitor, and clickless chain bypass for any third-party or WD plugin chain.

<img src="assets/wd-delta-send-front.png" width="220" alt="WD Delta Send faceplate"> <img src="assets/wd-delta-return-front.png" width="220" alt="WD Delta Return faceplate">

**WD Horse Girl** — upgraded two-channel collision controller operating across `LO / HI`, `MID / SIDE`, or `LEFT / RIGHT` axes with live energy meters.

<img src="assets/wd-horsegirl-front.png" width="620" alt="WD Horse Girl faceplate">

**WD Damper** — resonance suppressor that separates narrow ringing whistles from wide intentional vocal and mix weight.

<img src="assets/wd-damper-front.png" width="620" alt="WD Damper faceplate">

**WD Annihilator** — three-band saturation box running eleven independent drive circuits (`Triode`, `Iron`, `Tape`, `Class A`, `Op-Amp`, `Diode`, `Pentode`, `Wavefolder`, `BJT Fuzz`, and more) on one shared sagging power rail, with `Match` autogain.

<img src="assets/wd-annihilator-front.png" width="600" alt="WD Annihilator faceplate">

**WD VU** — calibrated analog VU and peak meter bridge with selectable studio headroom reference points.

<img src="assets/wd-vu-front.png" width="280" alt="WD VU faceplate">

**WD 1B** — all-tube optical compressor built around a 12 dB soft-knee LED/LDR cell, push-pull twin-triode gain stage, wideband transformer, and switchable Fixed / Fix-Man / Manual timing.

<img src="assets/wd-1b-front.png" width="600" alt="WD 1B faceplate">

**WD T-Bar** — mastering vari-mu tube compressor with low distortion (~0.035% THD), stepped 1.5:1–10:1 ratios, 0–1 ms lookahead inside a fixed 192-sample window, and Mid-Side routing.

<img src="assets/wd-tbar-front.png" width="600" alt="WD T-Bar faceplate">

**WD Berth** — zero-latency 24-band dynamic spacer that ducks clashing frequencies via DAW external sidechain, eight shared buses (`Bus A–H`), or `WD Outboard` Beacon feeds without smearing transients.

<img src="assets/wd-berth-front.png" width="600" alt="WD Berth faceplate">

**WD Outboard** — zero-latency mastering converter and analog line-stage simulator (`Reference Clean`, `Nickel/Iron`, `90s R-2R`, `Soft-Clip AD`) paired with a built-in Beacon sidechain send.

<img src="assets/wd-outboard-front.png" width="600" alt="WD Outboard faceplate">

**WD Transient** — broadband analog transient shaper with fast/slow attack and sustain shaping plus transformer saturation.

<img src="assets/wd-transient-front.png" width="600" alt="WD Transient faceplate">

**WD Dimension** — four-button stereo chorus with bucket-brigade delay lines, stereo cross-blend, and mono-safe low end.

<img src="assets/wd-dimension-front.png" width="600" alt="WD Dimension faceplate">

**WD Airframe** — parallel high-frequency air and presence EQ with selectable air bands, sub band, and harmonic sheen.

<img src="assets/wd-airframe-front.png" width="600" alt="WD Airframe faceplate">

**WD Sub** — analog subharmonic generator adding octave-down weight across two crossover bands with transformer drive.

<img src="assets/wd-sub-front.png" width="600" alt="WD Sub faceplate">

**WD Reel** — dual-deck tape flanger and automatic double-tracker with through-zero sweep, manual varispeed, and tape saturation.

<img src="assets/wd-reel-front.png" width="600" alt="WD Reel faceplate">

**WD MasterQ** — mastering EQ with clean and analog circuit curves, Mid/Side shaping, and tonal reference matching.

<img src="assets/wd-masterq-front.png" width="600" alt="WD MasterQ faceplate">

**WD Deck** — turntable transport effect with vinyl stop/start brake curves, motor flutter, cartridge color, and surface noise.

<img src="assets/wd-deck-front.png" width="600" alt="WD Deck faceplate">

**WD Plate** — steel plate reverb with variable damper pad, pre-delay, stereo width, and tube drive.

<img src="assets/wd-plate-front.png" width="600" alt="WD Plate faceplate">

**WD Loudness** — fixed 42-sample latency upward loudness shaper with `Full` and `3-Band` split modes, `Clip` or `Open` ceiling behavior, and `Nickel` / `Steel` transformer iron to lift body and perceived loudness without compressor pumping.

<img src="assets/wd-loudness-front.png" width="600" alt="WD Loudness faceplate">

**WD Snakecharmer** — crossoverless full-range vocal sibilance rider with a linear clip-gain `Ess` fader and isolated tape/nickel softening so harsh sibilants step back without dulling vocal air (`Mix 3ms` or live `Track 0ms` mode).

<img src="assets/wd-snakecharmer-front.png" width="600" alt="WD Snakecharmer faceplate">

## Requirements & Install

- **Windows 10 / 11 (64-bit VST3 + CLAP):** Run `WerewolfDynamics-v1.0.0-Windows-Installer.exe`, or copy `.vst3` bundles into `C:\Program Files\Common Files\VST3` and `.clap` files into `C:\Program Files\Common Files\CLAP`.
- **macOS 10.15+ (Universal `arm64 + x86_64`, VST3 + AU + CLAP):** Builds are not notarized yet. Either right-click → Open `WerewolfDynamics-v1.0.0-macOS-universal.pkg` (installs to `/Library/Audio/Plug-Ins/{VST3,Components,CLAP}`; clear quarantine with `sudo xattr -dr com.apple.quarantine /Library/Audio/Plug-Ins/VST3 /Library/Audio/Plug-Ins/Components /Library/Audio/Plug-Ins/CLAP`), or extract `wd-macos-universal.zip` into `~/Library/Audio/Plug-Ins/{VST3,Components,CLAP}` and run the `xattr` commands inside `INSTALL.txt`.
- **Linux x86_64 (Beta, VST3 + CLAP):** Requires glibc 2.35+ and X11 (`WebKit2GTK` is not required). Extract `WerewolfDynamics-v1.0.0-Linux-x86_64-VST3-CLAP.tar.gz` into `~/.vst3` and `~/.clap`. Verified on Ubuntu 22.04 with `pluginval` strictness 10, `clap-validator`, and Linux REAPER 7.86; distro and DAW feedback on the issue tracker is welcome.

## Upgrading from v0.9.x

`v1.0.0-beta` resets the parameter layout baseline moving forward, so saved `v0.9.x` automation lanes may shift or disconnect and recalled levels, compression, or tone can differ. Keep a backup or bounce stems on active `v0.9.x` mixes before upgrading, and rescan your plugin folders once after installing.

## Host Notes

- **Latency & PDC behavior:** Latency stays constant during playback in `Mix` mode so DAW delay compensation stays rock-solid. Switching `Latency Mode` on `WD Pre`, `WD Tape`, `WD Damper`, `WD Reel`, `WD T-Bar`, or `WD Snakecharmer` — or changing hosted modules in `WD Rack`, or toggling `LOOK` (`0` vs. `850 ms`) on `WD Delta Return` — updates reported delay. In `Tracking` mode, `WD Damper` (`Mode`/`Lookahead`) and `WD Tape` (`Quality`/`Flutter`) also update latency to keep tracking delay minimal. In Bitwig, `WD Delta Return` is best used in VST3 format while toggling `LOOK`.
- **Rear `LIFE [OFF | ON]` switch (35 hardware-modeled plugins):** `ON` (default) adds subtle natural hardware movement so repeated passes and stacked tracks never render identically; `OFF` locks renders sample-for-sample for null tests and stem bounces.
- **Settings-based Auto autogain + `-> OUTPUT` bake:** Compressors, `WD Pre`, and `WD Annihilator` calculate makeup gain from your knob positions instead of riding live level, and `-> OUTPUT` bakes the offset directly into the Output knob.
- **Direct keyboard entry:** Double-click (or single-click on readout) any parameter readout to type an exact numerical value (`k`, `kHz`, `Hz`, `dB`, `ms`, `s`, `%`), plus Light/Dark faceplate modes, `Link I/O`, `Mix Lock`, `Undo`, and HiDPI zoom across all 40 plugins.
- **Guides & verification:** See the illustrated [Studio & Console Workflow Guide (PDF)](docs/WerewolfDynamics-Studio-Guide.pdf), [docs/CONSOLE_WORKFLOW_GUIDE.md](docs/CONSOLE_WORKFLOW_GUIDE.md), [docs/RACK_GUIDE.md](docs/RACK_GUIDE.md), [docs/PLUGIN_CHARACTER_GUIDE.md](docs/PLUGIN_CHARACTER_GUIDE.md), and [docs/ACCURACY.md](docs/ACCURACY.md).

## Bugs & License

Open an [issue](../../issues) with your DAW, sample rate, OS, and plugin version.

Free to use for personal and commercial music production; please link here instead of re-hosting the binaries — see [LICENSE.txt](LICENSE.txt). Built with [JUCE](https://juce.com) and the Steinberg VST 3 SDK. VST is a registered trademark of Steinberg Media Technologies GmbH.
