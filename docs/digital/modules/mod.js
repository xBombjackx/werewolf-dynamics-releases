(() => {
  'use strict';

  function buildModParams() {
    const list = [
      { id: 'mode', kind: 'combo', choices: ['Chorus', 'Flanger', 'Phaser', 'Ensemble', 'Rotary', 'Tremolo', 'Vibrato'], def: 0 },
      { id: 'rate', kind: 'slider', min: 0.05, max: 20.0, center: 1.0, def: 1.0 },
      { id: 'depth', kind: 'slider', min: 0.0, max: 1.0, def: 0.5 },
      { id: 'feedback', kind: 'slider', min: -0.90, max: 0.90, def: 0.0 },
      { id: 'mix', kind: 'slider', min: 0.0, max: 1.0, def: 0.5 },
      { id: 'stereowidth', kind: 'slider', min: 0.0, max: 360.0, def: 180.0 },
    ];
    for (let i = 1; i <= 3; i++) {
      list.push({ id: `xlfo${i}rate`, kind: 'slider', min: 0.02, max: 30.0, center: 1.0, def: 1.0 });
      list.push({ id: `xlfo${i}phase`, kind: 'slider', min: 0.0, max: 360.0, def: 0.0 });
      list.push({ id: `xlfo${i}snap`, kind: 'slider', min: 0.0, max: 100.0, def: 0.0 });
      list.push({ id: `xlfo${i}balance`, kind: 'toggle', def: false });
    }
    for (let s = 1; s <= 24; s++) {
      list.push({ id: `slot${s}depth`, kind: 'slider', min: -2.0, max: 2.0, def: 0.0 });
    }
    list.push({ id: 'delta', kind: 'toggle', def: false });
    list.push({ id: 'power', kind: 'toggle', def: true });
    list.push({ id: 'sync', kind: 'toggle', def: false });
    list.push({
      id: 'syncdiv',
      kind: 'combo',
      choices: [
        '1/64', '1/64t', '1/64d',
        '1/32', '1/32t', '1/32d',
        '1/16', '1/16t', '1/16d',
        '1/8', '1/8t', '1/8d',
        '1/4', '1/4t', '1/4d',
        '1/2', '1/2t', '1/2d',
        '1/1', '1/1t', '1/1d',
      ],
      def: 12,
    });
    return list;
  }

  window.__WD_PLUGIN_SPEC__ = {
    slug: 'mod',
    title: 'Modulation',
    defaultStem: 'E-Guitar',
    needsStereoAnalysers: false,
    presets: [
      {
        name: 'Lush Dimension Chorus',
        values: { mode: 0, rate: 0.65, depth: 0.55, feedback: 0.15, mix: 0.42, stereowidth: 180.0 },
      },
      {
        name: 'Jet Through-Zero',
        values: { mode: 1, rate: 0.35, depth: 0.80, feedback: -0.65, mix: 0.55, stereowidth: 160.0 },
      },
      {
        name: 'Warm Swirl Phaser',
        values: { mode: 2, rate: 0.45, depth: 0.72, feedback: 0.55, mix: 0.50, stereowidth: 140.0 },
      },
      {
        name: 'Triple String Ensemble',
        values: { mode: 3, rate: 0.50, depth: 0.62, feedback: 0.20, mix: 0.48, stereowidth: 200.0 },
      },
      {
        name: 'Classic Rotary Cab',
        values: { mode: 4, rate: 1.20, depth: 0.75, feedback: 0.25, mix: 0.60, stereowidth: 180.0 },
      },
      {
        name: 'Optical Pulse Tremolo',
        values: { mode: 5, rate: 3.20, depth: 0.65, feedback: 0.00, mix: 0.70, stereowidth: 90.0 },
      },
      {
        name: 'Tape Pitch Vibrato',
        values: { mode: 6, rate: 4.20, depth: 0.35, feedback: 0.00, mix: 0.85, stereowidth: 60.0 },
      },
    ],
    params: buildModParams(),
    onFrame(hostCtx) {
      const m = hostCtx.latestWasmMeters;
      const has = m && m.length >= 42;
      const sourceVals = has ? m.slice(0, 10) : new Array(10).fill(0);
      const xlfoPhases = has ? m.slice(10, 13) : new Array(3).fill(0);
      const slotVals = has ? m.slice(13, 37) : new Array(24).fill(0);
      const destOffsets = has ? m.slice(37, 42) : new Array(5).fill(0);
      const modState = hostCtx.getModState ? hostCtx.getModState() : null;

      hostCtx.emit('modState', {
        sourceVals,
        xlfoPhases,
        slotVals,
        destOffsets,
        followerExtSc: !!(modState && modState.followerExtSc),
      });
    },
  };
})();
