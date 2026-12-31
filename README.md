# Werewolf Dynamics — Analog Collection (v1.0.0-beta)
![Downloads](https://img.shields.io/github/downloads/xBombjackx/werewolf-dynamics-releases/total)

Forty free audio plugins with native JUCE 8 vector UIs. Ships as VST3 and CLAP for Windows and Linux x86_64 (Beta), and Universal VST3, AU, and CLAP for macOS (`arm64 + x86_64`).

The hardware-modeled plugins solve the analog circuit while audio runs through them: tube bias shifts when you push the input, transformer cores saturate from low-frequency magnetic flux before the highs break up, and optical cells hold onto program memory from the last phrase. The meters and transfer curves read directly from the running circuit.

**v1.0.0-beta** (**WD Analog Bundle 1.00 BETA**) adds two new plugins (**WD Loudness** and **WD Snakecharmer**), rebuilds **WD Rack** into an 8-slot 500-series chainer in one window, updates **WD Horse Girl** to v2, adds a rear **`LIFE`** switch on 35 hardware-modeled plugins (`ON` adds subtle natural movement so repeated passes don't null; `OFF` locks renders sample-for-sample for null tests and stem bounces), calibrates factory Left/Right defaults to match (`Unit 1`, `Pair Drift 0%`), and updates the 42-page **[Studio & Console Workflow Guide (PDF)](https://xbombjackx.github.io/werewolf-dynamics-releases/WerewolfDynamics-Studio-Guide.pdf)**.

Download the installers and archives from **[Itch.io](https://xbombjackx.itch.io/analog-collection)** or **[GitHub Releases](https://github.com/xBombjackx/werewolf-dynamics-releases/releases/tag/v1.0.0-beta)**.

## Try 22 Plugins Live in Your Browser

These run the C++ plugin engines compiled to WebAssembly right in your browser. Nothing gets uploaded, and you can drop in your own WAV or MP3 files:

- **[WD Opto](https://xbombjackx.github.io/werewolf-dynamics-releases/live/opto.html)** — optical leveling amp with tube and solid-state voicings (`Match` autogain)
- **[WD Mu](https://xbombjackx.github.io/werewolf-dynamics-releases/live/mu.html)** — tube variable-mu compressor with push-pull triodes, front Bias, 6 time constants, and `Auto` autogain
- **[WD 1B](https://xbombjackx.github.io/werewolf-dynamics-releases/live/1b.html)** — all-tube optical compressor (`12 dB` soft knee, Fixed / Fix-Man / Manual timing)
- **[WD T-Bar](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tbar.html)** — low-distortion mastering variable-mu compressor (`~0.035%` THD, `0–1 ms` lookahead)
- **[WD FET](https://xbombjackx.github.io/werewolf-dynamics-releases/live/fet.html)** — fast JFET limiter with microsecond attack and coupled All-Buttons ratios
- **[WD VCA](https://xbombjackx.github.io/werewolf-dynamics-releases/live/vca.html)** — stereo VCA bus compressor (Console Bus, RMS Punch, Tilt Bus)
- **[WD Duress](https://xbombjackx.github.io/werewolf-dynamics-releases/live/duress.html)** — eight ratio curves, British Mode, and harmonic drive
- **[WD Tec](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tec.html)** — passive program and midrange tube EQ with saturating inductors
- **[WD XQ](https://xbombjackx.github.io/werewolf-dynamics-releases/live/xq.html)** — five EQ circuits (Precision, Console E/G, Discrete 550, Inductor 73) with dynamic bands and line-stage drive
- **[WD Pre](https://xbombjackx.github.io/werewolf-dynamics-releases/live/pre.html)** — seven preamp circuits behind one stepped gain stage with `Match` autogain
- **[WD Tape](https://xbombjackx.github.io/werewolf-dynamics-releases/live/tape.html)** — tape machine from `3.75` to `30 ips` with magnetic hysteresis
- **[WD Echo](https://xbombjackx.github.io/werewolf-dynamics-releases/live/echo.html)** — motor-driven tape loop delay with 3 heads and a spring tank
- **[WD Brigade](https://xbombjackx.github.io/werewolf-dynamics-releases/live/brigade.html)** — bucket-brigade delay where delay time sets the clock rate and darkens repeats
- **[WD Spring](https://xbombjackx.github.io/werewolf-dynamics-releases/live/spring.html)** — steel spring reverb tank with natural chirp
- **[WD AX](https://xbombjackx.github.io/werewolf-dynamics-releases/live/ax.html)** — harmonic exciter plus dynamic sub-bass `Girth`
- **[WD 361](https://xbombjackx.github.io/werewolf-dynamics-releases/live/361.html)** — four-band upward compander encoder and decoder
- **[WD Span](https://xbombjackx.github.io/werewolf-dynamics-releases/live/span.html)** — transformer Side-channel stereo widener with exact mono fold
- **[WD Summer Channel](https://xbombjackx.github.io/werewolf-dynamics-releases/live/sumch.html)** — zero-latency five-console track channel with per-track component drift
- **[WD Summer](https://xbombjackx.github.io/werewolf-dynamics-releases/live/summer.html)** — summing bus amp modeling shared desk sag and transformer saturation
- **[WD Annihilator](https://xbombjackx.github.io/werewolf-dynamics-releases/live/annihilator.html)** — three-band saturator with eleven drive circuits (Triode, Diode, Iron, Tape, Pentode, Wavefolder, BJT Fuzz, and more) and `Match Bypass` autogain
- **[WD Damper](https://xbombjackx.github.io/werewolf-dynamics-releases/live/damper.html)** — resonance suppressor that pulls down narrow whistles without thinning vocal body
- **[WD Outboard](https://xbombjackx.github.io/werewolf-dynamics-releases/live/outboard.html)** — mastering converter simulator (`Reference Clean`, `Nickel/Iron`, `90s R-2R`, `Soft-Clip AD`)
- **[17 Sample-Locked A/B Audio Demos](https://xbombjackx.github.io/werewolf-dynamics-releases/demos/)** ([full website](https://xbombjackx.github.io/werewolf-dynamics-releases/)) — switch circuits mid-phrase with a 12 ms crossfade, loudness-matched.

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/mighty_bombjack)

## The 40 Plugins

**WD Opto** — optical leveling amp with two-stage photocell memory, tube (`WD-2A`) and solid-state (`WD-3A`) voicings, and THD/Iron/Tilt controls.

<img src="assets/wd-opto-front.png" width="340" alt="WD Opto faceplate">

**WD Mu** — tube variable-mu compressor with a push-pull triode stage, six time constants, front-panel Bias, and rear Unit 1–8 tube-pair selection.

<img src="assets/wd-mu-front.png" width="340" alt="WD Mu faceplate">

**WD FET** — JFET limiter with four circuit laws, three output stages (`Class A`, `Push-Pull`, `Triode`), microsecond attack, and a coupled All-Buttons ratio network.

<img src="assets/wd-fet-front.png" width="700" alt="WD FET faceplate">

**WD VCA** — stereo VCA bus compressor with Console Bus, RMS Punch, and Tilt Bus detectors around one gain cell.

<img src="assets/wd-vca-front.png" width="700" alt="WD VCA faceplate">

**WD Duress** — eight-curve compressor from `1:1` warm saturation up to opto-style `10:1` and `Nuke` brickwall limiting, with `Dist 2`/`Dist 3` modes and British Mode.

<img src="assets/wd-duress-front.png" width="700" alt="WD Duress faceplate">

**WD Clamp** — three reorderable compressor slots (`Opto`, `Mu`, `FET`, `VCA`) on one shared power rail, with live transfer curves and `-10 / -20 dB` input pads.

<img src="assets/wd-clamp-front.png" width="700" alt="WD Clamp faceplate">

**WD Tec** — passive program low/high shelf and midrange EQ sections with saturating magnetic inductors and push-pull tube makeup.

<img src="assets/wd-tec-front.png" width="700" alt="WD Tec faceplate">

**WD XQ** — parametric EQ switching between five circuits (clean digital, two British consoles, stepped American discrete, and a 1973 inductor design), with per-band dynamic EQ.

<img src="assets/wd-xq-front.png" width="714" alt="WD XQ faceplate">

**WD Pre** — seven preamp circuits behind one stepped gain stage (`Precision`, `Class A 73`, `Op-Amp 12`, `Tube 76`, `Porta`, `Clean E`, `Tube Tone`) with `Match` autogain.

<img src="assets/wd-pre-front.png" width="340" alt="WD Pre faceplate">

**WD Tape** — studio and portable magnetic tape machine modeling record electronics, hysteresis, bias oscillator, head bump, gap loss, and transport wow/flutter.

<img src="assets/wd-tape-front.png" width="700" alt="WD Tape faceplate">

**WD AX** — harmonic exciter that adds upper sidebands without moving the fundamental, plus decay-weighted low-end weight (`Girth`).

<img src="assets/wd-ax-front.png" width="340" alt="WD AX faceplate">

**WD 361** — four-band upward compander encoder and decoder with `A-Type`, `Broadband`, and treble `B-Type` modes.

<img src="assets/wd-361-front.png" width="340" alt="WD 361 faceplate">

**WD Strip** — channel strip putting 7 preamps, desk and parametric EQs, 5 compressor engines, gate, tilt, and a shared internal power supply in one window.

<img src="assets/wd-strip-front.png" width="820" alt="WD Strip faceplate">

**WD Summer Channel** — zero-latency track channel with five console voicings, per-track component drift, and loudness-neutral overdrive.

<img src="assets/wd-sumch-front.png" width="340" alt="WD Summer Channel faceplate">

**WD Summer** — summing bus partner that picks up channel count and power-rail sag from linked `WD Summer Channel` tracks.

<img src="assets/wd-summer-front.png" width="700" alt="WD Summer faceplate">

**WD Rack** — 8-slot 500-series chainer in one window with a pinned slot bar, compact Rack view, shared power-supply sag, neighbor bleed, bus-bar drop, two-way Macro 1–8 links, per-slot/master/PSU Delta, and optional rear External Frame 1–4 bridging.

<img src="assets/wd-rack-front.png" width="340" alt="WD Rack faceplate">

**WD Echo** — motor-driven magnetic tape loop delay with three repro heads, a physical splice, a spring reverb tank, and Forward/Palindrome/Reverse playback.

<img src="assets/wd-echo-front.png" width="700" alt="WD Echo faceplate">

**WD Brigade** — analog bucket-brigade delay where delay time sets the clock rate and naturally closes the filters into darker repeats.

<img src="assets/wd-brigade-front.png" width="340" alt="WD Brigade faceplate">

**WD Spring** — steel spring reverb across `Combo Pan`, `Studio Outboard`, and `Tall Console` tanks with natural spring chirp.

<img src="assets/wd-spring-front.png" width="340" alt="WD Spring faceplate">

**WD Span** — transformer stereo widener on the Side channel: heavy lows saturate and tighten toward center while the mono fold stays bit-exact.

<img src="assets/wd-span-front.png" width="340" alt="WD Span faceplate">

**WD Delta Send / Return** — auto-aligned chain difference monitor and clickless loudness-matched bypass for any third-party or WD plugin chain.

<img src="assets/wd-delta-send-front.png" width="220" alt="WD Delta Send faceplate"> <img src="assets/wd-delta-return-front.png" width="220" alt="WD Delta Return faceplate">

**WD Horse Girl** — two-channel collision controller (`LO / HI`, `MID / SIDE`, or `LEFT / RIGHT`) that glues or separates competing tracks with live zone meters.

<img src="assets/wd-horsegirl-front.png" width="620" alt="WD Horse Girl faceplate">

**WD Damper** — resonance suppressor that catches narrow whistles and ringing while leaving wide vocal and mix body alone.

<img src="assets/wd-damper-front.png" width="620" alt="WD Damper faceplate">

**WD Annihilator** — three-band saturation box with eleven drive circuits (`Triode`, `Iron`, `Tape`, `Class A`, `Op-Amp`, `Diode`, `Pentode`, `Wavefolder`, `BJT Fuzz`, and more) on one shared sagging rail, plus `Match` autogain.

<img src="assets/wd-annihilator-front.png" width="600" alt="WD Annihilator faceplate">

**WD VU** — calibrated analog VU and peak meter bridge with selectable studio headroom reference levels.

<img src="assets/wd-vu-front.png" width="280" alt="WD VU faceplate">

**WD 1B** — all-tube optical compressor with a 12 dB soft-knee LED/LDR cell, push-pull twin-triode stage, wideband transformer, and Fixed / Fix-Man / Manual timing.

<img src="assets/wd-1b-front.png" width="600" alt="WD 1B faceplate">

**WD T-Bar** — low-distortion mastering variable-mu tube compressor (`~0.035%` THD) with stepped 1.5:1–10:1 ratios, 0–1 ms lookahead inside a fixed 192-sample window, and Mid-Side routing.

<img src="assets/wd-tbar-front.png" width="600" alt="WD T-Bar faceplate">

**WD Berth** — 24-band sidechain ducker that clears space for a vocal or kick inside a busy track at zero latency. Key it from a DAW external sidechain, eight shared buses (`Bus A–H`), or `WD Outboard`'s Beacon send.

<img src="assets/wd-berth-front.png" width="600" alt="WD Berth faceplate">

**WD Outboard** — zero-latency mastering converter and line-stage simulator (`Reference Clean`, `Nickel/Iron`, `90s R-2R`, `Soft-Clip AD`) with a built-in Beacon sidechain send.

<img src="assets/wd-outboard-front.png" width="600" alt="WD Outboard faceplate">

**WD Transient** — broadband analog transient shaper with attack and sustain controls plus optional post-VCA soft clipping.

<img src="assets/wd-transient-front.png" width="600" alt="WD Transient faceplate">

**WD Dimension** — four-button stereo chorus using bucket-brigade delay lines, stereo cross-blend, and a mono-safe low end.

<img src="assets/wd-dimension-front.png" width="600" alt="WD Dimension faceplate">

**WD Airframe** — parallel air and presence EQ with selectable high air bands, a sub band, and harmonic sheen.

<img src="assets/wd-airframe-front.png" width="600" alt="WD Airframe faceplate">

**WD Sub** — analog subharmonic generator adding octave-down weight across two crossover bands with transformer drive.

<img src="assets/wd-sub-front.png" width="600" alt="WD Sub faceplate">

**WD Reel** — dual-deck tape flanger and automatic double-tracker with through-zero sweep, manual varispeed, and tape saturation.

<img src="assets/wd-reel-front.png" width="600" alt="WD Reel faceplate">

**WD MasterQ** — five-band mastering EQ (Stereo or Mid/Side) with clean and analog circuit curves and a reference curve matcher.

<img src="assets/wd-masterq-front.png" width="600" alt="WD MasterQ faceplate">

**WD Deck** — turntable transport effect with vinyl brake/spin-up curves, motor flutter, cartridge color, and surface noise.

<img src="assets/wd-deck-front.png" width="600" alt="WD Deck faceplate">

**WD Plate** — steel plate reverb with a variable damper pad, pre-delay, stereo width, and tube drive.

<img src="assets/wd-plate-front.png" width="600" alt="WD Plate faceplate">

**WD Loudness** — brings up quiet detail and body from underneath without squashing peaks or pumping. Runs `Full` or `3-Band`, with a `Clip` or `Open` ceiling, `Nickel` or `Steel` output iron, and 42 samples of latency.

<img src="assets/wd-loudness-front.png" width="600" alt="WD Loudness faceplate">

**WD Snakecharmer** — vocal de-esser that pulls harsh "S" sounds back with a plain clip-gain `Ess` fader instead of a crossover or compressor, with optional tape and nickel rounding on just the sibilants (`Mix 3ms` or live `Track 0ms` mode).

<img src="assets/wd-snakecharmer-front.png" width="600" alt="WD Snakecharmer faceplate">

## Requirements & Install

- **Windows 10 / 11 (64-bit VST3 + CLAP):** Run `WerewolfDynamics-v1.0.0-Windows-Installer.exe`, or copy the `.vst3` folders into `C:\Program Files\Common Files\VST3` and `.clap` files into `C:\Program Files\Common Files\CLAP`.
- **macOS 10.15+ (Universal `arm64 + x86_64`, VST3 + AU + CLAP):** Builds are not notarized yet. For `WerewolfDynamics-v1.0.0-macOS-universal.pkg` (installs to `/Library/Audio/Plug-Ins/{VST3,Components,CLAP}`), try to open the `.pkg`, then go to System Settings → Privacy & Security → Open Anyway (on macOS 14 and earlier, right-click → Open also works), and clear quarantine with `sudo xattr -dr com.apple.quarantine /Library/Audio/Plug-Ins/VST3 /Library/Audio/Plug-Ins/Components /Library/Audio/Plug-Ins/CLAP`. Or extract `wd-macos-universal.zip` into `~/Library/Audio/Plug-Ins/{VST3,Components,CLAP}` and run the `xattr` commands inside `INSTALL.txt`.
- **Linux x86_64 (Beta, VST3 + CLAP):** Needs glibc 2.35+ and X11 (`WebKit2GTK` is not required). Extract `WerewolfDynamics-v1.0.0-Linux-x86_64-VST3-CLAP.tar.gz` into `~/.vst3` and `~/.clap`. Tested on Ubuntu 22.04 with `pluginval` strictness 10, `clap-validator`, and Linux REAPER 7.86; distro and DAW feedback on the issue tracker is welcome.

## Upgrading from v0.9.x

`v1.0.0-beta` cleans up parameter layouts for 1.0, so saved `v0.9.x` automation lanes won't line up and old sessions can open at different levels or tone. Finish or bounce stems on active `v0.9.x` mixes before installing, and rescan your plugin folders once afterward.

## Host Notes

- **Latency & PDC:** Latency stays fixed during playback in `Mix` mode so DAW delay compensation stays put. Switching `Latency Mode` on `WD Pre`, `WD Tape`, `WD Damper`, `WD Reel`, `WD T-Bar`, or `WD Snakecharmer`, changing slots in `WD Rack`, or toggling `LOOK` (`0` vs. `850 ms`) on `WD Delta Return` updates reported delay. In `Tracking` mode, `WD Damper` (`Mode`/`Lookahead`) and `WD Tape` (`Quality`/`Flutter`) also adjust latency to keep tracking delay low. In Bitwig, use `WD Delta Return` as VST3 if you toggle `LOOK`.
- **Rear `LIFE [OFF | ON]` switch (35 hardware-modeled plugins):** `ON` (default) adds subtle hardware movement so repeated passes and stacked tracks don't render the exact same way twice (silent on zero input). `OFF` locks renders sample-for-sample for null tests and stem bounces.
- **Static AutoGain + `-> OUTPUT` / `-> LEVEL` bake:** Compressors, `WD Pre`, and `WD Annihilator` figure makeup gain from your knob positions instead of riding live level. On `WD 1B`, `WD FET`, `WD VCA`, `WD Duress`, `WD Horse Girl`, and `WD Loudness`, clicking `-> OUTPUT` bakes that offset straight into the Output knob and turns Auto off (`WD Pre` has the same button labeled `-> LEVEL`, baking into its Level knob).
- **Keyboard entry & UI controls:** Click a readout (or double-click a value) to type exact numbers (`k`, `kHz`, `Hz`, `dB`, `ms`, `s`, `%`). All 40 plugins have Light/Dark panels, `Undo`, and HiDPI zoom. Plugins with paired input/output controls also include `Link I/O`, and processors with a Mix control include `Mix Lock`.
- **Guides & measurements:** See the illustrated [Studio & Console Workflow Guide (PDF)](docs/WerewolfDynamics-Studio-Guide.pdf), [docs/CONSOLE_WORKFLOW_GUIDE.md](docs/CONSOLE_WORKFLOW_GUIDE.md), [docs/RACK_GUIDE.md](docs/RACK_GUIDE.md), [docs/PLUGIN_CHARACTER_GUIDE.md](docs/PLUGIN_CHARACTER_GUIDE.md), and [docs/ACCURACY.md](docs/ACCURACY.md).

## Bugs & License

Open an [issue](../../issues) with your DAW, sample rate, OS, and plugin version.

Free to use for personal and commercial music production. Please link here instead of re-hosting the binaries — see [LICENSE.txt](LICENSE.txt). Built with [JUCE](https://juce.com) and the Steinberg VST 3 SDK. VST is a registered trademark of Steinberg Media Technologies GmbH.
