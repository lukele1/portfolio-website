// Anritsu step-by-step guides shared by every band worksheet (700, 800, UHF, VHF, 700/800, UHF/VHF).
// Each guide is a fold-out box inside the worksheet step where you take that reading.
(function () {
  const P = t => `<span class="port" data-p="${/rf in/i.test(t)?'rf':/sig gen/i.test(t)?'gen':/vna/i.test(t)?'vna':''}">${t}</span>`;
  const big = B => B.key === '700' || B.key === '800';
  const TESTF = { '700': { dl: '772.000', ul: '802.000' }, '800': { dl: '855.000', ul: '810.000' }, 'UHF': { dl: '460.000', ul: '465.000' }, 'VHF': { dl: '154.000', ul: '154.000' } };
  const ol = items => `<ol class="gl">${items.map(x => `<li>${x}</li>`).join('')}</ol>`;
  const ex = (t, b) => `<p class="explain"><b>${t}</b> ${b}</p>`;
  const fn = n => `<code class="fname">SITE_${n}</code>`;
  const box = (title, body, id) => `<details class="how guide"${id ? ` id="${id}"` : ''}><summary>${title}</summary><div class="b">${body}</div></details>`;
  const padOn = '<span class="gpad on">PAD ON</span>', padOff = '<span class="gpad off">PAD OFF</span>';
  const pt = o => (o && o.split) ? { dIn: 'Donor DL in', dOut: 'Donor UL out', sOut: 'Server DL out', sIn: 'Server UL in' } : { dIn: 'Donor', dOut: 'Donor', sOut: 'DAS / Server', sIn: 'DAS / Server' };
  const each = (bands, f) => bands.length > 1 ? bands.map(B => `<b>${B.name}:</b> ${f(B)}`).join('<br>') : f(bands[0]);

  const start = (bands, o) => box('Before you start: Anritsu ports, the 30 dB pad, saving screenshots',
    ex('Ports on the S412E:', `${P('VNA Port 1')} for sweeps. ${P('RF In')} for the spectrum analyzer. ${P('Sig gen out')} for the test tone (on some units it shares Port 1, check your front panel).`) +
    ex('Two rules that save the Anritsu:', `RF In gets damaged at <b>+33 dBm</b>, so anything coming out of the BDA goes through a <b>30 dB pad</b> first. And never put the generator into a cable that's still hooked to a powered BDA.`) +
    `<table class="gtab">` +
    [['0A Sweep', 'No pad. The sweep is on VNA Port 1.'], ['0B Antenna check', 'No pad. The Anritsu is the generator.'], ['1 Isolation' + (o && o.split ? ' (both loops, both cross paths)' : ''), padOff + ' External Loss 0'], ['4 Donor / Power IN', padOff + ' External Loss 0'], ['11 Output, gain step, noise, max UL, spurious', padOn + ' External Loss 30'], ['11B Measured system gain', padOn + ' External Loss 30']].concat(o && o.split ? [['11 Desense check', padOn + ' External Loss 30']] : [])
      .map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') +
    `</table>` +
    ex('The rule:', `pad on = External Loss 30. Pad off = External Loss 0. Change both together, every time. Check the left side of the screen: "30.0 dB Ext Loss" shows when it's on. Why not leave the pad on for everything? Donor and isolation signals are weak (−40 to −100), and the pad lifts your floor from about −110 to about −80, so a weak isolation leak just disappears.`) +
    ex('Bring:', `cal kit (open / short / load) or the auto-cal module, a good test jumper, a 30 dB pad, DC block if you have one, charged battery, and a USB stick for the files.`) +
    `<p class="explain"><b>How to save a screenshot:</b></p>` +
    ol([`<b>Get the screen right first.</b> Markers on, Marker Table on if you're reading more than one, the trace settled.`,
      `<b>Open Save:</b> Shift → File (7) → <b>Save</b>.`,
      `<b>Pick the type:</b> Change Type → <b>JPEG</b>. That's the picture for the report.`,
      `<b>Pick where:</b> Change Save Location → the USB stick or SD card, one folder per site. Internal memory fills up.`,
      `<b>Type the name</b> from the list below. Caps, underscores, no spaces. Put your site code in the <b>Site code</b> box above and every name on this page fills in with it.`,
      `<b>Tap Enter.</b> The file name flashes at the bottom. That's your proof it saved.`,
      `<b>Save it twice if it matters</b> (sweeps, donor, isolation): once as JPEG, once as <b>Measurement</b> so you can reopen the real trace later in Line Sweep Tools.`]) +
    ex('Speed it up:', '<b>Change Quick Name</b> lets you set your own buttons (site code, DL, UL, ISO, DTF). Then a name is three taps instead of typing.') +
    ex('Before you leave site:', 'plug the stick into your laptop and open a few. A blank or wrong screenshot is a trip back.') +
    `<table class="gtab">` +
    (o && o.split ? [['0A', 'RL_DONOR_DL', 'Return Loss, DL donor line (then _UL for the UL donor)'], ['0A', 'DTF_DONOR_DL', 'DTF, DL donor line (then _UL)'], ['0A', 'RL_DAS_DL', 'Return Loss, DAS DL line (then _UL)'], ['0A', 'DTF_DAS_DL', 'DTF, DAS DL line to the last DL antenna (then _UL)'],
     ['1', 'ISO_DL', 'DL loop: tone in DAS DL, read on DL donor'], ['1', 'ISO_UL', 'UL loop: tone in UL donor, read on DAS UL'], ['1', 'ISO_XD', 'Cross path: UL donor into DL donor'], ['1', 'ISO_XS', 'Cross path: DAS DL into DAS UL']]
     : [['0A', 'RL_DONOR', 'Return Loss, donor line, limit line on'], ['0A', 'DTF_DONOR', 'DTF, donor line, worst peak marked'], ['0A', 'RL_DAS', 'Return Loss, DAS line'], ['0A', 'DTF_DAS', 'DTF, DAS line, to the last antenna'],
     ['1', 'ISO_DL', 'DL test tone, marker on it'], ['1', 'ISO_UL', 'UL test tone, marker on it']]).concat([
     ['4', 'DL_DONOR', 'Donor channels, Marker Table on'],
     ['11', 'DL_OUT', 'BDA output, every channel marked, 30 dB Ext Loss showing'], ['11', 'GAIN_STEP_1', 'One channel before +10 dB (then _2 after)'],
     ['11', 'UL_NOISE_ON', 'Wide span, BDA on (then _OFF with RF off)'], ['11', 'UL_MAX', 'UL test tone at the BDA\'s limit'], ['11', 'UL_SPUR', 'Wide span past both band edges'], ['11', 'GAIN_DL', 'Measured system gain, marker on the tone (GAIN_UL for uplink)']]).concat(o && o.split ? [['11', 'DESENSE_ON', 'UL floor with DL running (then _OFF with DL RF off)']] : [])
      .map(r => `<tr><td>${r[0]}</td><td>${fn(r[1])}<br><small>${r[2]}</small></td></tr>`).join('') +
    `</table><p class="note">More than one donor or DAS line? Add a number: ${fn('DTF_DAS2')}. Second band on the same site? Add it: ${fn('ISO_DL_800')}.</p>`);

  const sweep = (bands, range, o) => box('Step by step: sweeping on the Anritsu',
    ol([o && o.split ? `<b>Hook up:</b> BDA <b>off</b>. Four lines, one at a time, each unhooked at the BDA: <b>DL donor</b> (${P('Donor DL in')}), <b>UL donor</b> (${P('Donor UL out')}), <b>DAS DL</b> (${P('Server DL out')}), <b>DAS UL</b> (${P('Server UL in')}). Test jumper on ${P('VNA Port 1')}.` : `<b>Hook up:</b> BDA <b>off</b>. Unhook the cable you're sweeping from the BDA. Test jumper on ${P('VNA Port 1')}.`,
      `<b>Mode:</b> Shift → Mode (9) → <b>Cable &amp; Antenna Analyzer</b> (VNA).`,
      `<b>Freq:</b> Start / Stop ${range || each(bands, B => B.sweep)}.`,
      `<b>Calibrate:</b> Shift → Calibrate (2) → Start Cal. Put open, short and load on the <b>end of the test jumper</b> (not on the Anritsu), one at a time when it asks. Cal again any time you change frequency or jumper.`,
      `<b>Measurement:</b> Return Loss. Limit line on at <b>−12 dB</b> (or your company's number), pass/fail on.`,
      `<b>Connect the cable</b> and read the worst point across the band. Save: ${o && o.split ? `${fn('RL_DONOR_DL')}, ${fn('RL_DONOR_UL')}, ${fn('RL_DAS_DL')} or ${fn('RL_DAS_UL')}` : `${fn('RL_DONOR')} or ${fn('RL_DAS')}`}.`,
      `<b>Now DTF:</b> Measurement → DTF Return Loss. Distance 0 to just past the end of the run (last antenna, or the donor). Enter the cable type so distance and loss come out right.`,
      `<b>Read the peaks:</b> Marker → Peak Search. Write down the biggest peak and how far out it is. Save: ${o && o.split ? `${fn('DTF_DONOR_DL')} and so on, same endings as Return Loss` : `${fn('DTF_DONOR')} or ${fn('DTF_DAS')}`}.`,
      o && o.split ? `<b>Do the other three lines</b> the same way: DL donor, UL donor, DAS DL, DAS UL. Each line only carries one direction, but sweep the whole range above anyway.` : `<b>Do the other line</b> the same way: donor first, then DAS.`]) +
    ex('What good looks like:', `Return Loss stays under the limit line across the whole band. On DTF, small bumps at each connector and splitter, and the last antenna at the end.`) +
    ex('A tall spike on DTF:', `bad connector, crushed or kinked cable, or water. The distance tells you where to walk to. Fix it and sweep again.`) +
    ex('Return Loss "fails" but DTF looks clean:', `check your cal and your jumper first. A bad jumper fails every line.`));

  const testDL = bands => `Use an <b>unused test frequency</b>, not an assigned channel. Our standard: ${bands.map(B => `<b>${B.name} → ${TESTF[B.key].dl} MHz</b>`).join(', ')}. Check it's empty on the Anritsu first.`;

  const ulmax = (bands, o) => box('Step by step: max uplink output and spurious emissions on the Anritsu',
    `<p class="explain"><b>Hook up:</b> signal generator → BDA ${P(pt(o).sIn)} port. BDA ${P(pt(o).dOut)} → <b>30 dB pad</b> → Anritsu ${P('RF In')}. ${o && o.split ? 'Those two cables' : 'Both cables'} off the BDA, so the tone never reaches an antenna.</p>` +
    `<p class="explain"><b>A. Max uplink output</b></p>` +
    ol([`${padOn} Amplitude → External Loss <b>30 dB</b>. Ref Level <b>+30 dBm</b>, Input Atten <b>20 dB</b>.`,
      `<b>Tone:</b> an unused UL test frequency. Our standard: ${bands.map(B => `${B.name} → ${TESTF[B.key].ul}`).join(', ')} MHz. Check it's empty first. Start the generator around <b>−50 dBm</b>.`,
      `<b>Anritsu:</b> Center = the UL test frequency, Span 1 MHz, RBW 3 kHz, VBW 1 kHz, Max Hold, Marker 1 on the tone.`,
      `<b>Turn the tone up</b> a few dB at a time. The output climbs with it, then stops. Where it stops is the <b>max uplink output</b>. Don't keep pushing past that.`,
      `<b>Save:</b> ${fn('UL_MAX')}. The number goes in the report's Max Uplink Output box.`]) +
    ex('Good:', `it tops out near the UL limit set in the GUI (example: 14.1 dBm).`) +
    `<p class="explain"><b>B. Uplink spurious emissions</b> (the report's Uplink Spurious Emissions screenshot). Same hookup, tone still on at the level where the output stopped climbing in A.</p>` +
    ol([`<b>Amplitude:</b> Ref Level <b>+20 dBm</b>, Input Atten <b>20 dB</b>, External Loss <b>30 dB</b> still on.`,
      `<b>Freq / Span:</b> Center = the middle of the UL band. ${each(bands, B => big(B) ? 'Span about 70 MHz' : 'Span about 10 MHz')}, so you see past both band edges.`,
      `<b>BW:</b> RBW <b>10 kHz</b>, VBW <b>3 kHz</b>. <b>Trace:</b> Max Hold, let it run about 10 sweeps.`,
      `<b>Markers:</b> Marker 1 → Peak Search (your tone). Marker 2 → Next Peak on the highest thing <b>outside</b> the band. Marker Table On.`,
      `<b>Save:</b> Shift → File (7) → Save, type JPEG, ${fn('UL_SPUR')}.`,
      `<b>Put it back:</b> generator off, cables back on the BDA, torqued.`]) +
    ex('Good:', `your tone and the band's hump, then it drops off at the edges with nothing poking up outside. A spike outside the band = a spur or the start of oscillation, find it before you leave. The FCC limit for signal booster spurious emissions is generally −13 dBm, check with your lead.`) +
    ex('Done:', 'generator off before you unhook anything.'));

  const gain = () => `<p class="note">Full measured system gain, channel by channel, is its own step now: <a href="#step-11B">step 11B</a> below.</p>`;

  // ---------- step 11B: measured system gain ----------
  const OFF = { '700': 30, '800': -45 };
  const nm = x => { if (x == null || x === '') return null; const n = parseFloat(String(x).replace(/[−–]/g, '-')); return isFinite(n) ? n : null; };
  const f1 = x => (x > 0 ? '+' : '') + x.toFixed(1);
  const sgSug = (o, dir) => { const g = dir === 'dl' ? o.dlset : o.ulset; if (nm(g) == null) return null; let t = 15; const lim = nm(dir === 'dl' ? o.ceil : o.ulmax); if (lim != null) t = Math.min(t, lim - 3); return Math.min(-30, 5 * Math.floor((t - g) / 5)); };
  const sg = (list, o) => {
    const q = pt(o), split = o && o.split;
    const intro = `<p class="note optnote" style="font-size:15px"><b>This step is optional. It's only for Michael Moses.</b></p><p class="why"><b>What it is:</b> you feed the BDA a known tone, read what comes out, and gain = out − in. It's the proof that the gain you set in the GUI is what the BDA really does.</p><p class="why"><b>Why:</b> the AHJ report has a Measured System Gain table, and this fills it. If measured is way off the gain you set, something's wrong: a bad pad, a wrong setting, a dead amp, or the BDA compressing because the tone was too hot.</p>`;
    const steps = box('Step by step on the Anritsu', ol([
      `<b>Make it safe.</b> BDA on, RF on. Take <b>${split ? 'all four cables' : 'both cables'} off the BDA</b> so the tone never reaches an antenna. These are real channel frequencies.`,
      `<b>Pad on.</b> ${padOn} Put the <b>30 dB pad</b> on ${P('RF In')}. Amplitude → External Loss <b>30 dB</b>. Ref Level <b>+20 dBm</b>, Atten <b>10 dB</b>.`,
      `<b>Downlink hookup:</b> Anritsu ${P('Sig gen out')} → BDA ${P(q.dIn)}. BDA ${P(q.sOut)} → 30 dB pad → Anritsu ${P('RF In')}.`,
      `<b>Set the generator:</b> CW, on the first DL channel below, at the <b>generator level</b> shown below (never above −30 dBm). That level keeps the output around +15 dBm, under the BDA's limit. Too hot and the BDA clamps and the gain reads low.`,
      `<b>Set the analyzer:</b> Center = same frequency, Span 1 MHz, RBW 3 kHz, VBW 1 kHz. Marker 1 → Peak Search.`,
      `<b>Write it down:</b> type the marker reading in the DL table below. The pad is already counted because External Loss is 30. Gain fills in by itself.`,
      `<b>Next channel:</b> change the generator and center frequency, read, type. Control channel site: the control channel is enough. Traffic site: every channel.`,
      `<b>Save</b> one screenshot: ${fn('GAIN_DL')}.`,
      `<b>Uplink:</b> ${split ? 'move both' : 'flip it'}. Generator → BDA ${P(q.sIn)} on the UL frequency, at the UL generator level. BDA ${P(q.dOut)} → 30 dB pad → ${P('RF In')}. Same reads, type them in the UL table. Save ${fn('GAIN_UL')}.`,
      `<b>Turn off:</b> generator off, pad off (External Loss 0), then hook ${split ? 'all four' : 'both'} cables back up and torque them.`]) +
      ex('Good:', 'every row within about <b>2 dB</b> of the gain you set.') +
      ex('All about the same amount low?', 'attenuation in the GUI you didn\'t put in step 6 or 9. Real gain = GUI gain − attenuation.') +
      ex('Only the strongest channels low?', 'the tone is too hot and the BDA is limiting. Drop the generator 10 dB and read again.'), 'sg-how');
    const band = (x, i) => {
      const off = OFF[x.B.key], s = x.s || {};
      const inp = (k, v, ph, cls) => `<input data-k="${k}" value="${v ?? ''}" inputmode="decimal" placeholder="${ph}"${cls ? ` class="${cls}"` : ''}>`;
      const rows = dir => x.chans.map((c, j) => `<tr><td data-sgf="${i}.${dir}.${j}">${dir === 'ul' && off == null ? inp(`${x.ch}.${j}.fu`, c.fu, 'UL MHz') : '—'}</td><td>${inp(`${x.ch}.${j}.${dir === 'dl' ? 'gd' : 'gu'}`, c[dir === 'dl' ? 'gd' : 'gu'], 'out')}</td><td data-sgg="${i}.${dir}.${j}">—</td></tr>`).join('');
      const tbl = (dir, t) => `<p class="sgh">${t}</p><div class="tw"><table class="grid sgt"><tr><th>${dir === 'dl' ? 'DL' : 'UL'} freq (MHz)</th><th>Measured out (dBm)</th><th>Gain (dB)</th></tr>${rows(dir)}</table></div>`;
      return (list.length > 1 ? `<h3 class="sgb">${x.B.name}</h3>` : '') +
        `<div class="fields"><div class="fld"><label>DL generator level (dBm)</label>${inp(x.key + '.sgIn', s.sgIn, 'auto')}</div><div class="fld"><label>UL generator level (dBm)</label>${inp(x.key + '.sgInU', s.sgInU, 'auto')}</div></div>` +
        `<p class="note" data-sgn="${i}">—</p>` + tbl('dl', 'Downlink') + tbl('ul', 'Uplink');
    };
    return intro + steps + list.map(band).join('') + `<p class="note">Everything you type here goes into the report's Measured System Gain table.</p>`;
  };
  const sgUpd = list => list.forEach((x, i) => {
    const o = x.o || {}, s = x.s || {}, off = OFF[x.B.key];
    const sug = { dl: sgSug(o, 'dl'), ul: sgSug(o, 'ul') }, inn = { dl: nm(s.sgIn) ?? sug.dl, ul: nm(s.sgInU) ?? sug.ul }, set = { dl: nm(o.dlset), ul: nm(o.ulset) };
    const n = document.querySelector(`[data-sgn="${i}"]`);
    if (n) n.innerHTML = set.dl == null && set.ul == null ? 'Finish steps 6 and 9 first. The generator level comes from the gain you set.' :
      ['dl', 'ul'].map(d => set[d] == null ? '' : `<b>${d.toUpperCase()}:</b> gain set ${set[d].toFixed(1)} dB. Generator ${inn[d] == null ? '—' : inn[d].toFixed(0)} dBm${nm(d === 'dl' ? s.sgIn : s.sgInU) == null ? ' (auto)' : ''}, expect about ${inn[d] == null ? '—' : f1(inn[d] + set[d])} dBm out.`).filter(Boolean).join('<br>');
    let ok = 0, bad = 0;
    ['dl', 'ul'].forEach(d => x.chans.forEach((c, j) => {
      const f = nm(c.f), fc = document.querySelector(`[data-sgf="${i}.${d}.${j}"]`);
      if (fc && !(d === 'ul' && off == null)) fc.textContent = f == null ? `ch ${j + 1}` : (d === 'ul' ? (f + off).toFixed(4) : f.toFixed(4));
      const out = nm(c[d === 'dl' ? 'gd' : 'gu']), g = out != null && inn[d] != null ? out - inn[d] : null, df = g != null && set[d] != null ? g - set[d] : null;
      const gc = document.querySelector(`[data-sgg="${i}.${d}.${j}"]`), dc = document.querySelector(`[data-sgd="${i}.${d}.${j}"]`);
      if (gc) gc.textContent = g == null ? '—' : g.toFixed(1);
      if (dc) { dc.textContent = df == null ? '—' : f1(df) + (Math.abs(df) <= 2 ? ' ✓' : ' ✗'); dc.style.color = df == null ? '' : Math.abs(df) <= 2 ? 'var(--ok,#3fb950)' : 'var(--bad,#f85149)'; }
      if (df != null) Math.abs(df) <= 2 ? ok++ : bad++;
    }));
    const v = document.querySelector(`[data-sgv="${i}"]`);
    if (v) { v.className = 'verdict ' + (bad ? 'bad' : ok ? 'ok' : 'na'); v.textContent = bad ? `${bad} reading${bad === 1 ? '' : 's'} more than 2 dB off the gain set. See the tips in the step by step.` : ok ? `All ${ok} reading${ok === 1 ? '' : 's'} within 2 dB of the gain set.` : 'Type a measured output to check it.'; }
  });

  // ---------- optional steps: turn off what this job doesn't need ----------
  const OPTS = [
    ['ant', '0B Antenna verification', 'Inject and walk each antenna with the BDA off.', 1],
    ['xp', 'Cross paths (step 1)', 'Roof-to-roof and inside-to-inside leak on a split BDA.', 0, '.opt-xp'],
    ['tp', 'Two-point check (step 4)', 'Anritsu vs GUI Power IN on the strongest and weakest channel.', 0],
    ['sg', '11B Measured system gain', 'Fills the report\'s Measured System Gain page. Off leaves that page out.', 1]];
  const OK = 'ws-opt';
  const opts = () => { let o = {}; try { o = JSON.parse(localStorage.getItem(OK) || '{}') } catch (e) {} const r = {}; OPTS.forEach(([k, , , d]) => r[k] = o[k] == null ? d : o[k] ? 1 : 0); return r; };
  const optApply = () => { const o = opts(); OPTS.forEach(([k]) => document.documentElement.classList.toggle('off-' + k, !o[k])); };
  const optPanel = () => {
    if (document.getElementById('stepopts')) return;
    const first = document.querySelector('section.card[id^="step-"]'); if (!first) return;
    const o = opts(), list = OPTS.filter(x => !x[4] || document.querySelector(x[4]));
    const el = document.createElement('section'); el.className = 'card'; el.id = 'stepopts';
    el.innerHTML = `<details><summary><b>Steps for this job</b> <span class="optsum"></span></summary><p class="why">Turn off what this job doesn't need. It disappears from the sheet, and the report follows. Your picks are remembered on this device.</p>` +
      list.map(([k, t, d]) => `<label class="optrow"><input type="checkbox" data-opt="${k}"${o[k] ? ' checked' : ''}><span><b>${t}</b><br><small>${d}</small></span></label>`).join('') + `</details>`;
    first.insertAdjacentElement('afterend', el); optSum();
  };
  const optSum = () => { const el = document.querySelector('#stepopts .optsum'); if (!el) return; const o = opts(), list = OPTS.filter(x => !x[4] || document.querySelector(x[4])); const off = list.filter(x => !o[x[0]]).map(x => x[1].replace(/ \(.*\)/, '')); el.textContent = off.length ? '· off: ' + off.join(', ') : '· all steps on'; };
  document.addEventListener('change', e => {
    const k = e.target && e.target.dataset && e.target.dataset.opt; if (!k) return;
    let o = {}; try { o = JSON.parse(localStorage.getItem(OK) || '{}') } catch (e) {} o[k] = e.target.checked ? 1 : 0;
    try { localStorage.setItem(OK, JSON.stringify(o)) } catch (e) {}
    optApply(); optSum();
    // keep the report's copy current (same as typing)
    try { const r = JSON.parse(localStorage.getItem('report-src') || 'null'); if (r) { r.opt = opts(); localStorage.setItem('report-src', JSON.stringify(r)); } } catch (e) {}
  });
  optApply();
  document.addEventListener('DOMContentLoaded', () => { optPanel(); new MutationObserver(() => optPanel()).observe(document.body, { childList: true, subtree: true }); });

  // free-space loss from the ceiling antenna down to the PCTEL. Blank ceiling = old 30 dB rule (right at the antenna).
  const nn = v => { const x = parseFloat(String(v ?? '').replace(/[−–]/g, '-')); return isFinite(x) ? x : null; };
  const air = (ceil, pct, f) => { const c = nn(ceil); if (c == null) return 30; const p = nn(pct) ?? 4; const ft = Math.max(c - p, 1); const fm = nn(f) || 800; return 20 * Math.log10(ft * 0.3048) + 20 * Math.log10(fm) - 27.55; };
  window.GUIDE = { air, opts, start, sweep, testDL, ulmax, gain, sg, sgUpd, sgSug, TESTF, SPLIT: { split: true } };

  // styles for the bits the worksheets don't already have
  const css = document.createElement('style');
  css.textContent = '.gpad{display:inline-block;font:700 11px/1 var(--mono,monospace);padding:3px 6px;border-radius:4px;margin-right:4px;color:#fff}.gpad.on{background:#b42318}.gpad.off{background:#1e7d3a}code.fnx{white-space:nowrap}.gtab{width:100%;border-collapse:collapse;margin:8px 0;font-size:14px}.gtab tr{display:block;border-top:1px solid var(--line,#2a3a4a);padding:7px 0}.gtab td{display:block;padding:1px 0}.gtab td:first-child{font-weight:600}.gtab small{opacity:.75}.port[data-p=rf]{color:#1d4ed8;background:#dbeafe;border-color:#1d4ed8}.port[data-p=gen]{color:#c2410c;background:#ffedd5;border-color:#c2410c}.port[data-p=vna]{color:#7e22ce;background:#f3e8ff;border-color:#7e22ce}code.fn,code.fname,code.fnx{color:#047857;background:#d1fae5;border:1px solid #34d399;border-radius:4px;padding:1px 6px;font-weight:700}@media (prefers-color-scheme:dark){.port[data-p=rf]{color:#93c5fd;background:rgba(59,130,246,.18);border-color:#60a5fa}.port[data-p=gen]{color:#fdba74;background:rgba(249,115,22,.18);border-color:#fb923c}.port[data-p=vna]{color:#d8b4fe;background:rgba(168,85,247,.18);border-color:#c084fc}code.fn,code.fname,code.fnx{color:#6ee7b7;background:rgba(16,185,129,.16);border-color:#34d399}}.sgt td,.sgt th{text-align:center}.sgt input{width:100%;text-align:center}.sgh{font-weight:700;margin:12px 0 4px}h3.sgb{margin:16px 0 6px}html.off-ant #step-0B,html.off-sg #step-11B,html.off-tp .opt-tp,html.off-xp .opt-xp{display:none!important}#stepopts summary{cursor:pointer;font-size:16px}#stepopts .optsum{font-weight:400;opacity:.75;font-size:14px}.optrow{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid rgba(127,127,127,.25);cursor:pointer}.optrow input{width:22px;height:22px;margin-top:2px;flex:none}.optrow small{opacity:.8}';
  document.head.appendChild(css);

  // two views: the commissioning steps, and every Anritsu screenshot the report needs
  const VK = 'ws-view';
  const isGuide = d => /^(Step by step|Before you start: Anritsu)/.test(((d.querySelector(':scope > summary') || {}).textContent || '').trim());
  const RPT = /^(RL|DTF|ISO|DL_DONOR|DL_OUT|UL_MAX|UL_SPUR|UL_NOISE|GAIN_DL|GAIN_UL)/;
  const view = () => { try { return localStorage.getItem(VK) === 's' ? 's' : 'c' } catch (e) { return 'c' } };
  const setView = (m, to) => {
    try { localStorage.setItem(VK, m) } catch (e) {}
    const h = document.documentElement; h.classList.toggle('view-s', m === 's'); h.classList.toggle('view-c', m !== 's');
    document.querySelectorAll('#wsview [data-view]').forEach(b => { b.classList.toggle('on', b.dataset.view === m); b.setAttribute('aria-pressed', b.dataset.view === m) });
    if (m === 's') document.querySelectorAll('details.shotg').forEach(d => d.open = true);
    const el = to && document.getElementById(to);
    if (el) el.scrollIntoView({ block: 'start' }); else { const w = document.getElementById('wsview'); if (w) scrollTo(0, w.getBoundingClientRect().top + scrollY - 70); }
  };
  document.documentElement.classList.add(view() === 's' ? 'view-s' : 'view-c');
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-view],[data-goshot],[data-gostep]'); if (!b) return;
    if (b.dataset.view) setView(b.dataset.view);
    else if (b.dataset.goshot) setView('s', b.dataset.goshot);
    else setView('c', b.dataset.gostep);
  });
  const shots = () => {
    const app = document.getElementById('app'); if (!app) return;
    if (!document.getElementById('wsview')) {
      const w = document.createElement('div'); w.id = 'wsview';
      w.innerHTML = '<div class="seg" role="group" aria-label="Worksheet view"><button type="button" data-view="c">Commission steps</button><button type="button" data-view="s">Anritsu screenshots</button></div>' +
        '<p class="vnote vs">Every Anritsu screenshot the report needs, in the order you take them. Each one says what to hook up, the settings, and the file name to save. Your numbers stay in the commission steps.</p>' +
        '<p class="vnote vc">These are the steps to get your gains. Where the report needs an Anritsu screenshot, the step says so at the top, with the file name. How to take each one is under <b>Anritsu screenshots</b>.</p>';
      app.before(w);
      const cl = document.createElement('div'); cl.id = 'shotlist'; cl.className = 'vs'; w.appendChild(cl);
      const m = view(); w.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === m));
    }
    document.querySelectorAll('details').forEach(d => { if (!d.classList.contains('shotg') && isGuide(d)) { d.classList.add('shotg'); if (view() === 's') d.open = true; } });
    document.querySelectorAll('.card').forEach(card => {
      const gs = [...card.querySelectorAll('details.shotg')];
      card.classList.toggle('has-shots', gs.length > 0);
      if (!gs.length) return;
      gs.forEach(g => { let n = g; while (n && n !== card) { n.classList.add('shot-keep'); n = n.parentElement; } });
      const steps = gs.filter(g => /^Step by step/.test((g.querySelector(':scope > summary') || {}).textContent.trim()));
      const names = [...new Set(steps.flatMap(g => [...g.querySelectorAll('code')].map(c => c.dataset.fn || (c.textContent.match(/^SITE_(.+)$/) || [])[1]).filter(f => f && RPT.test(f))))];
      if (!names.length) return;
      let note = card.querySelector(':scope > .shotnote');
      if (!note) { note = document.createElement('div'); note.className = 'shotnote'; const h = card.querySelector(':scope > h2'); h ? h.after(note) : card.prepend(note); }
      const html = '<b>Report screenshot' + (names.length > 1 ? 's' : '') + ' at this step:</b> ' + names.map(f => '<code>SITE_' + f + '</code>').join(' ') +
        ' <button type="button" class="goshot" data-goshot="' + card.id + '">How to take ' + (names.length > 1 ? 'them' : 'it') + '</button><button type="button" class="gostep" data-gostep="' + card.id + '">Back to this step</button>';
      if (note.dataset.h !== html) { note.dataset.h = html; note.innerHTML = html; }
    });
    shotList();
  };
  const SK = 'ws-shots:' + location.pathname;
  const shotState = () => { try { return JSON.parse(localStorage.getItem(SK) || '{}') } catch (e) { return {} } };
  const REQ = [['ISO_DL', 'Isolation, downlink', 'step-1'], ['ISO_UL', 'Isolation, uplink', 'step-1'], ['DL_DONOR', 'Donor signal', 'step-4'], ['DL_OUT', 'Downlink output', 'step-11'],
    ['UL_NOISE_ON', 'Uplink noise, RF on', 'step-11'], ['UL_NOISE_OFF', 'Uplink noise, RF off', 'step-11'], ['UL_MAX', 'Uplink max output', 'step-11'], ['UL_SPUR', 'Uplink spurious', 'step-11']];
  const shotList = () => {
    const el = document.getElementById('shotlist'); if (!el) return;
    let bands = []; try { if (typeof PAIR !== 'undefined' && PAIR.bands) bands = PAIR.bands; else if (typeof BAND !== 'undefined') bands = [BAND]; } catch (e) {}
    if (!bands.length) bands = [{ name: '' }];
    const extra = [];
    ['step-0A', 'step-11B'].forEach(id => { const n = document.querySelector('#' + id + ' > .shotnote'); if (n) n.querySelectorAll('code').forEach(c => { const f = c.dataset.fn || (c.textContent.match(/^SITE_(.+)$/) || [])[1]; if (f && !extra.some(x => x[0] === f)) extra.push([f, id === 'step-0A' ? 'Sweep' : 'Measured gain', id]); }); });
    extra.filter(x => /^RL_/.test(x[0])).forEach(x => { const d = 'DTF_' + x[0].slice(3); if (!extra.some(y => y[0] === d)) extra.splice(extra.findIndex(y => y[2] !== 'step-0A') < 0 ? extra.length : extra.findIndex(y => y[2] !== 'step-0A'), 0, [d, 'Sweep', 'step-0A']); });
    const st = shotState();
    const row = ([f, t, id]) => `<li><label><input type="checkbox" data-shot="${f}"${st[f] ? ' checked' : ''}><code>SITE_${f}</code><span>${t}</span></label><button type="button" class="sgo" data-goshot="${id}">How</button></li>`;
    const sets = bands.map((B, i) => ({ name: B.name, items: REQ.map(([f, t, id]) => [i ? f + '_' + String(B.key).toUpperCase() : f, t, id]) }));
    const all = sets.flatMap(x => x.items), done = all.filter(x => st[x[0]]).length;
    const html = `<div class="slhead"><b>Report screenshots</b> <span class="slcount">${done} of ${all.length} done</span><button type="button" class="slclear" data-shotclear="1">Clear checks</button></div>` +
      sets.map(x => (sets.length > 1 ? `<div class="slband">${x.name}</div>` : '') + `<ol class="sl">${x.items.map(row).join('')}</ol>`).join('') +
      (extra.length ? `<details class="slx"><summary>Backup shots, not in the report (${extra.filter(x => st[x[0]]).length} of ${extra.length})</summary><ol class="sl">${extra.map(row).join('')}</ol></details>` : '');
    if (el.dataset.h !== html) { const open = (el.querySelector('details.slx') || {}).open; el.dataset.h = html; el.innerHTML = html; if (open) el.querySelector('details.slx').open = true; }
  };
  document.addEventListener('change', e => {
    const f = e.target && e.target.dataset && e.target.dataset.shot; if (!f) return;
    const st = shotState(); if (e.target.checked) st[f] = 1; else delete st[f];
    try { localStorage.setItem(SK, JSON.stringify(st)) } catch (e) {} shotList();
  });
  document.addEventListener('click', e => {
    if (!(e.target.dataset && e.target.dataset.shotclear)) return;
    if (!confirm('Clear all the screenshot checks?')) return;
    try { localStorage.removeItem(SK) } catch (e) {} shotList();
  });
  const vcss = document.createElement('style');
  vcss.textContent = '#wsview{margin:10px 0 14px}#wsview .seg{display:flex;gap:0;border:1px solid var(--line,#2a3a52);border-radius:10px;overflow:hidden;width:max-content;max-width:100%}#wsview .seg button{font:600 15px/1.2 inherit;padding:10px 16px;border:0;background:transparent;color:inherit;cursor:pointer}#wsview .seg button+button{border-left:1px solid var(--line,#2a3a52)}#wsview .seg button.on{background:var(--accent,#2f6fb5);color:#fff}#wsview .vnote{font-size:14px;color:var(--muted,#8a9bb3);margin:8px 0 0}html.view-s #wsview .vc,html.view-c #wsview .vs{display:none}' +
    '.shotnote{margin:6px 0 10px;padding:8px 12px;border-left:3px solid #34d399;background:rgba(16,185,129,.08);border-radius:6px;font-size:14.5px;line-height:1.6}.shotnote code{margin-right:4px}.shotnote button{margin-left:6px;font:600 13px inherit;padding:4px 10px;border-radius:6px;border:1px solid #34d399;background:transparent;color:inherit;cursor:pointer}html.view-c .shotnote .gostep,html.view-s .shotnote .goshot{display:none}' +
    '#shotlist{margin:12px 0 0;padding:12px 14px;border:1px solid var(--line,#2a3a52);border-radius:10px;background:var(--card,transparent)}#shotlist .slhead{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px}#shotlist .slcount{color:var(--muted,#8a9bb3);font-size:14px}#shotlist .slclear{margin-left:auto;font:600 13px inherit;padding:4px 10px;border-radius:6px;border:1px solid var(--line,#2a3a52);background:transparent;color:inherit;cursor:pointer}#shotlist .slband{font-weight:700;margin:8px 0 2px}#shotlist ol.sl{list-style:none;margin:0;padding:0}#shotlist ol.sl li{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--line,rgba(127,127,127,.2))}#shotlist ol.sl label{display:flex;align-items:center;gap:8px;flex:1;cursor:pointer;flex-wrap:wrap}#shotlist input[type=checkbox]{width:20px;height:20px;accent-color:#10b981;flex:none}#shotlist li:has(input:checked) span,#shotlist li:has(input:checked) code{opacity:.55;text-decoration:line-through}#shotlist .sgo{font:600 13px inherit;padding:3px 10px;border-radius:6px;border:1px solid #34d399;background:transparent;color:inherit;cursor:pointer}#shotlist details.slx{margin-top:8px}#shotlist details.slx summary{cursor:pointer;font-size:14px;color:var(--muted,#8a9bb3)}html.view-c #shotlist{display:none}'+'#app .card{scroll-margin-top:72px}html.view-c details.shotg{display:none}html.view-s #app .card:not(.has-shots){display:none}html.view-s .card.has-shots>:not(h2):not(.shotnote):not(.shot-keep){display:none}html.view-s .shot-keep:not(details)>:not(.shot-keep){display:none}html.view-s #step- h2{display:none}';
  document.head.appendChild(vcss);

  // fill the site code into every SITE_ file name on the page
  const codeInput = () => document.querySelector('input[data-k$="site.code"]');
  const fill = () => {
    shots();
    // optional steps / parts get a one-line flag at the top
    const optTag = (el, t) => { if (!el || el.querySelector(':scope > .optnote')) return; const p = document.createElement('p'); p.className = 'note optnote'; p.style.fontSize = '15px'; p.innerHTML = '<b>' + t + '</b>'; const h = el.querySelector(':scope > h2'); h ? h.after(p) : el.prepend(p); };
    optTag(document.getElementById('step-0B'), 'This step is optional.');
    document.querySelectorAll('.opt-tp, .opt-xp').forEach(el => optTag(el, 'This part is optional.'));
    const v = ((codeInput() || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9-]+/g, '') || 'SITE';
    // plain-text file names (like a "Save: SITE_ISO_DL" note) become code chips too
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => /SITE_[A-Z0-9]/.test(n.nodeValue) && !n.parentElement.closest('code,script,style,textarea,input,select') ? 1 : 2 });
    const hits = []; while (w.nextNode()) hits.push(w.currentNode);
    hits.forEach(n => { const f = document.createDocumentFragment(); n.nodeValue.split(/(SITE_[A-Z0-9_]+[A-Z0-9])/).forEach((part, i) => { if (i % 2) { const c = document.createElement('code'); c.textContent = part; f.appendChild(c); } else if (part) f.appendChild(document.createTextNode(part)); }); n.replaceWith(f); });
    document.querySelectorAll('code').forEach(c => {
      if (!c.dataset.fn) { if (!/^SITE_/.test(c.textContent)) return; c.dataset.fn = c.textContent.slice(5); c.classList.add('fnx'); }
      const t = v + '_' + c.dataset.fn; if (c.textContent !== t) c.textContent = t;
    });
  };
  let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; fill(); }); };
  document.addEventListener('DOMContentLoaded', () => { fill(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); });
  document.addEventListener('input', e => { if (e.target.matches && e.target.matches('input[data-k$="site.code"]')) fill(); });
})();
