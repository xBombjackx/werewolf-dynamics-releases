# demo/live — 22 Live Werewolf Dynamics Plugins in the Browser

Twenty-two standalone single-track engines from the Werewolf Dynamics suite — their real `Source/dsp/` cores compiled to WebAssembly — run live in an AudioWorklet right in your browser (`Opto`, `Mu`, `1B`, `T-Bar`, `FET`, `VCA`, `Duress`, `Pre`, `Tec`, `XQ`, `Tape`, `AX`, `361`, `Echo`, `Spring`, `Brigade`, `Span`, `Sum Ch`, `Summer`, `Annihilator`, `Damper`, and `Outboard`). Visitors turn the real controls while built-in stems or dragged-and-dropped local clips play.

This is possible because every `Source/dsp/` core is JUCE-free by design; each shim under `wasm/` re-provides only the lightweight plugin-wrapper glue (smoothers, polyphase resamplers, aligned dry, autogain) in plain C++.

### Excluded Modules (8)
Eight plugins are omitted from standalone single-track browser demos because their core function requires cross-instance DAW routing or combines engines already playable above:
- Cross-instance & utility monitors (`6`): `WD Rack` (session chassis coordinator), `WD VU` (level meter), `WD Delta Send` / `WD Delta Return` (matched send/return pair), `WD Berth` & `WD Horse Girl` (two-track cross-instance unmasking/collision).
- Composite multi-slot hosts (`2`): `WD Strip` and `WD Clamp` (combine individual Pre/EQ/Comp cores already live in the 22 single-module demos).

## Pieces

| file | role |
|---|---|
| `wasm/*Wasm.cpp` | 22 C ABI shims wrapping each JUCE-free DSP core (`wd_prepare/reset/set_param/process/io_l/io_r/meter/latency`) |
| `wasm/WasmDsp.h` | minimal replacements for JUCE utilities (`LinearSmoother`, `HalfBand2x` resampler, `AlignDelay`, anti-denormal dither) |
| `wasm/CMakeLists.txt` | standalone emscripten project defining all 22 `wd_wasm_module()` targets |
| `wd-worklet.js` | generic AudioWorkletProcessor instantiating any wd-shim `.wasm` |
| `wd-live-page.js` | shared UI runner (transport, stems, knobs, switches, presets, meters, 22-module nav) used by the 14 new pages |
| `*.html` + `wd-*.wasm` | all 22 live interactive pages + compiled WebAssembly binaries verified by `demo/tools/verifywasm-all.mjs` & `test/test_r4_wasm_demos.js` |
| `../player/` (`/player/`) | static multi-variant A/B stem comparison player consuming offline loudness-matched WAV renders produced by `demo/tools/renderdemos.ps1` |

## Build

One-time toolchain:

```powershell
git clone https://github.com/emscripten-core/emsdk C:\tools\emsdk
C:\tools\emsdk\emsdk.bat install latest
C:\tools\emsdk\emsdk.bat activate latest
```

Then:

```powershell
pwsh demo/tools/buildwasm.ps1     # emcmake -> build-wasm/ -> demo/live/wd-*.wasm (all 22 modules)
```

## Run locally

Worklets don't load from `file://`. Serve the demo root so `../src/cuts/`
resolves (the stems are local audio stems, gitignored — the page needs a
checkout that has them):

```powershell
python -m http.server 8000 -d demo
# http://localhost:8000/live/     (22 live AudioWorklet Wasm demos)
# http://localhost:8000/player/   (static A/B stem comparison player)
```

No COOP/COEP headers needed — the worklet instantiates a bare `.wasm` by
hand, no SharedArrayBuffer, no emscripten JS glue.

## Verification — run before shipping a change

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\build.ps1
pwsh demo/tools/paritygate.ps1
```

`demo/tools/paritygate.ps1` parity-gates all 22 live Wasm engines (`*ShimRender` vs `DemoRender* --float` for Leg A, and `verifywasm.mjs` / `verifywasm-all.mjs` for Leg B + perf).

- **Leg A (bit-exact)**: native shim vs `DemoRenderOpto --float` at 192 kHz,
  where the stage policy runs zero resampler stages on both sides. 10 cases
  (sidechain, both models, cal, tilt, iron, limit, mix/trims, autogain);
  gate = any nonzero sample fails. Two things make this possible:
  - the bench feeds the shim **APVTS-effective values** (JUCE stores knobs
    through a float normalize/denormalize round trip — skewed ranges like
    Attack land on 0.9999999f, not 1.0f; see `apvtsEffectiveValue`)
  - `DemoRender --float` writes 32-bit float WAVs (24-bit quantization
    otherwise floors the comparison at ~1 LSB)
- **Leg B (tolerance)**: the actual `wd-opto.wasm` in Node vs the native
  shim, `--raw` values both sides. Gates rms < −100 / max < −80 dBFS;
  measured ≈ −225/−162 dBFS (MSVC vs emscripten libm last-ulp drift, and the
  GR loop is contractive).
- **Perf + denormals**: 48 kHz full oversampled path ≈ 3.6 % of one core
  (28× real time). WASM has no FTZ/DAZ, so the shim adds a ±1e-20 alternating
  dither at the input (`denorm` param, on by default); the gate asserts
  20 s of silence costs ≤ 2× program material.

Browser smoke: `http://localhost:8000/live/?smoke` auto-plays and mirrors
the verdict into the page title (used by the CDP check below), or by hand —
play, watch the GR needle move, click POWER for the loudness-matched A/B,
sweep every knob listening for zipper noise. Verified via puppeteer-core +
Edge on 2026-07-16: engine up, GR tracking, SLAM + POWER A/B clean, console
clean. Note: plain `msedge --headless --dump-dom` freezes page async work —
drive it over CDP instead.

## Adding a module

1. `wasm/MuWasm.cpp`: transcribe that module's engine recipe (the strip's
   `CompSlot.h` paths are the distilled sources) around its JUCE-free core,
   same eight exports.
2. One line in `wasm/CMakeLists.txt`: `wd_wasm_module(wd-mu MuWasm.cpp)`.
3. A native bench target in `cmake/wasmshim.cmake` for its Leg A.
4. A page entry — `wd-worklet.js` is already module-agnostic.

## Deliberate scope cuts (v1)

- `model/unit/pair` apply at `wd_reset()`, not mid-stream via crossfade —
  the plugin's warm topology-fade machinery is `CompSlot.h` lines 543-580 if
  ever wanted.
- The resampler's sub-sample latency residue is uncompensated (the plugin
  uses JUCE's integer-latency mode). Audible consequence: none at Mix 100 %;
  a slight comb only during the 30 ms POWER fade or at partial Mix.
- Meters post at ~30 Hz over the worklet port — no shared memory.
