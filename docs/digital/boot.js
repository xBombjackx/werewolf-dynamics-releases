// boot.js — web host for the Werewolf Digital EQ demo page.
//
// Loaded as a classic script (before the UI's inline module evaluates), it
// impersonates the JUCE WebView2 backend: window.__JUCE__ plus the state
// objects dist/juce/index.js hands to the UI. The DSP is the same PrismEq
// core as the plugin, compiled to wasm — one instance in an AudioWorklet
// for sound, one on this thread for response curves.
(() => {
  'use strict';

  // ------------------------------------------------------------ param store
  // Normalised values keyed by APVTS param id, same skew math as the UI.
  const RANGES = {
    freq:  { min: 10, max: 30000, centre: 1000 },
    gain:  { min: -30, max: 30 },
    q:     { min: 0.025, max: 40, centre: 1 },
    slope: { min: 6, max: 96, centre: 24 },
    gpan:  { min: -100, max: 100 },
    input: { min: -18, max: 18 },
    output:{ min: -24, max: 12 },
    mix:   { min: 0, max: 100 },
    listen:{ min: 0, max: 24 },
    gainscale: { min: 0, max: 200 },
    dynrange:  { min: -24, max: 24 },
    dynratio:  { min: 1, max: 20, centre: 4 },
    dynknee:   { min: 0, max: 24 },
    dynthresh: { min: -60, max: 0 },
    dynatk:    { min: 0.05, max: 250, centre: 20 },
    dynrel:    { min: 1, max: 2500, centre: 150 },
    dynlink:   { min: 0, max: 100 },
    dynscfreq: { min: 10, max: 30000, centre: 1000 },
    satdrive:  { min: 0, max: 100 },
    tsamount:  { min: 0, max: 100 },
    spectralrange:     { min: -30, max: 0 },
    spectralthreshold: { min: -60, max: 12 },
    spectralattack:    { min: 0.1, max: 100, centre: 2 },
    spectralrelease:   { min: 5, max: 1000, centre: 50 },
    spectraltilt:      { min: -6, max: 6 },
    spectralcoupling:  { min: 0, max: 100 },
    spectralsense:     { min: -24, max: 24 },
    splitamount:       { min: 0, max: 100 },
    splitbias:         { min: -100, max: 100 },
    splittilt:         { min: -100, max: 100 },
    liftthresh:        { min: -60, max: 0 },
    matchamount:       { min: 0, max: 200 },
    matchbands:        { min: 2, max: 16 },
  };
  const skewOf = r => r.centre
    ? Math.log(0.5) / Math.log((r.centre - r.min) / (r.max - r.min)) : 1;
  const fromNorm = (r, p) => {
    p = Math.min(1, Math.max(0, p));
    const s = skewOf(r);
    if (s !== 1 && p > 0) p = Math.exp(Math.log(p) / s);
    return r.min + (r.max - r.min) * p;
  };
  const toNorm = (r, v) => {
    let p = Math.min(1, Math.max(0, (v - r.min) / (r.max - r.min)));
    const s = skewOf(r);
    if (s !== 1 && p > 0) p = Math.pow(p, s);
    return p;
  };

  const CHOICES = { shape: 11, chan: 5, listenchan: 5, channelmode: 3,
                    phase: 3, lpres: 4, quality: 3, chassis: 4, unit: 8,
                    oversampling: 3, matchcapturemode: 3,
                    dynsc: 2, lookahead: 4, satmodel: 3, tsmode: 3,
                    spectraldensity: 3, spectralmode: 3, mode: 6 };
  const suffixOf = id => (id.match(/^b\d+(.*)$/) || [null, id])[1];
  const comboDefault = id => (suffixOf(id) === 'spectraldensity' || id === 'quality') ? 0.5 : 0;

  const sliderDefault = id => {
    switch (suffixOf(id)) {
      case 'freq': return toNorm(RANGES.freq, 1000);
      case 'gain': return 0.5;
      case 'q': return toNorm(RANGES.q, 1);
      case 'slope': return toNorm(RANGES.slope, 12);
      case 'gpan': return 0.5;
      case 'input': return toNorm(RANGES.input, 0);
      case 'output': return toNorm(RANGES.output, 0);
      case 'mix': return 1;
      case 'gainscale': return toNorm(RANGES.gainscale, 100);
      case 'dynrange': return 0.5;
      case 'dynratio': return toNorm(RANGES.dynratio, 20);
      case 'dynknee': return toNorm(RANGES.dynknee, 6);
      case 'dynthresh': return toNorm(RANGES.dynthresh, -30);
      case 'dynatk': return 0.5;
      case 'dynrel': return 0.5;
      case 'dynlink': return 1;
      case 'dynscfreq': return toNorm(RANGES.dynscfreq, 1000);
      case 'satdrive': return toNorm(RANGES.satdrive, 25);
      case 'tsamount': return toNorm(RANGES.tsamount, 50);
      case 'spectralrange': return toNorm(RANGES.spectralrange, -12);
      case 'spectralthreshold': return toNorm(RANGES.spectralthreshold, -30);
      case 'spectralattack': return toNorm(RANGES.spectralattack, 2);
      case 'spectralrelease': return toNorm(RANGES.spectralrelease, 50);
      case 'spectraltilt': return 0.5;
      case 'spectralcoupling': return toNorm(RANGES.spectralcoupling, 30);
      case 'spectralsense': return 0.5;
      case 'splitamount': return toNorm(RANGES.splitamount, 50);
      case 'splitbias': return toNorm(RANGES.splitbias, 50);
      case 'splittilt': return 0.5;
      case 'liftthresh': return toNorm(RANGES.liftthresh, -30);
      case 'matchamount': return 0.5;
      case 'matchbands': return toNorm(RANGES.matchbands, 8);
      default: return 0;
    }
  };
  const toggleDefault = id => {
    const s = suffixOf(id);
    return id === 'power' || s === 'dynauto' || s === 'dynscfreqtrack';
  };

  const values = new Map(); // id -> normalised (sliders/combos) or bool
  const listeners = new Map(); // id -> Map(token -> cb)
  let nextListenerId = 1;
  const fire = id => {
    const m = listeners.get(id);
    if (!m) return;
    for (const cb of m.values()) cb();
  };
  const listen = (id, cb) => {
    if (!listeners.has(id)) listeners.set(id, new Map());
    const tok = nextListenerId++;
    listeners.get(id).set(tok, cb);
    return tok;
  };
  const unlisten = (id, tok) => {
    const m = listeners.get(id);
    if (m) m.delete(tok);
  };

  const sliderStates = {}, comboStates = {}, toggleStates = {};
  const webSettings = { theme: 'dark', uiScale: 1.0, tooltips: true };
  let activePresetName = 'Init';
  const WEB_FACTORY_PRESETS = {
    'Vocal Presence': {
      b1on: true, b1shape: 4, b1freq: 90, b1slope: 18, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 240, b2gain: -2.5, b2q: 1.4,
      b3on: true, b3shape: 0, b3freq: 5500, b3gain: 0.0, b3q: 3.2,
      b3mode: 4, b3dynon: true, b3dynrange: -4.5, b3dynratio: 4.0, b3dynknee: 6.0, b3dynauto: true, b3dynatk: 3.0, b3dynrel: 80.0,
      b4on: true, b4shape: 2, b4freq: 10000, b4gain: 2.5, b4q: 0.71,
    },
    'Master Air & Sub Trim': {
      b1on: true, b1shape: 4, b1freq: 28, b1slope: 24, b1q: 0.71,
      b2on: true, b2shape: 4, b2freq: 110, b2slope: 12, b2q: 0.71, b2chan: 4,
      b3on: true, b3shape: 0, b3freq: 120, b3gain: 0.8, b3q: 0.8,
      b4on: true, b4shape: 2, b4freq: 12000, b4gain: 1.5, b4q: 0.71,
    },
    'Acoustic De-Box': {
      b1on: true, b1shape: 4, b1freq: 75, b1slope: 12, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 220, b2gain: -1.5, b2q: 2.0,
      b2mode: 4, b2dynon: true, b2dynrange: -3.5, b2dynratio: 3.5, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 15.0, b2dynrel: 160.0,
      b3on: true, b3shape: 0, b3freq: 480, b3gain: -2.0, b3q: 2.4,
      b4on: true, b4shape: 2, b4freq: 8000, b4gain: 2.0, b4q: 0.71,
    },
    'Dynamic De-Harsh': {
      b1on: true, b1shape: 0, b1freq: 2800, b1gain: 0.0, b1q: 2.6,
      b1mode: 4, b1dynon: true, b1dynrange: -5.0, b1dynratio: 5.0, b1dynknee: 6.0, b1dynauto: true, b1dynatk: 4.0, b1dynrel: 90.0,
      b2on: true, b2shape: 0, b2freq: 4600, b2gain: 0.0, b2q: 3.2,
      b2mode: 4, b2dynon: true, b2dynrange: -5.5, b2dynratio: 5.0, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 3.0, b2dynrel: 80.0,
      b3on: true, b3shape: 0, b3freq: 7200, b3gain: 0.0, b3q: 3.5,
      b3mode: 4, b3dynon: true, b3dynrange: -4.5, b3dynratio: 4.5, b3dynknee: 6.0, b3dynauto: true, b3dynatk: 2.0, b3dynrel: 70.0,
    },
    'Bass Tightener': {
      b1on: true, b1shape: 4, b1freq: 32, b1slope: 24, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 85, b2gain: 0.0, b2q: 1.8,
      b2mode: 4, b2dynon: true, b2dynrange: -4.0, b2dynratio: 4.0, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 12.0, b2dynrel: 140.0,
      b3on: true, b3shape: 0, b3freq: 280, b3gain: -2.5, b3q: 1.6,
      b4on: true, b4shape: 0, b4freq: 900, b4gain: 2.0, b4q: 1.4,
    },
  };
  const lockedParams = new Set();
  const undoStack = [];
  const redoStack = [];
  let morphX = 0;
  let morphY = 0;
  let morphGestureActive = false;
  let gestureDepth = 0;
  let gestureStart = null;
  let suppressUndo = false;

  const buildWebPresetState = () => {
    const userList = Array.from(userPresets.keys())
      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
      .map(n => ({ name: n, factory: false }));
    return {
      presets: [
        { name: 'Init', factory: true },
        ...Object.keys(WEB_FACTORY_PRESETS).map(n => ({ name: n, factory: true })),
        ...userList,
      ],
      currentPreset: activePresetName,
      activeSlot,
      canUndo: undoStack.length > 0,
      canRedo: redoStack.length > 0,
      morphX,
      morphY,
      locks: Array.from(lockedParams),
    };
  };
  const resetWebDefaults = () => {
    for (const id of values.keys()) {
      if (toggleStates[id]) toggleStates[id].setValue(toggleDefault(id));
      else if (comboStates[id]) comboStates[id].setChoiceIndex((suffixOf(id) === 'spectraldensity' || id === 'quality') ? 1 : 0);
      else if (sliderStates[id]) sliderStates[id].setNormalisedValue(sliderDefault(id));
      else {
        const suf = suffixOf(id);
        if (CHOICES[suf]) values.set(id, comboDefault(id));
        else if (RANGES[suf]) values.set(id, sliderDefault(id));
        else values.set(id, toggleDefault(id));
        fire(id);
      }
    }
  };

  // ------------------------------------------------ Slots & Presets (memory)
  const FACTORY_PRESET_ORDER = [
    'Init / Flat',
    'Vocal Presence',
    'Master Air & Sub Trim',
    'Acoustic De-Box',
    'Dynamic De-Harsh',
    'Bass Tightener',
  ];
  const FACTORY_PRESET_OVERRIDES = {
    'Init / Flat': {},
    'Vocal Presence': {
      b1on: true, b1shape: 4, b1freq: 90, b1slope: 18, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 240, b2gain: -2.5, b2q: 1.4,
      b3on: true, b3shape: 0, b3freq: 5500, b3gain: 0.0, b3q: 3.2,
      b3mode: 4, b3dynon: true, b3dynrange: -4.5, b3dynratio: 4.0, b3dynknee: 6.0, b3dynauto: true, b3dynatk: 3.0, b3dynrel: 80.0,
      b4on: true, b4shape: 2, b4freq: 10000, b4gain: 2.5, b4q: 0.71,
    },
    'Master Air & Sub Trim': {
      b1on: true, b1shape: 4, b1freq: 28, b1slope: 24, b1q: 0.71,
      b2on: true, b2shape: 4, b2freq: 110, b2slope: 12, b2q: 0.71, b2chan: 4,
      b3on: true, b3shape: 0, b3freq: 120, b3gain: 0.8, b3q: 0.8,
      b4on: true, b4shape: 2, b4freq: 12000, b4gain: 1.5, b4q: 0.71,
    },
    'Acoustic De-Box': {
      b1on: true, b1shape: 4, b1freq: 75, b1slope: 12, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 220, b2gain: -1.5, b2q: 2.0,
      b2mode: 4, b2dynon: true, b2dynrange: -3.5, b2dynratio: 3.5, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 15.0, b2dynrel: 160.0,
      b3on: true, b3shape: 0, b3freq: 480, b3gain: -2.0, b3q: 2.4,
      b4on: true, b4shape: 2, b4freq: 8000, b4gain: 2.0, b4q: 0.71,
    },
    'Dynamic De-Harsh': {
      b1on: true, b1shape: 0, b1freq: 2800, b1gain: 0.0, b1q: 2.6,
      b1mode: 4, b1dynon: true, b1dynrange: -5.0, b1dynratio: 5.0, b1dynknee: 6.0, b1dynauto: true, b1dynatk: 4.0, b1dynrel: 90.0,
      b2on: true, b2shape: 0, b2freq: 4600, b2gain: 0.0, b2q: 3.2,
      b2mode: 4, b2dynon: true, b2dynrange: -5.5, b2dynratio: 5.0, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 3.0, b2dynrel: 80.0,
      b3on: true, b3shape: 0, b3freq: 7200, b3gain: 0.0, b3q: 3.5,
      b3mode: 4, b3dynon: true, b3dynrange: -4.5, b3dynratio: 4.5, b3dynknee: 6.0, b3dynauto: true, b3dynatk: 2.0, b3dynrel: 70.0,
    },
    'Bass Tightener': {
      b1on: true, b1shape: 4, b1freq: 32, b1slope: 24, b1q: 0.71,
      b2on: true, b2shape: 0, b2freq: 85, b2gain: 0.0, b2q: 1.8,
      b2mode: 4, b2dynon: true, b2dynrange: -4.0, b2dynratio: 4.0, b2dynknee: 6.0, b2dynauto: true, b2dynatk: 12.0, b2dynrel: 140.0,
      b3on: true, b3shape: 0, b3freq: 280, b3gain: -2.5, b3q: 1.6,
      b4on: true, b4shape: 0, b4freq: 900, b4gain: 2.0, b4q: 1.4,
    },
  };
  const isExcludedParam = id =>
    id === 'power' || id === 'matchcapturemode' || id === 'matchapply';
  const defaultValueFor = id => {
    const suf = suffixOf(id);
    if (toggleStates[id] || suf === 'on' || suf === 'mute' || suf === 'dynon' || suf === 'dynauto'
        || suf === 'dynscfreqtrack' || suf === 'saton' || suf === 'spectralon'
        || id === 'autogain' || id === 'delta' || id === 'power')
      return toggleDefault(id);
    if (comboStates[id] || CHOICES[suf]) return comboDefault(id);
    return sliderDefault(id);
  };
  const isDiscreteParam = id => {
    const suf = suffixOf(id);
    return !!toggleStates[id] || !!comboStates[id] || !!CHOICES[suf]
      || suf === 'on' || suf === 'mute' || suf === 'dynon' || suf === 'dynauto'
      || suf === 'dynscfreqtrack' || suf === 'saton' || suf === 'spectralon'
      || id === 'autogain' || id === 'delta' || id === 'power' || id === 'matchapply';
  };
  const captureValues = () => {
    const snap = new Map();
    for (const [k, v] of values.entries()) {
      if (!isExcludedParam(k)) snap.set(k, v);
    }
    return snap;
  };
  const snapsDiffer = (a, b) => {
    if (!a || !b) return true;
    const keys = new Set([...a.keys(), ...b.keys()]);
    for (const k of keys) {
      if (isExcludedParam(k)) continue;
      const va = a.has(k) ? a.get(k) : defaultValueFor(k);
      const vb = b.has(k) ? b.get(k) : defaultValueFor(k);
      if (typeof va === 'boolean' || typeof vb === 'boolean') {
        if (!!va !== !!vb) return true;
      } else if (Math.abs((Number(va) || 0) - (Number(vb) || 0)) > 1e-5) {
        return true;
      }
    }
    return false;
  };
  const pushUndo = snap => {
    if (!snap) return;
    if (undoStack.length && !snapsDiffer(undoStack[undoStack.length - 1], snap)) return;
    undoStack.push(snap);
    if (undoStack.length > 50) undoStack.shift();
    redoStack.length = 0;
  };
  const applyValuesMap = (snap, respectLocks = false) => {
    for (const k of Array.from(values.keys())) {
      if (isExcludedParam(k)) continue;
      if (respectLocks && lockedParams.has(k)) continue;
      values.set(k, defaultValueFor(k));
    }
    if (snap) {
      for (const [k, v] of snap.entries()) {
        if (isExcludedParam(k)) continue;
        if (respectLocks && lockedParams.has(k)) continue;
        values.set(k, v);
      }
    }
    for (const id of listeners.keys()) {
      if (!isExcludedParam(id)) fire(id);
    }
    scheduleSync();
    responseDirty = true;
  };
  const applyFactoryPreset = name => {
    const overrides = FACTORY_PRESET_OVERRIDES[name];
    if (!overrides) return false;
    for (const k of Array.from(values.keys())) {
      if (!isExcludedParam(k)) values.set(k, defaultValueFor(k));
    }
    for (const [k, raw] of Object.entries(overrides)) {
      if (isExcludedParam(k)) continue;
      const suf = suffixOf(k);
      if (typeof raw === 'boolean') {
        values.set(k, raw);
      } else if (CHOICES[suf]) {
        const n = CHOICES[suf];
        values.set(k, n > 1 ? Math.min(1, Math.max(0, raw / (n - 1))) : 0);
      } else if (RANGES[suf]) {
        values.set(k, toNorm(RANGES[suf], raw));
      } else {
        values.set(k, raw);
      }
    }
    for (const id of listeners.keys()) {
      if (!isExcludedParam(id)) fire(id);
    }
    scheduleSync();
    responseDirty = true;
    return true;
  };
  const isFactoryName = raw => {
    const clean = String(raw || '').trim().toLowerCase();
    return clean === 'init' || clean === 'default'
      || (clean !== '' && FACTORY_PRESET_ORDER.some(f => f.toLowerCase() === clean));
  };
  const findFactoryName = raw => {
    const clean = String(raw || '').trim().toLowerCase();
    return FACTORY_PRESET_ORDER.find(f => f.toLowerCase() === clean) || null;
  };
  const isSafePresetName = raw => {
    const name = String(raw || '').trim();
    if (!name || name === '.' || name === '..' || name.indexOf('..') >= 0) return false;
    if (/[\/\\:<>\"|?*]/.test(name) || name.charAt(name.length - 1) === '.') return false;
    for (let i = 0; i < name.length; ++i) {
      const code = name.charCodeAt(i);
      if (code < 0x20 || code === 0x7f) return false;
    }
    if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\.|$)/i.test(name)) return false;
    return true;
  };

  const slots = [new Map(), new Map(), new Map(), new Map()];
  let activeSlot = 0;
  const slotPopulated = [true, false, false, false];
  const userPresets = new Map();

  const host = {
    sliderState(id) {
      if (!sliderStates[id]) {
        if (!values.has(id)) values.set(id, sliderDefault(id));
        const r = RANGES[suffixOf(id)] || { min: 0, max: 1 };
        const defScaled = fromNorm(r, sliderDefault(id));
        sliderStates[id] = {
          properties: {
            start: r.min,
            end: r.max,
            skew: skewOf(r),
            defaultValue: defScaled,
            name: id,
            label: '',
            interval: 0,
            numSteps: 1000,
          },
          getNormalisedValue: () => values.get(id),
          getScaledValue: () => fromNorm(r, values.get(id)),
          setNormalisedValue: v => {
            v = Math.min(1, Math.max(0, v));
            if (values.get(id) === v) return;
            if (!suppressUndo && !morphGestureActive && gestureDepth === 0) {
              pushUndo(captureValues());
            }
            values.set(id, v);
            slots[activeSlot] = captureValues();
            slotPopulated[activeSlot] = true;
            fire(id);
            scheduleSync();
          },
          sliderDragStarted: () => {
            if (gestureDepth++ === 0) gestureStart = captureValues();
          },
          sliderDragEnded: () => {
            if (gestureDepth > 0 && --gestureDepth === 0) {
              const nowSnap = captureValues();
              if (!suppressUndo && !morphGestureActive && gestureStart && snapsDiffer(gestureStart, nowSnap)) {
                pushUndo(gestureStart);
              }
              gestureStart = null;
              slots[activeSlot] = nowSnap;
              slotPopulated[activeSlot] = true;
            }
          },
          valueChangedEvent: {
            addListener: cb => listen(id, cb),
            removeListener: tok => unlisten(id, tok),
          },
        };
      }
      return sliderStates[id];
    },
    comboState(id) {
      if (!comboStates[id]) {
        if (!values.has(id)) values.set(id, comboDefault(id));
        const n = CHOICES[suffixOf(id)] || 2;
        comboStates[id] = {
          get value() { return values.get(id); },
          setChoiceIndex: i => {
            const v = n > 1 ? Math.min(1, Math.max(0, i / (n - 1))) : 0;
            if (values.get(id) === v) return;
            if (!suppressUndo && !morphGestureActive && gestureDepth === 0) {
              pushUndo(captureValues());
            }
            values.set(id, v);
            slots[activeSlot] = captureValues();
            slotPopulated[activeSlot] = true;
            fire(id);
            scheduleSync();
          },
          valueChangedEvent: {
            addListener: cb => listen(id, cb),
            removeListener: tok => unlisten(id, tok),
          },
        };
      }
      return comboStates[id];
    },
    toggleState(id) {
      if (!toggleStates[id]) {
        if (!values.has(id)) values.set(id, toggleDefault(id));
        toggleStates[id] = {
          getValue: () => !!values.get(id),
          setValue: v => {
            if (!!values.get(id) === !!v) return;
            if (!suppressUndo && !morphGestureActive && gestureDepth === 0) {
              pushUndo(captureValues());
            }
            values.set(id, !!v);
            slots[activeSlot] = captureValues();
            slotPopulated[activeSlot] = true;
            fire(id);
            scheduleSync();
          },
          valueChangedEvent: {
            addListener: cb => listen(id, cb),
            removeListener: tok => unlisten(id, tok),
          },
        };
      }
      return toggleStates[id];
    },
    nativeFunction(name) {
      if (name === 'requestResponse') return async () => { responseDirty = true; };
      if (name === 'getUiState') return async () => ({
        build: 'web demo · wasm core',
        sampleRate: audio.ctx ? audio.ctx.sampleRate : 48000,
        activeSlot,
        slotPopulated: slotPopulated.slice(),
        factoryPresets: FACTORY_PRESET_ORDER.slice(),
      });
      if (name === 'listPresets') return async () => {
        const userList = Array.from(userPresets.keys()).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
        return FACTORY_PRESET_ORDER.concat(userList);
      };
      if (name === 'savePreset') return async rawName => {
        const clean = String(rawName || '').trim();
        if (!isSafePresetName(clean) || isFactoryName(clean)) return false;
        userPresets.set(clean, captureValues());
        return true;
      };
      if (name === 'loadPreset') return async rawName => {
        const clean = String(rawName || '').trim();
        const factoryMatch = findFactoryName(clean);
        if (factoryMatch) return applyFactoryPreset(factoryMatch);
        for (const [k, snap] of userPresets.entries()) {
          if (k.toLowerCase() === clean.toLowerCase()) {
            applyValuesMap(snap);
            return true;
          }
        }
        return false;
      };
      if (name === 'deletePreset') return async rawName => {
        const clean = String(rawName || '').trim();
        if (!clean || isFactoryName(clean)) return false;
        return userPresets.delete(clean);
      };
      if (name === 'selectSlot') return async idx => {
        const next = Number(idx);
        if (!Number.isInteger(next) || next < 0 || next >= 4)
          return { ok: false, activeSlot, slotPopulated: slotPopulated.slice() };
        slots[activeSlot] = captureValues();
        slotPopulated[activeSlot] = true;
        if (next !== activeSlot) {
          activeSlot = next;
          if (slots[next]) applyValuesMap(slots[next]);
          else {
            slots[next] = captureValues();
            slotPopulated[next] = true;
          }
        }
        return { ok: true, activeSlot, slotPopulated: slotPopulated.slice() };
      };
      if (name === 'copySlot') return async (srcIdx, dstIdx) => {
        const s = Number(srcIdx), d = Number(dstIdx);
        if (!Number.isInteger(s) || !Number.isInteger(d) || s < 0 || s >= 4 || d < 0 || d >= 4)
          return { ok: false, activeSlot, slotPopulated: slotPopulated.slice() };
        slots[activeSlot] = captureValues();
        slotPopulated[activeSlot] = true;
        if (!slots[s]) return { ok: false, activeSlot, slotPopulated: slotPopulated.slice() };
        slots[d] = new Map(slots[s]);
        slotPopulated[d] = true;
        if (d === activeSlot) applyValuesMap(slots[d]);
        return { ok: true, activeSlot, slotPopulated: slotPopulated.slice() };
      };
      if (name === 'wdGetGlobalSettings') return async () => ({ ...webSettings });
      if (name === 'wdSetGlobalSetting') return async (key, val) => {
        if (key === 'theme' || key === 'uiScale' || key === 'tooltips') webSettings[key] = val;
        return true;
      };
      if (name === 'wdGetPresetState') return async () => buildWebPresetState();
      if (name === 'wdLoadPreset') return async (presetName) => {
        const req = typeof presetName === 'string' ? presetName.trim() : '';
        const reqLower = req.toLowerCase();
        if (reqLower === 'init' || reqLower === 'init / flat' || reqLower === 'default') {
          pushUndo(captureValues());
          suppressUndo = true;
          try { applyValuesMap(new Map(), true); } finally { suppressUndo = false; }
          slots[activeSlot] = captureValues();
          slotPopulated[activeSlot] = true;
          activePresetName = 'Init';
          return { ok: true, state: buildWebPresetState() };
        }
        const facKey = Object.keys(WEB_FACTORY_PRESETS).find(k => k.toLowerCase() === reqLower) || null;
        if (facKey) {
          const spec = WEB_FACTORY_PRESETS[facKey];
          const target = new Map();
          for (const [pid, pval] of Object.entries(spec)) {
            if (isExcludedParam(pid)) continue;
            const suf = suffixOf(pid);
            if (typeof pval === 'boolean' || toggleStates[pid]) {
              target.set(pid, !!pval);
            } else if (CHOICES[suf] || comboStates[pid]) {
              const n = CHOICES[suf] || 2;
              target.set(pid, n > 1 ? Math.min(1, Math.max(0, Math.round(pval) / (n - 1))) : 0);
            } else {
              const r = RANGES[suf] || { min: 0, max: 1 };
              target.set(pid, toNorm(r, pval));
            }
          }
          pushUndo(captureValues());
          suppressUndo = true;
          try { applyValuesMap(target, true); } finally { suppressUndo = false; }
          slots[activeSlot] = captureValues();
          slotPopulated[activeSlot] = true;
          activePresetName = facKey;
          return { ok: true, state: buildWebPresetState() };
        }
        for (const [k, snap] of userPresets.entries()) {
          if (k.toLowerCase() === reqLower) {
            pushUndo(captureValues());
            suppressUndo = true;
            try { applyValuesMap(snap, true); } finally { suppressUndo = false; }
            slots[activeSlot] = captureValues();
            slotPopulated[activeSlot] = true;
            activePresetName = k;
            return { ok: true, state: buildWebPresetState() };
          }
        }
        return { ok: false, state: buildWebPresetState() };
      };
      if (name === 'wdSavePreset') return async rawName => {
        const clean = String(rawName || '').trim();
        if (!isSafePresetName(clean) || isFactoryName(clean))
          return { ok: false, state: buildWebPresetState() };
        userPresets.set(clean, captureValues());
        activePresetName = clean;
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdDeletePreset') return async rawName => {
        const clean = String(rawName || '').trim();
        if (!clean || isFactoryName(clean))
          return { ok: false, state: buildWebPresetState() };
        const cleanLower = clean.toLowerCase();
        for (const k of Array.from(userPresets.keys())) {
          if (k.toLowerCase() === cleanLower) {
            userPresets.delete(k);
            if (activePresetName.toLowerCase() === cleanLower) activePresetName = 'Init';
            return { ok: true, state: buildWebPresetState() };
          }
        }
        return { ok: false, state: buildWebPresetState() };
      };
      if (name === 'wdSelectSlot') return async idx => {
        const next = Number(idx);
        if (!Number.isInteger(next) || next < 0 || next >= 4)
          return { ok: false, state: buildWebPresetState() };
        const live = captureValues();
        slots[activeSlot] = live;
        slotPopulated[activeSlot] = true;
        if (next !== activeSlot) {
          pushUndo(live);
          activeSlot = next;
          morphX = (activeSlot === 1 || activeSlot === 3) ? 1 : 0;
          morphY = (activeSlot >= 2) ? 1 : 0;
          suppressUndo = true;
          try { applyValuesMap(slots[activeSlot] || new Map(), false); } finally { suppressUndo = false; }
          slotPopulated[activeSlot] = true;
        }
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdCopySlot') return async dstIdx => {
        const d = Number(dstIdx);
        if (!Number.isInteger(d) || d < 0 || d >= 4)
          return { ok: false, state: buildWebPresetState() };
        slots[d] = captureValues();
        slotPopulated[d] = true;
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdSetMorphXY') return async (x, y, hold) => {
        const nx = Number(x), ny = Number(y);
        const cx = Number.isFinite(nx) ? Math.min(1, Math.max(0, nx)) : 0;
        const cy = Number.isFinite(ny) ? Math.min(1, Math.max(0, ny)) : 0;
        const holdGesture = !!hold;
        morphX = cx;
        morphY = cy;
        if (holdGesture && !morphGestureActive) {
          morphGestureActive = true;
          pushUndo(captureValues());
        } else if (!holdGesture && !morphGestureActive) {
          pushUndo(captureValues());
        }
        const wA = (1 - cx) * (1 - cy);
        const wB = cx * (1 - cy);
        const wC = (1 - cx) * cy;
        const wD = cx * cy;
        const weights = [wA, wB, wC, wD];
        const domCorner = weights.indexOf(Math.max(...weights));
        const allKeys = new Set([
          ...values.keys(),
          ...(slots[0] ? slots[0].keys() : []),
          ...(slots[1] ? slots[1].keys() : []),
          ...(slots[2] ? slots[2].keys() : []),
          ...(slots[3] ? slots[3].keys() : []),
        ]);
        const morphed = new Map();
        for (const k of allKeys) {
          if (isExcludedParam(k) || lockedParams.has(k)) continue;
          const getC = c => (slots[c] && slots[c].has(k)) ? slots[c].get(k) : defaultValueFor(k);
          if (isDiscreteParam(k)) {
            morphed.set(k, getC(domCorner));
          } else {
            const interp = wA * getC(0) + wB * getC(1) + wC * getC(2) + wD * getC(3);
            morphed.set(k, Math.min(1, Math.max(0, interp)));
          }
        }
        suppressUndo = true;
        try { applyValuesMap(morphed, true); } finally { suppressUndo = false; }
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdEndMorphXY') return async () => {
        morphGestureActive = false;
        slots[activeSlot] = captureValues();
        slotPopulated[activeSlot] = true;
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdSetParamLock') return async (paramId, locked) => {
        const pid = String(paramId || '').trim();
        if (!pid) return { ok: false, state: buildWebPresetState() };
        if (locked) lockedParams.add(pid);
        else lockedParams.delete(pid);
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdClearLocks') return async () => {
        lockedParams.clear();
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdUndo') return async () => {
        if (!undoStack.length) return { ok: false, state: buildWebPresetState() };
        redoStack.push(captureValues());
        if (redoStack.length > 50) redoStack.shift();
        const target = undoStack.pop();
        suppressUndo = true;
        try { applyValuesMap(target, false); } finally { suppressUndo = false; }
        slots[activeSlot] = captureValues();
        slotPopulated[activeSlot] = true;
        return { ok: true, state: buildWebPresetState() };
      };
      if (name === 'wdRedo') return async () => {
        if (!redoStack.length) return { ok: false, state: buildWebPresetState() };
        undoStack.push(captureValues());
        if (undoStack.length > 50) undoStack.shift();
        const target = redoStack.pop();
        suppressUndo = true;
        try { applyValuesMap(target, false); } finally { suppressUndo = false; }
        slots[activeSlot] = captureValues();
        slotPopulated[activeSlot] = true;
        return { ok: true, state: buildWebPresetState() };
      };
      return async () => {};
    },
  };
  window.__WD_WEB_HOST__ = host;

  const eventListeners = new Map();
  const emit = (name, payload) => {
    for (const cb of eventListeners.get(name) || []) cb(payload);
  };
  window.__JUCE__ = {
    backend: {
      addEventListener: (name, cb) => {
        if (!eventListeners.has(name)) eventListeners.set(name, []);
        eventListeners.get(name).push(cb);
      },
    },
  };

  // ----------------------------------------------------- controls snapshot
  const real = (id, range) => fromNorm(range, values.get(id) ?? sliderDefault(id));
  const comboIdx = (id, n) => Math.round((values.get(id) ?? comboDefault(id)) * (n - 1));
  const boolVal = id => (values.get(id) ?? toggleDefault(id)) ? 1 : 0;
  const bandId = (i, s) => 'b' + (i + 1) + s;

  const BAND_STRIDE = 39;
  function snapshot() {
    const globals = new Float64Array([
      real('input', RANGES.input),
      real('output', RANGES.output),
      real('mix', RANGES.mix),
      boolVal('delta'),
      boolVal('power'),
      Math.round(real('listen', RANGES.listen)),
      comboIdx('listenchan', 5),
      boolVal('autogain'),
      comboIdx('lookahead', 4),
      real('gainscale', RANGES.gainscale),
    ]);
    const listenBand = Math.round(globals[5]);
    const bands = new Float64Array(24 * BAND_STRIDE);
    for (let i = 0; i < 24; i++) {
      const o = i * BAND_STRIDE;
      const rawOn = boolVal(bandId(i, 'on'));
      const muted = boolVal(bandId(i, 'mute'));
      bands[o]     = (rawOn && (!muted || listenBand === i + 1)) ? 1 : 0;
      bands[o + 1] = comboIdx(bandId(i, 'shape'), 11);
      bands[o + 2] = comboIdx(bandId(i, 'chan'), 5);
      bands[o + 3] = real(bandId(i, 'freq'), RANGES.freq);
      bands[o + 4] = real(bandId(i, 'gain'), RANGES.gain);
      bands[o + 5] = real(bandId(i, 'q'), RANGES.q);
      bands[o + 6] = real(bandId(i, 'slope'), RANGES.slope);
      bands[o + 7] = boolVal(bandId(i, 'dynon'));
      bands[o + 8] = real(bandId(i, 'dynrange'), RANGES.dynrange);
      bands[o + 9] = boolVal(bandId(i, 'dynauto'));
      bands[o + 10] = real(bandId(i, 'dynthresh'), RANGES.dynthresh);
      bands[o + 11] = real(bandId(i, 'dynatk'), RANGES.dynatk);
      bands[o + 12] = real(bandId(i, 'dynrel'), RANGES.dynrel);
      bands[o + 13] = boolVal(bandId(i, 'dynscfreqtrack'));
      bands[o + 14] = real(bandId(i, 'dynscfreq'), RANGES.freq);
      bands[o + 15] = real(bandId(i, 'dynratio'), RANGES.dynratio);
      bands[o + 16] = real(bandId(i, 'dynknee'), RANGES.dynknee);
      bands[o + 17] = real(bandId(i, 'dynlink'), RANGES.dynlink);
      bands[o + 18] = boolVal(bandId(i, 'saton'));
      bands[o + 19] = real(bandId(i, 'satdrive'), RANGES.satdrive);
      bands[o + 20] = comboIdx(bandId(i, 'satmodel'), 3);
      bands[o + 21] = comboIdx(bandId(i, 'tsmode'), 3);
      bands[o + 22] = real(bandId(i, 'tsamount'), RANGES.tsamount);
      bands[o + 23] = boolVal(bandId(i, 'spectralon'));
      bands[o + 24] = comboIdx(bandId(i, 'spectraldensity'), 3);
      bands[o + 25] = real(bandId(i, 'spectralrange'), RANGES.spectralrange);
      bands[o + 26] = real(bandId(i, 'spectralthreshold'), RANGES.spectralthreshold);
      bands[o + 27] = real(bandId(i, 'spectralattack'), RANGES.spectralattack);
      bands[o + 28] = real(bandId(i, 'spectralrelease'), RANGES.spectralrelease);
      bands[o + 29] = real(bandId(i, 'spectraltilt'), RANGES.spectraltilt);
      bands[o + 30] = real(bandId(i, 'spectralcoupling'), RANGES.spectralcoupling);
      bands[o + 31] = comboIdx(bandId(i, 'spectralmode'), 3);
      bands[o + 32] = real(bandId(i, 'spectralsense'), RANGES.spectralsense);
      bands[o + 33] = comboIdx(bandId(i, 'mode'), 6);
      bands[o + 34] = real(bandId(i, 'splitamount'), RANGES.splitamount);
      bands[o + 35] = real(bandId(i, 'splitbias'), RANGES.splitbias);
      bands[o + 36] = real(bandId(i, 'splittilt'), RANGES.splittilt);
      bands[o + 37] = real(bandId(i, 'liftthresh'), RANGES.liftthresh);
      bands[o + 38] = boolVal(bandId(i, 'mute'));
    }
    return { globals, bands };
  }

  let syncQueued = false;
  let responseDirty = true;
  function scheduleSync() {
    if (syncQueued) return;
    syncQueued = true;
    queueMicrotask(() => {
      syncQueued = false;
      const snap = snapshot();
      if (audio.node)
        audio.node.port.postMessage({ type: 'controls', ...snap });
      if (resp.wasm) applyToResponse(snap);
      responseDirty = true;
    });
  }

  // ------------------------------------------------------------- wasm load
  const stubImports = module => {
    const imports = {};
    for (const d of WebAssembly.Module.imports(module)) {
      imports[d.module] = imports[d.module] || {};
      imports[d.module][d.name] = d.kind === 'function' ? () => 0 : undefined;
    }
    return imports;
  };
  const modulePromise = fetch('./prism.wasm')
    .then(r => r.arrayBuffer())
    .then(bytes => WebAssembly.compile(bytes));

  // Response-curve instance (UI thread, never touches audio).
  const resp = { wasm: null, fs: 48000 };
  modulePromise
    .then(m => WebAssembly.instantiate(m, stubImports(m)))
    .then(instance => {
      resp.wasm = instance.exports;
      resp.wasm.prism_set_response_only(1);
      resp.wasm.prism_init(resp.fs);
      applyToResponse(snapshot());
      responseDirty = true;
    });

  function applyToResponse(snap) {
    const g = snap.globals;
    resp.wasm.prism_set_globals(g[0], g[1], g[2], g[3], g[4], g[5], g[6],
                                g[7], g[8], g[9]);
    const b = snap.bands;
    for (let i = 0; i < 24; i++) {
      const o = i * BAND_STRIDE;
      resp.wasm.prism_set_band(i, b[o], b[o + 1], b[o + 2],
                               b[o + 3], b[o + 4], b[o + 5], b[o + 6],
                               b[o + 7], b[o + 8], b[o + 9], b[o + 10],
                               b[o + 11], b[o + 12], b[o + 13], b[o + 14],
                               b[o + 15], b[o + 16], b[o + 17], b[o + 18],
                               b[o + 19], b[o + 20], b[o + 21], b[o + 22],
                               b[o + 38]);
      resp.wasm.prism_set_band_spectral(i, b[o + 23], b[o + 24], b[o + 25],
                                        b[o + 26], b[o + 27], b[o + 28], b[o + 29],
                                        b[o + 30], b[o + 31], b[o + 32]);
      resp.wasm.prism_set_band_mode(i, b[o + 33], b[o + 34], b[o + 35], b[o + 36], b[o + 37]);
    }
    resp.wasm.prism_apply();
  }

  // Same grid strategy as PrismEditor::buildResponse — a log base plus a
  // bandwidth-proportional cluster around every enabled band.
  function emitResponse() {
    if (!resp.wasm) return;
    const fs = resp.fs;
    const fMin = 10, fMax = 30000;
    const freqs = [];
    const base = 96;
    for (let i = 0; i <= base; i++)
      freqs.push(fMin * Math.pow(fMax / fMin, i / base));
    if (0.5 * fs > fMin && 0.5 * fs < fMax) {
      freqs.push(0.499 * fs);
      freqs.push(0.5 * fs);
    }
    const snap = snapshot();
    const enabled = [];
    for (let i = 0; i < 24; i++) {
      const o = i * BAND_STRIDE;
      if (!snap.bands[o]) continue;
      enabled.push(i);
      const centre = snap.bands[o + 3];
      const q = Math.max(0.025, snap.bands[o + 5]);
      const halfBw = Math.max(0.006, 0.72134752 * Math.asinh(1 / (2 * q)));
      const add = oct => {
        const f = centre * Math.pow(2, oct);
        if (f >= fMin && f <= fMax) freqs.push(f);
      };
      add(0);
      for (const t of [0.2, 0.45, 0.75, 1.1, 1.6, 2.4, 3.6]) {
        add(t * halfBw); add(-t * halfBw);
      }
      for (const o2 of [0.03, 0.08, 0.16, 0.3, 0.55, 1.0]) {
        add(o2); add(-o2);
      }
    }
    freqs.sort((a, b) => a - b);

    const total = freqs.map(f => resp.wasm.prism_response_db(f));
    const bands = [];
    for (let i = 0; i < 24; i++) {
      const o = i * BAND_STRIDE;
      const m = snap.bands[o + 33] | 0;
      const rawOn = !!boolVal(bandId(i, 'on'));
      const muted = !!boolVal(bandId(i, 'mute'));
      const band = {
        i,
        on: rawOn,
        muted,
        shape: snap.bands[o + 1],
        freq: snap.bands[o + 3],
        gain: snap.bands[o + 4],
        q: snap.bands[o + 5],
        slope: snap.bands[o + 6],
        chan: snap.bands[o + 2],
        dyn: (m === 4) || (m === 0 && !!(values.get(bandId(i, 'dynon')))),
        spectral: !!snap.bands[o + 23],
        mode: m,
        splitAmount: snap.bands[o + 34],
      };
      if (snap.bands[o])
        band.curve = freqs.map(f => resp.wasm.prism_band_display_response_db(i, f));
      bands.push(band);
    }
    emit('response', { sampleRate: fs, freqs, total, bands });
  }

  // ------------------------------------------------------------ audio graph
  const audio = { ctx: null, node: null, master: null, source: null,
                  preAn: null, postAn: null,
                  buffer: null, playing: false, noise: false };

  // Master volume: square-law slider (default 60 ≈ -9 dB) plus a 300 ms
  // fade-in on every start, so playback never slams out at full level.
  let volValue = 60;
  const volGain = () => Math.pow(volValue / 100, 2);

  async function ensureAudio() {
    if (audio.ctx) { await audio.ctx.resume(); return; }
    const ctx = new AudioContext();
    audio.ctx = ctx;
    resp.fs = ctx.sampleRate;
    if (resp.wasm) {
      resp.wasm.prism_set_response_only(1);
      resp.wasm.prism_init(resp.fs);
      applyToResponse(snapshot());
      responseDirty = true;
    }
    await ctx.audioWorklet.addModule('./worklet.js');
    const module = await modulePromise;
    const node = new AudioWorkletNode(ctx, 'wd-prism', {
      numberOfInputs: 1,
      numberOfOutputs: 2,
      outputChannelCount: [2, 2],
      processorOptions: { module },
    });
    node.port.onmessage = e => {
      const m = e.data;
      if (m.type === 'meters') {
        emit('meters', m); // in/out/ag/rides/dets/thrs/spectralBandGr
        if (m.spectralGr !== undefined || m.spectralActive !== undefined) {
          emit('spectralGr', {
            active: !!m.spectralActive,
            bins: m.spectralGr || null,
            bands: m.spectralBandGr || null,
          });
        }
      }
      if (m.type === 'ready') node.port.postMessage({ type: 'controls', ...snapshot() });
    };
    audio.node = node;
    audio.master = ctx.createGain();
    audio.master.gain.value = 0;
    audio.preAn = ctx.createAnalyser();
    audio.postAn = ctx.createAnalyser();
    audio.preAn.fftSize = 4096;
    audio.postAn.fftSize = 4096;
    node.connect(audio.master, 0);
    audio.master.connect(ctx.destination);
    node.connect(audio.postAn, 0);
    node.connect(audio.preAn, 1);
  }

  function stopSource() {
    if (audio.source) { try { audio.source.onended = null; audio.source.stop(); } catch (e) {} audio.source = null; }
    audio.playing = false;
    updateBar();
  }

  function startSource(buffer, opts) {
    stopSource();
    const o = opts || {};
    const loop = o.loop !== undefined ? !!o.loop : true;
    const offset = Number(o.offset) || 0;
    if (typeof o.volumeGain === 'number') volValue = Math.round(Math.sqrt(Math.max(0, o.volumeGain)) * 100);
    const src = audio.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = loop;
    src.connect(audio.node);
    src.onended = () => {
      if (audio.source === src && !src.loop) {
        audio.playing = false;
        audio.source = null;
        updateBar();
        if (demoBarCtrl) demoBarCtrl.onEndedNaturally();
      }
    };
    const t0 = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t0);
    audio.master.gain.setValueAtTime(0, t0);
    audio.master.gain.linearRampToValueAtTime(typeof o.volumeGain === 'number' ? o.volumeGain : volGain(), t0 + 0.25);
    src.start(0, offset > 0 && buffer.duration > 0 ? offset % buffer.duration : 0);
    audio.source = src;
    audio.playing = true;
    updateBar();
  }

  function pinkNoiseBuffer(ctx) {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1; // Paul Kellet pink filter
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      }
    }
    return buf;
  }

  async function loadFile(file) {
    await ensureAudio();
    const bytes = await file.arrayBuffer();
    let decoded;
    try {
      decoded = await audio.ctx.decodeAudioData(bytes);
    } catch (e) {
      barStatus.textContent = 'could not decode "' + file.name + '"';
      return;
    }
    audio.buffer = decoded;
    audio.noise = false;
    barStatus.textContent = file.name + ' · '
      + decoded.duration.toFixed(1) + 's · looping';
    startSource(decoded);
  }

  // ---------------------------------------------------------- transport bar
  let barStatus, playBtn, noiseBtn, demoBarCtrl = null;
  function buildBar() {
    if (typeof window.__WD_MOUNT_DEMO_BAR__ === 'function') {
      demoBarCtrl = window.__WD_MOUNT_DEMO_BAR__({
        activeSlug: 'eq',
        defaultStem: 'Keys',
        initialVolume: volValue,
        getAudioContext: () => audio.ctx,
        getAudioContextAsync: async () => { await ensureAudio(); return audio.ctx; },
        onStartBuffer: async (buf, opts) => { await ensureAudio(); startSource(buf, opts); },
        onStop: stopSource,
        onLoopChange: loop => { if (audio.source) audio.source.loop = !!loop; },
        onVolumeChange: gain => {
          volValue = Math.round(Math.sqrt(Math.max(0, gain)) * 100);
          if (audio.master && audio.ctx)
            audio.master.gain.setTargetAtTime(gain, audio.ctx.currentTime, 0.02);
        },
      });
      return;
    }
    const bar = document.createElement('div');
    bar.id = 'webTransport';
    bar.style.cssText =
      'display:flex;align-items:center;gap:10px;padding:6px 14px;' +
      'background:var(--panel,#141821);border-bottom:1px solid var(--line,#232a36);' +
      'flex:0 0 auto;font:11px "Segoe UI",system-ui,sans-serif;' +
      'color:var(--text,#d5dce8);z-index:10;';

    const mkBtn = label => {
      const b = document.createElement('button');
      b.textContent = label;
      b.style.cssText =
        'background:none;border:1px solid var(--line,#232a36);border-radius:4px;' +
        'color:inherit;font:inherit;padding:3px 10px;cursor:pointer;letter-spacing:0.08em;';
      return b;
    };

    const tag = document.createElement('span');
    tag.textContent = 'TRY IT';
    tag.style.cssText = 'color:var(--accent,#6fd3ff);font-weight:600;letter-spacing:0.15em;';
    bar.appendChild(tag);

    const file = document.createElement('input');
    file.type = 'file';
    file.accept = 'audio/*';
    file.style.display = 'none';
    file.addEventListener('change', () => {
      if (file.files[0]) loadFile(file.files[0]);
    });
    bar.appendChild(file);

    const loadBtn = mkBtn('LOAD AUDIO');
    loadBtn.addEventListener('click', () => file.click());
    bar.appendChild(loadBtn);

    noiseBtn = mkBtn('PINK NOISE');
    noiseBtn.addEventListener('click', async () => {
      await ensureAudio();
      if (audio.noise && audio.playing) { stopSource(); return; }
      audio.buffer = pinkNoiseBuffer(audio.ctx);
      audio.noise = true;
      barStatus.textContent = 'pink noise · looping';
      startSource(audio.buffer);
    });
    bar.appendChild(noiseBtn);

    playBtn = mkBtn('PLAY');
    playBtn.addEventListener('click', async () => {
      await ensureAudio();
      if (audio.playing) stopSource();
      else if (audio.buffer) startSource(audio.buffer);
    });
    bar.appendChild(playBtn);

    const volWrap = document.createElement('span');
    volWrap.style.cssText = 'display:inline-flex;align-items:center;gap:5px;color:var(--dim,#6d7789);letter-spacing:0.08em;';
    const volLabel = document.createElement('span');
    volLabel.textContent = 'VOL';
    const vol = document.createElement('input');
    vol.type = 'range';
    vol.min = '0';
    vol.max = '100';
    vol.value = String(volValue);
    vol.style.cssText = 'width:80px;accent-color:var(--accent,#6fd3ff);';
    vol.addEventListener('input', () => {
      volValue = vol.valueAsNumber;
      if (audio.master)
        audio.master.gain.setTargetAtTime(volGain(), audio.ctx.currentTime, 0.02);
    });
    volWrap.append(volLabel, vol);
    bar.appendChild(volWrap);

    barStatus = document.createElement('span');
    barStatus.style.cssText = 'color:var(--dim,#6d7789);';
    barStatus.textContent = 'load a track or start pink noise — audio loops while you shape the EQ · drag & drop works too';
    bar.appendChild(barStatus);

    document.body.insertBefore(bar, document.body.firstChild);

    window.addEventListener('dragover', e => e.preventDefault());
    window.addEventListener('drop', e => {
      e.preventDefault();
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) loadFile(f);
    });
  }
  function updateBar() {
    if (playBtn) {
      playBtn.textContent = audio.playing ? 'STOP' : 'PLAY';
      playBtn.style.borderColor = audio.playing ? 'var(--accent,#6fd3ff)' : '';
    }
  }

  // --------------------------------------------------------------- spectrum
  // Native parity: Hann window, 4096 FFT, full-scale sine = 0 dB, 240
  // log-spaced display bins holding the peak over their span.
  const FFT_N = 4096, SPEC_BINS = 240, SPEC_FMIN = 10, SPEC_FMAX = 30000;
  const hann = new Float32Array(FFT_N);
  for (let i = 0; i < FFT_N; i++)
    hann[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (FFT_N - 1));
  const bitrev = new Uint16Array(FFT_N);
  for (let i = 0, j = 0; i < FFT_N; i++) {
    bitrev[i] = j;
    let bit = FFT_N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
  }
  const twRe = new Float32Array(FFT_N / 2), twIm = new Float32Array(FFT_N / 2);
  for (let i = 0; i < FFT_N / 2; i++) {
    twRe[i] = Math.cos(-2 * Math.PI * i / FFT_N);
    twIm[i] = Math.sin(-2 * Math.PI * i / FFT_N);
  }
  const fftRe = new Float32Array(FFT_N), fftIm = new Float32Array(FFT_N);
  const timeBuf = new Float32Array(FFT_N);
  const mags = new Float32Array(FFT_N / 2);

  function computeBins(analyser, out) {
    analyser.getFloatTimeDomainData(timeBuf);
    for (let i = 0; i < FFT_N; i++) {
      fftRe[bitrev[i]] = timeBuf[i] * hann[i];
      fftIm[bitrev[i]] = 0;
    }
    for (let size = 2; size <= FFT_N; size <<= 1) {
      const half = size >> 1, step = FFT_N / size;
      for (let base = 0; base < FFT_N; base += size) {
        for (let k = 0, t = 0; k < half; k++, t += step) {
          const oRe = fftRe[base + k + half] * twRe[t] - fftIm[base + k + half] * twIm[t];
          const oIm = fftRe[base + k + half] * twIm[t] + fftIm[base + k + half] * twRe[t];
          fftRe[base + k + half] = fftRe[base + k] - oRe;
          fftIm[base + k + half] = fftIm[base + k] - oIm;
          fftRe[base + k] += oRe;
          fftIm[base + k] += oIm;
        }
      }
    }
    const scale = 4 / FFT_N; // 2/N over Hann coherent gain 0.5
    for (let k = 0; k < FFT_N / 2; k++)
      mags[k] = Math.hypot(fftRe[k], fftIm[k]) * scale;

    const fs = audio.ctx.sampleRate, binHz = fs / FFT_N;
    const toDb = m => m > 1e-6 ? Math.max(-120, 20 * Math.log10(m)) : -120;
    const magAt = f => {
      const pos = Math.min(FFT_N / 2 - 1.001, Math.max(0, f / binHz));
      const k = Math.floor(pos), frac = pos - k;
      return (1 - frac) * mags[k] + frac * mags[k + 1];
    };
    for (let b = 0; b < SPEC_BINS; b++) {
      const f0 = SPEC_FMIN * Math.pow(SPEC_FMAX / SPEC_FMIN, b / SPEC_BINS);
      const f1 = SPEC_FMIN * Math.pow(SPEC_FMAX / SPEC_FMIN, (b + 1) / SPEC_BINS);
      let peak = magAt(0.5 * (f0 + f1));
      for (let k = Math.ceil(f0 / binHz); k <= f1 / binHz && k < FFT_N / 2; k++)
        peak = Math.max(peak, mags[k]);
      out[b] = toDb(peak);
    }
  }

  const preBins = new Array(SPEC_BINS).fill(-120);
  const postBins = new Array(SPEC_BINS).fill(-120);
  let lastSpec = 0;

  // ----------------------------------------------------------------- pump
  function tick(now) {
    requestAnimationFrame(tick);
    if (responseDirty && resp.wasm) {
      responseDirty = false;
      emitResponse();
    }
    if (audio.playing && audio.preAn && now - lastSpec > 33) {
      lastSpec = now;
      computeBins(audio.preAn, preBins);
      computeBins(audio.postAn, postBins);
      emit('spectrum', { pre: preBins, post: postBins });
    }
  }

  if (typeof window.__WD_MOUNT_DEMO_BAR__ === 'function' && document.body)
    buildBar();
  else if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', buildBar);
  else
    buildBar();
  requestAnimationFrame(tick);
})();
