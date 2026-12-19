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
      `<b>Measurement:</b> Return Loss. Limit line on at <b>10 dB</b> (or your company's number), pass/fail on.`,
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

  // ---------- Signal Hound (SA124B analyzer + Signal Hound generator, both on USB to a laptop) ----------
  // Same readings and file names as the Anritsu guides, just Spike and generator controls.
  // Spike: Sweep Settings panel (Center, Span, Ref Level, Atten, RBW, VBW), Measurements panel (Trace Type, Marker, Active,
  // Set Freq, Peak Search, Next Peak), Settings → Reference Level Offset, File → Save as Image.
  // VSG generator software: Freq, Level (dBm), RF on, Mod off = plain CW tone.
  const DEVK = 'ws-dev';
  // Anritsu S412E + PCTEL only (the Signal Hound pick was taken out); Signal Hound guides below are kept but never shown
  const dev = () => 'anr';
  try { localStorage.removeItem(DEVK) } catch (e) {}
  const RLO = n => `Settings → <b>Reference Level Offset ${n} dB</b>${n ? ' (RLO shows on the screen)' : ''}`;
  const gen = (f, lvl) => `<b>Generator:</b> Freq <b>${f}</b>, Level <b>${lvl}</b>, Mod <b>off</b>, RF <b>on</b>.`;
  const saveSH = n => `<b>Save:</b> File → <b>Save as Image</b> → PNG, name it ${n}. Keep the whole picture, don't crop the top right corner. That's where Spike prints the markers, and where the report reads them.`;
  const shMid = B => B.uloff != null && B.dlStart != null ? (B.dlStart + B.dlStop) / 2 + B.uloff : null;
  const shSpan = B => B.dlStop != null ? B.dlStop - B.dlStart + 20 : 10;
  const ulBand = B => shMid(B) != null ? `Center <b>${shMid(B)} MHz</b>, Span <b>${shSpan(B)} MHz</b>` : `Center = middle of your UL channels, Span <b>10 MHz</b>`;
  const dlBand = B => big(B) && B.dlStart != null ? `Start <b>${B.dlStart}</b>, Stop <b>${B.dlStop} MHz</b>` : `Center = middle of your channels, Span <b>2 to 3 MHz</b> (wider if they're spread out)`;
  const hs = (title, body) => box(title, body);
  const SH = {
    start: (bands, o) => hs('Before you start: Signal Hound, Spike, the 30 dB pad, saving screenshots',
      ex('The gear:', `the <b>SA124B</b> analyzer and the <b>Signal Hound generator</b>, both on USB to the laptop. <b>Spike</b> runs the analyzer. The generator runs in its own app: set <b>Freq</b>, <b>Level (dBm)</b>, turn <b>Mod off</b> for a plain tone, then <b>RF on</b>. If yours is a TG124A tracking generator instead, it's in Spike under Utilities → Tracking Generator Controls, and it only goes from −10 to −30 dBm.`) +
      ex('Two rules that save the Signal Hound:', `the analyzer input tops out at <b>+20 dBm</b>, so anything coming out of the BDA goes through a <b>30 dB pad</b> first. And never put the generator into a cable that's still hooked to a powered BDA.`) +
      `<table class="gtab">` +
      [['0A Sweep', 'Not on the Signal Hound. Needs a cable and antenna analyzer.'], ['1 Isolation' + (o && o.split ? ' (both loops, both cross paths)' : ''), padOff + ' Reference Level Offset 0'], ['4 Donor / Power IN', padOff + ' Reference Level Offset 0'], ['11 Output, gain step, noise, max UL, spurious', padOn + ' Reference Level Offset 30'], ['11B Measured system gain', padOn + ' Reference Level Offset 30']].concat(o && o.split ? [['11 Desense check', padOn + ' Reference Level Offset 30']] : [])
        .map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') + `</table>` +
      ex('The rule:', `pad on = ${RLO(30)}. Pad off = Reference Level Offset 0. Change both together, every time. Forget it and the reading is 30 dB off.`) +
      ex('Where things are in Spike:', `<b>Sweep Settings</b> panel: Center, Span, Ref Level, Atten (leave it Auto), RBW, VBW. <b>Measurements</b> panel: Trace Type (Clear &amp; Write, Max Hold, Average), and markers: pick a <b>Marker</b>, turn on <b>Active</b>, then <b>Set Freq</b> to type a frequency or <b>Peak Search</b> to jump to the top. Spike prints every active marker in the top right of the plot.`) +
      `<p class="explain"><b>How to save a screenshot:</b></p>` +
      ol([`<b>Get the screen right first.</b> Markers on, trace settled.`, `<b>File → Save as Image.</b> Pick PNG.`, `<b>Type the name</b> from the list below (tap <b>Copy</b> next to a name and paste it in). Put your site code in the <b>Site code</b> box above and every name on this page fills in with it.`, `<b>Save it in one folder per site.</b> Spike remembers the last folder.`, `<b>Don't crop it.</b> The report reads the marker lines in the top right corner.`]) +
      ex('Before you leave site:', 'open a few of the files on the laptop. A blank or wrong screenshot is a trip back.') +
      `<table class="gtab">` +
      (o && o.split ? [['1', 'ISO_DL', 'DL loop'], ['1', 'ISO_UL', 'UL loop'], ['1', 'ISO_XD', 'Cross path: UL donor into DL donor'], ['1', 'ISO_XS', 'Cross path: DAS DL into DAS UL']] : [['1', 'ISO_DL', 'DL test tone, marker on it'], ['1', 'ISO_UL', 'UL test tone, marker on it']]).concat([
        ['4', 'DL_DONOR', 'Donor channels, a marker on each'], ['11', 'DL_OUT', 'BDA output, a marker on each channel'], ['11', 'UL_NOISE_ON', 'UL band, BDA on (then _OFF with UL RF off)'], ['11', 'UL_MAX', 'UL test tone at the BDA\'s limit'], ['11', 'UL_SPUR', 'Wide span past both band edges'], ['11B', 'GAIN_DL', 'Measured system gain (GAIN_UL for uplink)']]).concat(o && o.split ? [['11', 'DESENSE_ON', 'UL floor with DL running (then _OFF)']] : [])
        .map(r => `<tr><td>${r[0]}</td><td>${fn(r[1])}<br><small>${r[2]}</small></td></tr>`).join('') +
      `</table><p class="note">Second band on the same site? Add it: ${fn('ISO_DL_800')}.</p>`),
    sweep: (bands, o) => hs('Step by step: sweeps (not on the Signal Hound)',
      ex('The Signal Hound can\'t sweep.', `Return Loss and DTF need a cable and antenna analyzer (an S331E, or any Anritsu with the Cable &amp; Antenna icon). If someone on the crew has one, the steps are under the <b>Anritsu</b> pick at the top of the sheet.`) +
      ex('Same names either way:', o && o.split ? `${fn('RL_DONOR_DL')}, ${fn('DTF_DONOR_DL')} and so on, so the report still finds them.` : `${fn('RL_DONOR')}, ${fn('DTF_DONOR')}, ${fn('RL_DAS')}, ${fn('DTF_DAS')}, so the report still finds them.`) +
      ex('No analyzer on site?', 'leave the sweeps out. The report just shows those boxes empty.')),
    iso: (bands, o) => hs('Step by step: isolation on the Signal Hound',
      `<p class="explain"><b>Hook up:</b> BDA RF off, ${o && o.split ? 'all four' : 'both'} cables unhooked from the BDA. The generator puts a tone into one cable and the Signal Hound listens on the other. Whatever leaks across the air is what you read.</p>` +
      ol([`<b>Test frequency:</b> ${bands.map(B => `<b>${B.name}:</b> DL ${TESTF[B.key].dl}, UL ${TESTF[B.key].ul} MHz`).join('<br>')}. Pick another if something's already on it.`,
        `<b>Spike:</b> ${RLO(0)}. Ref Level <b>−20 dBm</b>, Atten Auto. Center = the test frequency, Span <b>1 MHz</b>. RBW <b>1 kHz</b>, VBW <b>1 kHz</b>. Trace Type <b>Clear &amp; Write</b> (not Max Hold, a radio next door would stick).`,
        `<b>Check it's empty first:</b> generator RF off, look at the test frequency. You want flat floor.`,
        `<b>DL:</b> generator → the <b>DAS ${o && o.split ? 'DL ' : ''}cable</b>. Signal Hound → the <b>${o && o.split ? 'DL donor' : 'donor'} cable</b>. ${gen('the DL test frequency', '+10 dBm')} Type <b>+10</b> as Injected.`,
        `<b>Marker:</b> Marker 1, Active, <b>Set Freq</b> → the test frequency. Don't Peak Search, a stronger signal nearby can grab it. The marker dBm is your DL reading. ${saveSH(fn('ISO_DL'))}`,
        `<b>UL:</b> generator → the <b>${o && o.split ? 'UL donor' : 'donor'} cable</b>, Signal Hound → the <b>DAS ${o && o.split ? 'UL ' : ''}cable</b>. Generator and Center on the UL test frequency, Marker 1 Set Freq onto it. Read, then save ${fn('ISO_UL')}.`,
        `<b>Done:</b> generator RF off before you unhook anything.`]) +
      ex('How to read it:', 'isolation = what you put in minus what you read. +10 in and a read of −97.7 means 107.7 dB.') +
      ex('Tone sits in the floor:', 'isolation is at least "injected minus the floor." Write the floor number in as the read, it\'s the safe answer.')),
    cross: (bands, o) => hs('Step by step: cross paths on the Signal Hound',
      `<p class="explain"><b>Same setup as isolation:</b> ${RLO(0)}, Ref Level −20 dBm, Span 1 MHz, RBW 1 kHz, VBW 1 kHz, Clear &amp; Write, Marker 1 Set Freq onto the test frequency. Generator at <b>+10 dBm</b>.</p>` +
      ol([`<b>Donor side:</b> generator → <b>UL donor</b> cable on the <b>UL test frequency</b> (${bands.map(B => `${B.name} ${TESTF[B.key].ul}`).join(', ')} MHz). Signal Hound → <b>DL donor</b> cable. Read the marker → "Donor UL → donor DL read". ${saveSH(fn('ISO_XD'))}`,
        `<b>DAS side:</b> generator → <b>DAS DL</b> cable on the <b>DL test frequency</b> (${bands.map(B => `${B.name} ${TESTF[B.key].dl}`).join(', ')} MHz). Signal Hound → <b>DAS UL</b> cable. Read → "DAS DL → DAS UL read". Save ${fn('ISO_XS')}.`].concat(bands.length > 1 ? ['<b>Second band:</b> same two reads on that band\'s test frequencies.'] : [])) +
      ex('Expect these stronger than the loop reads.', 'The donors are usually a few feet apart, so −40 to −60 is common.')),
    donor: (bands, o) => hs('Step by step: reading the donor on the Signal Hound',
      `<p class="explain"><b>Hook up:</b> BDA off. Unhook the <b>${o && o.split ? 'DL donor' : 'donor'}</b> jumper at the BDA ${P(pt(o).dIn)} port and connect it to the Signal Hound. No pad, donor signal is weak (around −40 to −90).</p>` +
      ol([`<b>Spike:</b> ${RLO(0)}. Ref Level <b>−20 dBm</b>, Atten Auto.`,
        `<b>Freq:</b> ${bands.map(B => `<b>${B.name}:</b> ${dlBand(B)}`).join('<br>')}`,
        `<b>BW:</b> RBW <b>3 kHz</b>, VBW <b>1 kHz</b>, so each channel shows as its own spike.`,
        `<b>Trace:</b> Type <b>Max Hold</b>. Leave it 5 to 15 min. Voice channels only key during calls, Max Hold keeps the highest level it saw.`,
        `<b>Markers:</b> Marker 1, Active, Set Freq → the first channel. Then Marker 2, 3 and on, one per channel (Spike has 9). All of them print in the top right.`,
        `<b>Read:</b> each marker's dBm goes in the Power IN table below.`,
        `${saveSH(fn('DL_DONOR'))} More than 9 channels? Save the first 9, move the markers, save again as ${fn('DL_DONOR_2')}.`]) +
      ex('A marker reading the floor:', 'that channel hasn\'t keyed yet. Leave Max Hold on longer.') +
      ex('A big spike that isn\'t on your list:', 'someone else\'s signal. If it\'s stronger than your channels and close to them, tell your lead.')),
    out: (bands, o) => hs('Step by step: output power, gain step and noise on the Signal Hound',
      `<p class="explain"><b>Protect the Signal Hound first.</b> BDA output goes through a <b>30 dB pad</b> every time. Then ${RLO(30)}, so every reading is the real BDA output.</p>` +
      `<p class="explain"><b>A. Output power per channel</b> (BDA ${P(pt(o).sOut)} → 30 dB pad → Signal Hound)</p>` +
      ol([`<b>Spike:</b> Ref Level <b>+20 dBm</b> (+30 if the spikes hit the top), Atten Auto.`,
        `<b>Freq:</b> ${bands.map(B => `<b>${B.name}:</b> ${dlBand(B)}`).join('<br>')}`,
        `<b>BW:</b> RBW <b>10 kHz</b>, VBW <b>3 kHz</b>. <b>Trace:</b> Max Hold.`,
        `<b>Markers:</b> Marker 1 → <b>Peak Search</b> on the strongest channel. More markers, one per channel, with Set Freq.`,
        saveSH(fn('DL_OUT'))]) +
      `<p class="explain"><b>B. Gain step check</b> (same hookup, Marker 1 on one channel): note the output, raise the BDA gain <b>10 dB</b> in the GUI, raise Ref Level 10 too. It should go up <b>about 10 dB</b>. A lot less = the amp is squashing, back off. Put the gain back when you're done.</p>` +
      `<p class="explain"><b>C. UL noise, RF on and RF off</b> (the report's two Uplink Quiescent Noise screenshots)</p>` +
      `<p class="explain"><b>Hook up:</b> BDA on. Donor UL cable off the BDA ${P(pt(o).dOut)} port. BDA ${P(pt(o).dOut)} → <b>30 dB pad</b> → Signal Hound. DAS cable stays on, no generator, no radios keyed.</p>` +
      ol([`<b>Spike:</b> ${RLO(30)}. Ref Level <b>−20 dBm</b>, Atten Auto.`,
        `<b>Freq:</b> ${bands.map(B => `<b>${B.name}:</b> ${ulBand(B)}`).join('<br>')}. That's the whole UL band plus both edges.`,
        `<b>BW:</b> RBW <b>10 kHz</b>, VBW <b>3 kHz</b>. <b>Trace:</b> Type <b>Average</b>, Avg Count <b>10</b>.`,
        `<b>RF on:</b> UL RF <b>ON</b> in the GUI. Marker 1 → <b>Peak Search</b> on the top of the noise hump. ${saveSH(fn('UL_NOISE_ON'))}`,
        `<b>RF off:</b> GUI → UL RF <b>OFF</b>. Leave Spike alone, let the average settle, Marker 1 Set Freq to the same frequency. Save ${fn('UL_NOISE_OFF')}.`,
        `<b>Put it back:</b> UL RF <b>ON</b>, donor cable back on, torqued.`]) +
      ex('Good:', 'RF on, a flat hump across the UL band, its top under <b>−43 dBm</b>. RF off, it goes flat. Spikes sticking out, or anything past the band edges, find out why before you leave.')),
    ulmax: (bands, o) => hs('Step by step: max uplink output and spurious emissions on the Signal Hound',
      `<p class="explain"><b>Hook up:</b> generator → BDA ${P(pt(o).sIn)} port. BDA ${P(pt(o).dOut)} → <b>30 dB pad</b> → Signal Hound. Both cables off the BDA, so the tone never reaches an antenna.</p>` +
      `<p class="explain"><b>A. Max uplink output</b></p>` +
      ol([`<b>Spike:</b> ${RLO(30)}. Ref Level <b>+30 dBm</b>, Atten Auto.`,
        `<b>Tone:</b> ${gen(bands.map(B => `${B.name} ${TESTF[B.key].ul}`).join(', ') + ' MHz', '−50 dBm to start')}`,
        `<b>Spike:</b> Center = the UL test frequency, Span <b>1 MHz</b>, RBW <b>3 kHz</b>, VBW <b>1 kHz</b>, Trace Max Hold, Marker 1 → Peak Search.`,
        `<b>Turn the generator up</b> a few dB at a time. The output climbs, then stops. Where it stops is the max uplink output. Don't keep pushing past that.`,
        saveSH(fn('UL_MAX'))]) +
      `<p class="explain"><b>B. Uplink spurious emissions.</b> Same hookup, tone still on at the level where the output stopped climbing.</p>` +
      ol([`<b>Spike:</b> Ref Level <b>+20 dBm</b>, offset still 30.`,
        `<b>Freq:</b> Center = middle of the UL band. ${each(bands, B => big(B) ? 'Span about 70 MHz' : 'Span about 10 MHz')}, so you see past both band edges.`,
        `<b>BW:</b> RBW <b>10 kHz</b>, VBW <b>3 kHz</b>. <b>Trace:</b> Max Hold, about 10 sweeps.`,
        `<b>Markers:</b> Marker 1 → Peak Search (your tone). Marker 2, Active → <b>Next Peak</b> until it lands on the highest thing <b>outside</b> the band.`,
        saveSH(fn('UL_SPUR')),
        `<b>Put it back:</b> generator RF off, cables back on the BDA, torqued.`]) +
      ex('Good:', 'your tone and the band\'s hump, nothing poking up outside. The FCC limit for signal booster spurious emissions is generally −13 dBm, check with your lead.')),
    desense: (bands, o) => hs('Step by step: desense check on the Signal Hound',
      ol([`<b>Hook up:</b> BDA ${P('Donor UL out')} → <b>30 dB pad</b> → Signal Hound. ${padOn} ${RLO(30)}. Nobody keys a radio.`,
        `<b>Spike:</b> Ref Level −20 dBm, Atten Auto, RBW 10 kHz, VBW 3 kHz, Trace Type <b>Average</b>. Center = middle of the UL band, Span ${bands.map(B => big(B) ? `${B.name} about 20 MHz` : `${B.name} about 10 MHz`).join(', ')}.`,
        `<b>Marker 1</b> Set Freq on an empty spot in the middle of the UL band (not a channel). Same spot for both reads.`,
        `<b>Read 1, DL on:</b> read the marker → "UL floor, DL on". Save ${fn('DESENSE_ON')}.`,
        `<b>Read 2, DL off:</b> GUI → <b>DL RF off</b> (UL stays on). Let it settle, read → "UL floor, DL off". Save ${fn('DESENSE_OFF')}.`,
        `<b>Turn DL back on</b> and check it in the GUI.`]) +
      ex('Good:', 'the two reads within about 1 dB. A few dB drop with DL off = DL leaking into the UL antennas.')),
    sg: (bands, o) => { const q = pt(o), split = o && o.split; return hs('Step by step on the Signal Hound', ol([
      `<b>Make it safe.</b> BDA on, RF on. Take <b>${split ? 'all four cables' : 'both cables'} off the BDA</b> so the tone never reaches an antenna.`,
      `<b>Pad on.</b> ${padOn} 30 dB pad on the Signal Hound. ${RLO(30)}. Ref Level <b>+20 dBm</b>, Atten Auto.`,
      `<b>Downlink hookup:</b> generator → BDA ${P(q.dIn)}. BDA ${P(q.sOut)} → 30 dB pad → Signal Hound.`,
      `<b>Generator:</b> Mod off, Freq = the first DL channel below, Level = the <b>generator level</b> shown below (never above −30 dBm), RF on.`,
      `<b>Spike:</b> Center = same frequency, Span 1 MHz, RBW 3 kHz, VBW 1 kHz. Marker 1 → Peak Search.`,
      `<b>Write it down:</b> type the marker reading in the DL table below. The pad is already counted. Gain fills in by itself.`,
      `<b>Next channel:</b> change the generator Freq and Center, read, type.`,
      `${saveSH(fn('GAIN_DL'))}`,
      `<b>Uplink:</b> ${split ? 'move both' : 'flip it'}. Generator → BDA ${P(q.sIn)} on the UL frequency, at the UL generator level. BDA ${P(q.dOut)} → 30 dB pad → Signal Hound. Same reads, UL table. Save ${fn('GAIN_UL')}.`,
      `<b>Turn off:</b> generator RF off, Reference Level Offset back to 0, cables back on and torqued.`]) +
      ex('Good:', 'every row within about <b>2 dB</b> of the gain you set.') +
      ex('Only the strongest channels low?', 'the tone is too hot and the BDA is limiting. Drop the generator 10 dB.')); }
  };

  // ---------- Full setup from a fresh preset: every click, start to saved screenshot ----------
  // Folded inside each step-by-step. Anritsu = S412E (sweeps: S412E VNA, or the S331E on a Signal Hound job).
  const fullBox = (title, steps, pre) => `<details class="full"><summary>${title}</summary><div class="fb">${pre || ''}${ol(steps)}</div></details>`;
  const neg = '(use the <b>+/−</b> key for the minus)';
  const AR = {  // S412E spectrum analyzer
    mode: `<b>Mode:</b> Shift → <b>Mode (9)</b> → <b>Spectrum Analyzer</b> → Enter.`,
    preset: `<b>Preset:</b> Shift → <b>Preset (1)</b> → <b>Preset</b>. Everything goes back to factory, so nothing from the last reading sneaks in.`,
    cs: (c, sp) => `<b>Freq:</b> <b>Freq</b> → <b>Center Freq</b> → type ${c} → <b>MHz</b>. Then <b>Span</b> → type ${sp} → <b>MHz</b>.`,
    ss: (a, b) => `<b>Freq:</b> <b>Freq</b> → <b>Start Freq</b> → type ${a} → <b>MHz</b>. <b>Stop Freq</b> → type ${b} → <b>MHz</b>.`,
    amp: (ref, att, ext) => `<b>Amplitude:</b> <b>Amplitude</b> → <b>Reference Level</b> → type ${ref} → <b>dBm</b>${/−/.test(ref) ? ' ' + neg : ''}. <b>Auto Atten</b> → Off → <b>Atten Lvl</b> → type ${att} → <b>dB</b>.` +
      (ext ? ` Then <b>RL Offset</b> → type <b>30</b> → <b>dB External Loss</b>. Check the left side of the screen says <b>30.0 dB Ext Loss</b>.` : ` Leave <b>RL Offset</b> at 0 (the preset cleared it).`),
    bw: (r, v) => `<b>Bandwidth:</b> <b>BW</b> → <b>Auto RBW</b> Off → <b>RBW</b> → type ${r} → <b>kHz</b>. <b>Auto VBW</b> Off → <b>VBW</b> → type ${v} → <b>kHz</b>.`,
    tr: t => `<b>Trace:</b> Shift → <b>Trace (5)</b> → <b>Trace A</b> → <b>${t}</b>.`,
    mkf: (f, n) => `<b>Marker:</b> <b>Marker</b> → <b>Marker ${n || 1}</b> → On → type ${f} → <b>MHz</b>.`,
    pk: n => `<b>Marker:</b> <b>Marker</b> → <b>Marker ${n || 1}</b> → On → <b>Peak Search</b>.`,
    save: n => `<b>Save:</b> Shift → <b>File (7)</b> → <b>Save</b> → <b>Change Type</b> → <b>JPEG</b> → type ${fn(n)} → <b>Enter</b>. The name flashes at the bottom when it's saved.`,
    gen: (f, l) => `<b>Tone:</b> the S412E's generator shuts off when you leave its mode, so the tone comes from a <b>second unit</b>. Second Anritsu: <b>Menu</b> → <b>CW Signal Generator</b> → Shift → <b>Preset (1)</b> → <b>Preset</b> → <b>Freq</b> → type ${f} → <b>MHz</b> → <b>Amplitude</b> → <b>Power Level</b> → type ${l} → <b>dBm</b>. The button at the bottom right says <b>Turn Sig-Gen OFF</b> when it's on. (The Anritsu generator tops out at 0 dBm.) Any other signal generator: CW, ${mhz(f)}, ${l} dBm, RF on.`,
    rf: 'RF In'
  };
  const SR = {  // Signal Hound: Spike + the generator app
    mode: `<b>Mode:</b> in Spike, <b>Analysis Mode</b> → <b>Sweep</b>.`,
    preset: `<b>Preset:</b> Spike toolbar → <b>Preset</b>. Then Settings → <b>Reference Level Offset</b> → <b>0</b>, so an old offset can't sneak in.`,
    cs: (c, sp) => `<b>Freq:</b> Sweep Settings panel → <b>Center</b> → type ${c} MHz, <b>Span</b> → type ${sp} MHz.`,
    ss: (a, b) => `<b>Freq:</b> Sweep Settings panel → <b>Start</b> → ${a} MHz, <b>Stop</b> → ${b} MHz.`,
    amp: (ref, att, ext) => `<b>Amplitude:</b> Sweep Settings panel → <b>Ref Level</b> → type ${ref} dBm, <b>Atten</b> → Auto.` + (ext ? ` Then Settings → <b>Reference Level Offset</b> → <b>30</b>. Check that <b>RLO</b> shows on the screen.` : ` Reference Level Offset stays 0.`),
    bw: (r, v) => `<b>Bandwidth:</b> Sweep Settings panel → <b>Auto RBW</b> off → <b>RBW</b> → ${r} kHz. <b>Auto VBW</b> off → <b>VBW</b> → ${v} kHz.`,
    tr: t => `<b>Trace:</b> Measurements panel → <b>Type</b> → <b>${t === 'Normal' ? 'Clear &amp; Write' : t === 'Average' ? 'Average</b>, <b>Avg Count</b> 10' : t}</b>.`,
    mkf: (f, n) => `<b>Marker:</b> Measurements panel → <b>Marker ${n || 1}</b> → <b>Active</b> on → <b>Set Freq</b> → ${isNum(f) ? 'type ' + f + ' MHz' : f}.`,
    pk: n => `<b>Marker:</b> Measurements panel → <b>Marker ${n || 1}</b> → <b>Active</b> on → <b>Peak Search</b>.`,
    save: n => `<b>Save:</b> File → <b>Save as Image</b> → JPG or PNG → name it ${fn(n)} → Save. Don't crop it, the report reads the marker lines in the top right.`,
    gen: (f, l) => `<b>Tone:</b> in the generator app, <b>Freq</b> → ${mhz(f)}, <b>Level</b> → ${l} dBm, <b>Mod</b> off, <b>RF</b> on.`,
    rf: 'the Signal Hound input'
  };
  const bv = (bands, f) => bands.length > 1 ? bands.map(B => `<b>${B.name}:</b> ${f(B)}`).join(', ') : f(bands[0]);
  const isNum = f => /^[−+-]?[\d.]+$/.test(String(f));
  const mhz = f => isNum(f) ? `${f} MHz` : f;
  const tf = (bands, k) => bands.length === 1 ? TESTF[bands[0].key][k] : `the ${k.toUpperCase()} test frequency`;
  const dlCS = B => big(B) && B.dlStart != null ? null : true;
  const freqDL = (D, bands) => bands.length === 1 ? (dlCS(bands[0]) ? D.cs('the middle of your channels', '3') : D.ss(bands[0].dlStart, bands[0].dlStop))
    : `<b>Freq:</b> one band at a time. ` + bands.map(B => `<b>${B.name}:</b> ` + (dlCS(B) ? 'Center = middle of your channels, Span 3 MHz' : `Start ${B.dlStart}, Stop ${B.dlStop} MHz`)).join('. ') + `. (${D === AR ? '<b>Freq</b> → Center Freq / Start Freq / Stop Freq, <b>Span</b>' : 'Sweep Settings panel → Center / Span or Start / Stop'}.)`;
  const freqUL = (D, bands) => bands.length === 1 ? D.cs(shMid(bands[0]) != null ? shMid(bands[0]) : 'the middle of your UL channels', shMid(bands[0]) != null ? shSpan(bands[0]) : '10')
    : `<b>Freq:</b> one band at a time. ` + bands.map(B => `<b>${B.name}:</b> Center ${shMid(B) != null ? shMid(B) : 'middle of UL'}, Span ${shMid(B) != null ? shSpan(B) : 10} MHz`).join('. ') + '.';
  const ANTK = 'ws-antr:' + location.pathname;
  const antR = () => { try { return JSON.parse(localStorage.getItem(ANTK) || '{}') } catch (e) { return {} } };
  const antBox = () => { const a = antR(); const i = (k, ph) => `<input class="antr" data-antr="${k}" inputmode="decimal" placeholder="${ph}" value="${a[k] || ''}">`;
    return `<div class="antrow"><b>Antenna ranges</b> <small>(off the antenna label or spec sheet, sweeps use these)</small><div>Donor: ${i('d1', '746')} to ${i('d2', '896')} MHz</div><div>Service: ${i('s1', '698')} to ${i('s2', '960')} MHz</div></div>`; };
  const rng = (k, bands) => `<span class="antv" data-antv="${k}" data-def="${esc(bands.map(B => B.sweep).join(', '))}"></span>`;
  const rngP = (k, bands) => `<span class="antp" data-antp="${k}" data-def="${esc(bands.map(B => B.sweep).join(', '))}"></span>`;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const sweepFull = (dev, bands, o) => { const s331 = dev === 'sh';
    const steps = [
      `<b>Mode:</b> Shift → <b>Mode (9)</b> → <b>${s331 ? 'Cable &amp; Antenna Analyzer' : 'Vector Network Analyzer'}</b> → Enter.${s331 ? '' : ' If the bottom menus don\'t say Freq/Dist, Measurements and Marker: Shift → System (8) → Application Options → Meas Menu, and switch it to the field menus.'}`,
      `<b>Preset:</b> Shift → <b>Preset (1)</b> → <b>Preset</b>.`,
      `<b>Points:</b> <b>Sweep/Setup</b> → <b>Data Points</b> → 1102 or more. <b>Run/Hold</b> → <b>Run</b>, so it's not frozen on HOLD.`,
      `<b>Measurement first:</b> <b>Measurements</b> → <b>Return Loss</b>. Changing frequency is easiest from here.`,
      `<b>Freq (donor line):</b> the donor antenna's range, ${rngP('d', bands)}. <b>Freq/Dist</b> → <b>Start Freq</b> → type the low number → <b>MHz</b> (hit MHz, not Enter). <b>Stop Freq</b> → type the high number → <b>MHz</b>.`,
      `<b>Cal:</b> Shift → <b>Calibrate (2)</b> → <b>Start Cal</b>. On the <b>end of your test jumper</b>, not the ${s331 ? 'S331E' : 'S412E'} port: <b>Open</b> → Enter, <b>Short</b> → Enter, <b>Load</b> → Enter. Check the left side says <b>Cal Status: ON</b>. Redo it any time you change frequency or jumper.`,
      `<b>Limit:</b> Shift → <b>Limit (6)</b> → <b>Limit</b> On → <b>Single Limit</b> → type <b>10</b> → Enter → <b>Pass Fail Message</b> On.`,
      `<b>Hook up:</b> BDA <b>off</b>. ${o && o.split ? 'One donor line at a time, unhooked at the BDA.' : 'Donor cable off the BDA.'} Test jumper → the donor cable. The donor antenna stays on the far end.`,
      `<b>Read:</b> <b>Marker</b> → <b>M1</b> → <b>Peak Search</b>. Wants <b>PASS</b>, the whole trace under the line.`,
      `<b>Save RL:</b> Shift → <b>File (7)</b> → <b>Save</b> → JPEG → ${o && o.split ? fn('RL_DONOR_DL') + ' (then _UL)' : fn('RL_DONOR')} → Enter.`,
      `<b>Switch to DTF:</b> <b>Measurements</b> → <b>DTF Return Loss</b>. Same cal, no new one.`,
      `<b>Cable:</b> <b>Freq/Dist</b> → <b>Cable</b> list, or type <b>Prop Velocity</b> and <b>Cable Loss (dB/ft)</b> off the spec sheet (DragonSkin ½": 0.85 and 0.022 at 700/800). <b>Units</b> → ft.`,
      `<b>Distance:</b> <b>Start Distance</b> → 0. <b>Stop Distance</b> → the run length plus about 20%.`,
      `<b>Limit again:</b> Shift → <b>Limit (6)</b>. It's set per measurement, so check Limit On at 10 and Pass Fail Message On.`,
      `<b>Read:</b> <b>Marker</b> → <b>M1</b> → <b>Peak Search</b>. Note the dB and the distance.`,
      `<b>Save DTF:</b> Shift → <b>File (7)</b> → <b>Save</b> → JPEG → ${o && o.split ? fn('DTF_DONOR_DL') + ' (then _UL)' : fn('DTF_DONOR')} → Enter.`,
      `<b>DAS line:</b> <b>Measurements</b> → <b>Return Loss</b>. Start / Stop → the service antenna range, ${rngP('s', bands)} → <b>recal</b> (Open, Short, Load). DAS cable off the BDA ${P(pt(o).sOut)} port → test jumper. Same limit, Peak Search, save ${o && o.split ? fn('RL_DAS_DL') : fn('RL_DAS')}. Then DTF: Stop Distance = run to the farthest antenna + 20%, save ${o && o.split ? fn('DTF_DAS_DL') : fn('DTF_DAS')}.`,
      `<b>Put it back:</b> cables back on the BDA, torqued.`];
    return fullBox(`Full setup from a fresh preset, every click (${s331 ? 'S331E' : 'S412E'})`, steps, antBox()); };
  const FULLS = {
    sweep: (dev, bands, o) => sweepFull(dev, bands, o),
    iso: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR, inj = dev === 'sh' ? '+10' : '0';
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset,
        D.amp('−30', '0', 0), `<b>Freq:</b> ${dev === 'sh' ? 'Sweep Settings panel → <b>Center</b>' : '<b>Freq</b> → <b>Center Freq</b>'} → the DL test frequency (${bv(bands, B => TESTF[B.key].dl)} MHz). <b>Span</b> → <b>1 MHz</b>.`,
        D.bw('3', '1'), D.tr('Normal'),
        `<b>Hook up DL:</b> BDA RF off, ${o && o.split ? 'all four' : 'both'} cables off the BDA. ${D === AR ? 'S412E ' + P('RF In') : 'Signal Hound'} → the <b>${o && o.split ? 'DL donor' : 'donor'}</b> cable. Tone → the <b>DAS${o && o.split ? ' DL' : ''}</b> cable.`,
        `<b>Check it's empty:</b> tone off, look at the test frequency. Flat floor = good. Something there? Pick another frequency.`,
        D.gen(tf(bands, 'dl'), inj), D.mkf(tf(bands, 'dl')),
        `<b>Read:</b> the marker dBm goes in the DL reading box. Injected = <b>${inj}</b>.`, D.save(o && o.split ? 'ISO_DL' : 'ISO_DL'),
        `<b>UL:</b> tone off. Swap: tone → the <b>${o && o.split ? 'UL donor' : 'donor'}</b> cable, ${D === AR ? 'S412E' : 'Signal Hound'} → the <b>DAS${o && o.split ? ' UL' : ''}</b> cable. Center and the tone → the UL test frequency (${bv(bands, B => TESTF[B.key].ul)} MHz). Marker 1 → that frequency. Read, then save ${fn('ISO_UL')}.`,
        bands.length > 1 ? '<b>Second band:</b> same thing on its test frequencies, saved with the band on the end, like ' + fn('ISO_DL_' + String(bands[1].key).toUpperCase()) + '.' : '',
        `<b>Put it back:</b> tone off before you unhook anything.`].filter(Boolean)); },
    cross: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR, inj = dev === 'sh' ? '+10' : '0';
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset, D.amp('−30', '0', 0), D.bw('3', '1'), D.tr('Normal'),
        `<b>Donor side:</b> ${D.gen(tf(bands, 'ul'), inj).replace('<b>Tone:</b> ', '')} Tone → <b>UL donor</b> cable. Reader → <b>DL donor</b> cable. Center = the UL test frequency (${bv(bands, B => TESTF[B.key].ul)} MHz), Span 1 MHz, Marker 1 on it. ${D.save('ISO_XD').replace('<b>Save:</b> ', 'Save: ')}`,
        `<b>DAS side:</b> tone → <b>DAS DL</b> cable on the DL test frequency (${bv(bands, B => TESTF[B.key].dl)} MHz). Reader → <b>DAS UL</b> cable. Center and Marker 1 on it. Save ${fn('ISO_XS')}.`,
        `<b>Put it back:</b> tone off before you unhook anything.`]); },
    donor: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR;
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset, D.amp('−20', '0', 0), freqDL(D, bands), D.bw('3', '1'), D.tr('Max Hold'),
        `<b>Hook up:</b> BDA off. ${o && o.split ? 'DL donor' : 'Donor'} jumper off the BDA ${P(pt(o).dIn)} port → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}. No pad.`,
        `<b>Wait:</b> let Max Hold run <b>5 to 15 minutes</b>. Voice channels only show up when someone talks.`,
        D.mkf('your first channel', 1), `<b>More markers:</b> same thing with Marker 2, 3 and on, one per channel${D === AR ? ', then <b>Marker</b> → <b>Marker Table</b> On so every reading shows' : ' (Spike prints them all in the top right)'}.`,
        `<b>Read:</b> each marker's dBm goes in the Power IN table.`, D.save('DL_DONOR'), `<b>Put it back:</b> donor jumper back on the BDA, torqued.`]); },
    out: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR, q = pt(o);
      return fullBox('Full setup from a fresh preset: DL output', [D.mode, D.preset, D.amp('+20', '10', 1), freqDL(D, bands), D.bw('10', '3'), D.tr('Max Hold'),
        `<b>Hook up:</b> BDA on. BDA ${P(q.sOut)} → <b>30 dB pad</b> → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}. The pad goes on <b>before</b> you connect, every time.`,
        D.pk(1), `<b>More markers:</b> Marker 2, 3 and on, one per channel.`, D.save('DL_OUT'), `<b>Put it back:</b> pad off, cable back on the BDA, torqued.`]) +
      fullBox('Full setup from a fresh preset: UL noise, RF on and RF off', [D.mode, D.preset, D.amp('−20', '0', 1), freqUL(D, bands), D.bw('10', '3'), D.tr('Average'),
        `<b>Hook up:</b> BDA on. Donor${o && o.split ? ' UL' : ''} cable off the BDA ${P(q.dOut)} port. BDA ${P(q.dOut)} → <b>30 dB pad</b> → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}. DAS cable stays on. No tone, no radios keyed.`,
        `<b>RF on:</b> GUI → UL RF <b>ON</b>. Let the average settle.`, D.pk(1), D.save('UL_NOISE_ON'),
        `<b>RF off:</b> GUI → UL RF <b>OFF</b>. Don't touch the settings, no new preset. Let it settle, Marker 1 → the same frequency.`, D.save('UL_NOISE_OFF'),
        `<b>Put it back:</b> UL RF <b>ON</b>, pad off, donor cable back on, torqued.`]); },
    ulmax: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR, q = pt(o);
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset, D.amp(dev === 'sh' ? '+30' : '+30', '20', 1),
        `<b>Freq:</b> Center = the UL test frequency (${bv(bands, B => TESTF[B.key].ul)} MHz), Span <b>1 MHz</b>.`, D.bw('3', '1'), D.tr('Max Hold'),
        `<b>Hook up:</b> both cables off the BDA. Tone → BDA ${P(q.sIn)}. BDA ${P(q.dOut)} → <b>30 dB pad</b> → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}.`,
        D.gen(tf(bands, 'ul'), '−50'), D.pk(1),
        `<b>Turn the tone up</b> a few dB at a time until the output stops climbing. That's the max. Don't push past it.`, D.save('UL_MAX'),
        `<b>Spurious, no new preset:</b> tone stays on. Reference Level → <b>+20</b>. Center = middle of the UL band, Span ${bv(bands, B => big(B) ? '70 MHz' : '10 MHz')}. RBW 10 kHz, VBW 3 kHz, Max Hold about 10 sweeps.`,
        `${D.pk(1)} Then Marker 2 → On → ${D === AR ? '<b>Next Peak Right</b> / <b>Next Peak Left</b>' : '<b>Next Peak</b>'} until it's on the highest thing <b>outside</b> the band.`,
        D.save('UL_SPUR'), `<b>Put it back:</b> tone off, pad off, cables back on the BDA, torqued.`]); },
    desense: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR;
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset, D.amp('−20', '0', 1), freqUL(D, bands), D.bw('10', '3'), D.tr('Average'),
        `<b>Hook up:</b> BDA ${P('Donor UL out')} → <b>30 dB pad</b> → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}. Nobody keys a radio.`,
        D.mkf('an empty spot in the middle of the UL band'), `<b>Read 1, DL on:</b> read the marker.`, D.save('DESENSE_ON'),
        `<b>Read 2:</b> GUI → <b>DL RF off</b>. No new preset. Let it settle, read the marker again.`, D.save('DESENSE_OFF'), `<b>Put it back:</b> DL RF back on, pad off, cable back on.`]); },
    sg: (dev, bands, o) => { const D = dev === 'sh' ? SR : AR, q = pt(o);
      return fullBox('Full setup from a fresh preset, every click', [D.mode, D.preset, D.amp('+20', '20', 1),
        `<b>Freq:</b> Center = your first DL channel, Span <b>1 MHz</b>.`, D.bw('3', '1'), D.tr('Normal'),
        `<b>Hook up DL:</b> ${o && o.split ? 'all four cables' : 'both cables'} off the BDA, BDA on. Tone → BDA ${P(q.dIn)}. BDA ${P(q.sOut)} → <b>30 dB pad</b> → ${D === AR ? 'S412E ' + P('RF In') : 'the Signal Hound'}.`,
        D.gen('the first DL channel', 'the generator level in the table below (never above −30)'), D.pk(1),
        `<b>Read:</b> type the marker into the DL table. Next channel: move the tone and the Center, Peak Search, type.`, D.save('GAIN_DL'),
        `<b>Uplink:</b> tone → BDA ${P(q.sIn)} on a UL channel, at the UL generator level. BDA ${P(q.dOut)} → pad → reader. Same reads, UL table. Save ${fn('GAIN_UL')}.`,
        `<b>Put it back:</b> tone off, pad off, cables back on, torqued.`]); }
  };
  const fullSwap = () => {
    const bands = devBands(); if (!bands.length) return;
    const o = /\/split/.test(location.pathname) ? { split: true } : {};
    document.querySelectorAll('details.g-anr, details.g-sh').forEach(d => {
      const k = d.classList.contains('g-sh') ? (d.dataset.sig || '').split('|')[0] : (SHMAP.find(([re]) => re.test(((d.querySelector(':scope > summary') || {}).textContent || '').trim())) || [])[1];
      if (!k || !FULLS[k]) return;
      const dv = d.classList.contains('g-sh') ? 'sh' : 'anr', sig = dv + '|' + k + '|' + bands.map(B => B.key).join(',');
      const body = d.querySelector(':scope > .b') || d; let w = body.querySelector(':scope > .fullw');
      if (w && w.dataset.sig === sig) return;
      if (!w) { w = document.createElement('div'); w.className = 'fullw'; body.appendChild(w); }
      const keep = [...w.querySelectorAll('details.full')].map(x => x.open);
      w.dataset.sig = sig; w.innerHTML = FULLS[k](dv, bands, o);
      w.querySelectorAll('details.full').forEach((x, i) => { if (keep[i]) x.open = true; });
      antFill();
    });
  };
  const antFill = () => { const a = antR(); document.querySelectorAll('[data-antp]').forEach(sp => { const k = sp.dataset.antp, lo = a[k + '1'], hi = a[k + '2'];
    const t = lo && hi ? `${lo} to ${hi} MHz` : `not typed yet, so use the band: ${sp.dataset.def}`; if (sp.textContent !== t) sp.textContent = t; });
    document.querySelectorAll('[data-antv]').forEach(sp => { const k = sp.dataset.antv, v = a[k];
    const t = v ? v : (k === 'd1' || k === 's1' ? 'the antenna\'s low end' : 'the antenna\'s high end') + ' (no range typed: use ' + sp.dataset.def + ')'; if (sp.textContent !== t) sp.textContent = t; });
    document.querySelectorAll('input.antr').forEach(i => { if (document.activeElement !== i && i.value !== (a[i.dataset.antr] || '')) i.value = a[i.dataset.antr] || ''; }); };
  document.addEventListener('input', e => { const i = e.target; if (!i.dataset || !i.dataset.antr) return; const a = antR(); a[i.dataset.antr] = i.value.trim(); try { localStorage.setItem(ANTK, JSON.stringify(a)) } catch (x) {} antFill(); });

  // which Signal Hound guide goes next to which Anritsu guide
  const SHMAP = [[/^Before you start: Anritsu/, 'start'], [/sweeping on the Anritsu/, 'sweep'], [/isolation on the Anritsu/, 'iso'], [/cross paths on the Anritsu/, 'cross'],
    [/reading the donor on the Anritsu/, 'donor'], [/output power, gain step and noise on the Anritsu/, 'out'], [/max uplink output and spurious emissions on the Anritsu/, 'ulmax'],
    [/desense check on the Anritsu/, 'desense'], [/^Step by step on the Anritsu$/, 'sg']];
  const devBands = () => { try { if (typeof PAIR !== 'undefined' && PAIR.bands) return PAIR.bands; if (typeof BAND !== 'undefined') return [BAND]; } catch (e) {} return []; };
  const shSwap = () => {
    const bands = devBands(); if (!bands.length) return;
    const o = /\/split/.test(location.pathname) ? { split: true } : {};
    document.querySelectorAll('details.guide:not(.g-anr):not(.g-sh)').forEach(d => {
      const t = ((d.querySelector(':scope > summary') || {}).textContent || '').trim();
      const hit = SHMAP.find(([re]) => re.test(t)); if (!hit) return;
      d.classList.add('g-anr');
      if (dev() === 'anr') return;
      const sig = hit[1] + '|' + bands.map(B => B.key).join(',');
      const tmp = document.createElement('div'); tmp.innerHTML = SH[hit[1]](bands, o);
      const n = tmp.firstElementChild; n.classList.add('g-sh'); n.dataset.sig = sig; if (d.open) n.open = true;
      d.after(n);
    });
    // band switch on a dual sheet: rebuild any Signal Hound guide whose bands changed
    document.querySelectorAll('details.g-sh').forEach(n => { const k = (n.dataset.sig || '').split('|')[0], sig = k + '|' + bands.map(B => B.key).join(','); if (SH[k] && n.dataset.sig !== sig) { n.remove(); const a = [...document.querySelectorAll('details.g-anr')].find(d => SHMAP.find(([re, kk]) => kk === k && re.test(((d.querySelector(':scope > summary') || {}).textContent || '').trim()))); if (a) a.classList.remove('g-anr'); } });
  };
  const setDev = d => { try { localStorage.setItem(DEVK, d) } catch (e) {} document.documentElement.classList.toggle('dev-sh', d === 'sh'); document.querySelectorAll('[data-dev]').forEach(b => { b.classList.toggle('on', b.dataset.dev === d); b.setAttribute('aria-pressed', b.dataset.dev === d); }); };
  document.documentElement.classList.toggle('dev-sh', dev() === 'sh');
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-dev]'); if (b) setDev(b.dataset.dev);
    const c = e.target.closest && e.target.closest('[data-copy]'); if (c) { const t = c.dataset.copy; const done = () => { c.textContent = 'Copied'; setTimeout(() => c.textContent = 'Copy', 1200); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => {}); } });
  addEventListener('storage', e => { if (e.key === DEVK) setDev(dev()); });

  // Keep the gain bar on the bottom of what you can see. On phones the keyboard shrinks the visible
  // screen but not the page, so a fixed bar drifts and scrolls with the page while you type.
  (() => { const vv = window.visualViewport; if (!vv) return;
    const pin = () => { const bar = document.getElementById('bar'); if (!bar) return;
      const off = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      bar.style.transform = off > 1 ? `translateY(${-off}px)` : ''; };
    vv.addEventListener('resize', pin); vv.addEventListener('scroll', pin); addEventListener('scroll', pin, { passive: true }); })();

  window.GUIDE = { air, opts, start, sweep, testDL, ulmax, gain, sg, sgUpd, sgSug, TESTF, dev, SH, SPLIT: { split: true } };

  // styles for the bits the worksheets don't already have
  const css = document.createElement('style');
  css.textContent = '.gpad{display:inline-block;font:700 11px/1 var(--mono,monospace);padding:3px 6px;border-radius:4px;margin-right:4px;color:#fff}.gpad.on{background:#b42318}.gpad.off{background:#1e7d3a}code.fnx{white-space:nowrap}.gtab{width:100%;border-collapse:collapse;margin:8px 0;font-size:14px}.gtab tr{display:block;border-top:1px solid var(--line,#2a3a4a);padding:7px 0}.gtab td{display:block;padding:1px 0}.gtab td:first-child{font-weight:600}.gtab small{opacity:.75}.port[data-p=rf]{color:#1d4ed8;background:#dbeafe;border-color:#1d4ed8}.port[data-p=gen]{color:#c2410c;background:#ffedd5;border-color:#c2410c}.port[data-p=vna]{color:#7e22ce;background:#f3e8ff;border-color:#7e22ce}code.fn,code.fname,code.fnx{color:#047857;background:#d1fae5;border:1px solid #34d399;border-radius:4px;padding:1px 6px;font-weight:700}@media (prefers-color-scheme:dark){.port[data-p=rf]{color:#93c5fd;background:rgba(59,130,246,.18);border-color:#60a5fa}.port[data-p=gen]{color:#fdba74;background:rgba(249,115,22,.18);border-color:#fb923c}.port[data-p=vna]{color:#d8b4fe;background:rgba(168,85,247,.18);border-color:#c084fc}code.fn,code.fname,code.fnx{color:#6ee7b7;background:rgba(16,185,129,.16);border-color:#34d399}}.sgt td,.sgt th{text-align:center}.sgt input{width:100%;text-align:center}.sgh{font-weight:700;margin:12px 0 4px}h3.sgb{margin:16px 0 6px}html.off-ant #step-0B,html.off-sg #step-11B,html.off-tp .opt-tp,html.off-xp .opt-xp{display:none!important}#stepopts summary{cursor:pointer;font-size:16px}#stepopts .optsum{font-weight:400;opacity:.75;font-size:14px}.optrow{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid rgba(127,127,127,.25);cursor:pointer}.optrow input{width:22px;height:22px;margin-top:2px;flex:none}.optrow small{opacity:.8}';
  document.head.appendChild(css);

  // two views: the commissioning steps, and every Anritsu screenshot the report needs
  const VK = 'ws-view';
  const isGuide = d => /^(Step by step|Before you start: (Anritsu|Signal Hound))/.test(((d.querySelector(':scope > summary') || {}).textContent || '').trim());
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
  try { localStorage.removeItem(VK) } catch (e) {}
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-view],[data-goshot],[data-gostep]'); if (!b) return;
    // checklist "How": jump to that step and open its step-by-step
    const c = document.getElementById(b.dataset.goshot || b.dataset.gostep || ''); if (!c) return;
    c.querySelectorAll('details.shotg').forEach(d => { d.open = true; let p = d.parentElement; while (p && p !== c) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; } });
    c.scrollIntoView({ block: 'start' });
  });
  const shots = () => {
    const app = document.getElementById('app'); if (!app) return;
    if (!document.getElementById('wsview')) {
      const w = document.createElement('div'); w.id = 'wsview';
      w.innerHTML = dsgBox() + '<details id="shotwrap"><summary>Screenshot checklist</summary><div id="shotlist"></div></details>';
      app.before(w);
      const d = dev(); w.querySelectorAll('[data-dev]').forEach(b => { b.classList.toggle('on', b.dataset.dev === d); b.setAttribute('aria-pressed', b.dataset.dev === d); });
    }
    document.querySelectorAll('details').forEach(d => { if (!d.classList.contains('shotg') && isGuide(d)) { d.classList.add('shotg'); if (view() === 's') d.open = true; } });
    document.querySelectorAll('.card').forEach(card => {
      const gs = [...card.querySelectorAll('details.shotg')];
      card.classList.toggle('has-shots', gs.length > 0);
      if (!gs.length) return;
      gs.forEach(g => { let n = g; while (n && n !== card) { n.classList.add('shot-keep'); n = n.parentElement; } });
      card.querySelectorAll(':scope > .shotnote').forEach(n => n.remove());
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
    ['step-0A', 'step-11B'].forEach(id => { const n = document.querySelector('#' + id); if (n) n.querySelectorAll('details.shotg code').forEach(c => { const f = c.dataset.fn || (c.textContent.match(/^SITE_(.+)$/) || [])[1]; if (f && RPT.test(f) && !extra.some(x => x[0] === f)) extra.push([f, id === 'step-0A' ? 'Sweep' : 'Measured gain', id]); }); });
    extra.filter(x => /^RL_/.test(x[0])).forEach(x => { const d = 'DTF_' + x[0].slice(3); if (!extra.some(y => y[0] === d)) extra.splice(extra.findIndex(y => y[2] !== 'step-0A') < 0 ? extra.length : extra.findIndex(y => y[2] !== 'step-0A'), 0, [d, 'Sweep', 'step-0A']); });
    const st = shotState();
    const row = ([f, t, id]) => `<li><label><input type="checkbox" data-shot="${f}"${st[f] ? ' checked' : ''}><code>SITE_${f}</code><span>${t}</span></label><button type="button" class="cp" data-copy="${(((codeInput() || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9-]+/g, '') || 'SITE') + '_' + f}">Copy</button><button type="button" class="sgo" data-goshot="${id}">How</button></li>`;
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
  vcss.textContent = '#wsview{margin:10px 0 14px}#wsview .seg{display:flex;gap:0;border:1px solid var(--line,#2a3a52);border-radius:10px;overflow:hidden;width:max-content;max-width:100%}#wsview .seg button{font:600 15px/1.2 inherit;padding:10px 16px;border:0;background:transparent;color:inherit;cursor:pointer}#wsview .seg button+button{border-left:1px solid var(--line,#2a3a52)}#wsview .seg button.on{background:var(--accent,#2f6fb5);color:#fff}#wsview .vnote{font-size:14px;color:var(--muted,#8a9bb3);margin:6px 0 0}#shotwrap{margin-top:10px}#shotwrap>summary{cursor:pointer;font-weight:600;font-size:15px}html.view-s #wsview .vc,html.view-c #wsview .vs{display:none}' +
    '.shotnote{margin:6px 0 10px;padding:8px 12px;border-left:3px solid #34d399;background:rgba(16,185,129,.08);border-radius:6px;font-size:14.5px;line-height:1.6}.shotnote code{margin-right:4px}.shotnote button{margin-left:6px;font:600 13px inherit;padding:4px 10px;border-radius:6px;border:1px solid #34d399;background:transparent;color:inherit;cursor:pointer}html.view-c .shotnote .gostep,html.view-s .shotnote .goshot{display:none}' +
    '#shotlist{margin:12px 0 0;padding:12px 14px;border:1px solid var(--line,#2a3a52);border-radius:10px;background:var(--card,transparent)}#shotlist .slhead{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:6px}#shotlist .slcount{color:var(--muted,#8a9bb3);font-size:14px}#shotlist .slclear{margin-left:auto;font:600 13px inherit;padding:4px 10px;border-radius:6px;border:1px solid var(--line,#2a3a52);background:transparent;color:inherit;cursor:pointer}#shotlist .slband{font-weight:700;margin:8px 0 2px}#shotlist ol.sl{list-style:none;margin:0;padding:0}#shotlist ol.sl li{display:flex;align-items:center;gap:8px;padding:6px 0;border-top:1px solid var(--line,rgba(127,127,127,.2))}#shotlist ol.sl label{display:flex;align-items:center;gap:8px;flex:1;cursor:pointer;flex-wrap:wrap}#shotlist input[type=checkbox]{width:20px;height:20px;accent-color:#10b981;flex:none}#shotlist li:has(input:checked) span,#shotlist li:has(input:checked) code{opacity:.55;text-decoration:line-through}#shotlist .sgo{font:600 13px inherit;padding:3px 10px;border-radius:6px;border:1px solid #34d399;background:transparent;color:inherit;cursor:pointer}#shotlist details.slx{margin-top:8px}#shotlist details.slx summary{cursor:pointer;font-size:14px;color:var(--muted,#8a9bb3)}html.view-c #shotlist{display:none}'+'#app .card{scroll-margin-top:72px}html.view-c details.shotg{display:none}html.view-s #app .card:not(.has-shots){display:none}html.view-s .card.has-shots>:not(h2):not(.shotnote):not(.shot-keep){display:none}html.view-s .shot-keep:not(details)>:not(.shot-keep){display:none}html.view-s #step- h2{display:none}' +
    'html.dev-sh details.g-anr,html:not(.dev-sh) details.g-sh{display:none!important}#wsview .devrow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px;font-size:15px}#wsview .dseg button{padding:8px 14px;font-size:14px}.dsgn{border:2px dashed var(--line,rgba(127,127,127,.45));border-radius:10px;padding:10px 12px;margin:0 0 10px}.dsgrow{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.dsgbtn{font:700 15px inherit;padding:9px 14px;border-radius:8px;border:1px solid #34d399;background:#34d39922;color:inherit;cursor:pointer}.dsgchk{font-size:14px;display:flex;gap:6px;align-items:center}.dsgst{margin:6px 0 0;font-size:14px}.dsgl{margin:6px 0 0 18px;padding:0;font-size:14px;line-height:1.6}.lkwrap{overflow-x:auto;margin-top:12px}.lkt{border-collapse:collapse;width:100%;font-size:14px}.lkt th,.lkt td{border:1px solid var(--line,rgba(127,127,127,.35));padding:4px 6px;text-align:left}.lkt input.lk{width:100%;min-width:60px;box-sizing:border-box;padding:4px 6px;font:inherit;border:1px solid #d4a017;border-radius:5px;background:#fff8dc;color:#222}.lkctl{margin:8px 0;font-size:14px;line-height:2}.lkctl input.lk{width:70px;padding:3px 6px;font:inherit;border:1px solid #d4a017;border-radius:5px;background:#fff8dc;color:#222}details.full{margin:12px 0 4px;border:1px solid var(--line,rgba(127,127,127,.35));border-radius:8px;padding:0 10px}details.full>summary{cursor:pointer;font-weight:700;padding:9px 0;color:var(--accent,#2f6fb5)}details.full .fb{padding-bottom:8px}.antrow{margin:6px 0 10px;padding:8px 10px;border-radius:6px;background:rgba(127,127,127,.08);font-size:14px;line-height:1.9}.antrow input{width:70px;padding:4px 6px;font:inherit;border:1px solid #d4a017;border-radius:5px;background:#fff8dc;color:#222}button.cp{font:600 12px inherit;padding:2px 8px;margin:0 4px;border-radius:6px;border:1px solid #34d399;background:transparent;color:inherit;cursor:pointer;vertical-align:middle}';
  document.head.appendChild(vcss);

  // fill the site code into every SITE_ file name on the page
  const codeInput = () => document.querySelector('input[data-k$="site.code"]');
  // ---------- Leak test: how much of the system's signal gets outside the building ----------
  // A tone on a dead frequency, injected at the donor level, so whatever the PCTEL hears outside is the system alone.
  const LKK = 'ws-leak:' + location.pathname;
  const lkGet = () => { try { return JSON.parse(localStorage.getItem(LKK) || '{}') } catch (e) { return {} } };
  const leakGuide = (dev, bands, o) => { const sh = dev === 'sh', q = pt(o), G = sh ? 'the Signal Hound generator' : 'the Anritsu (CW Signal Generator mode)';
    const shortSteps = [
      `<b>Get the donor level:</b> read the <b>control channel</b> at the BDA ${P(q.dIn)} port, the end of the donor cable (step 4 already has it). Example: <b>−53 dBm</b>.`,
      `<b>Pick a dead frequency</b> in the band that nobody uses there. Check it on the analyzer: flat floor, nothing on it.`,
      `<b>Make sure the BDA passes it.</b> Channelized BDA? Add the dead frequency as a temporary channel in the GUI, or pick one inside a filter that's already open. If the BDA blocks it, nothing comes out the antennas and the test "passes" for nothing.`,
      `<b>Hook up:</b> ${o && o.split ? 'DL donor' : 'Donor'} cable off the BDA ${P(q.dIn)} port. ${sh ? 'Signal Hound generator' : 'Anritsu ' + P('Sig gen out')} → BDA ${P(q.dIn)}.`,
      `<b>Tone:</b> CW on the dead frequency at the <b>same level as the control channel</b> (the −53). Now the system puts it out exactly like a real channel.`,
      `<b>Check it's coming out:</b> stand under an inside antenna with the PCTEL on the dead frequency. You should see it strong. No tone inside = the BDA is blocking it, go back to step 3.`,
      `<b>Walk outside</b>, about 10 to 20 ft from the walls, PCTEL on the dead frequency. Read each corner, the middle of each side, and outside every big door, roll-up door and glass. Log them below.`,
      `<b>Put it back:</b> tone off, donor cable back on, torqued. Remove the temporary channel if you added one.`,
      bands.length > 1 ? `<b>Each band on its own:</b> the bands go through separate paths in the BDA. Do it again on ${bands.slice(1).map(B => B.name).join(', ')}, with that band's control channel level and its own dead frequency.` : ''].filter(Boolean);
    const D = sh ? SR : AR;
    const full = fullBox('Full setup from a fresh preset, every click', [
      `<b>Donor level (analyzer):</b> ${D.mode.replace('<b>Mode:</b> ', '')} ${D.preset.replace('<b>Preset:</b> ', '')} Donor cable → ${sh ? 'the Signal Hound' : 'S412E ' + P('RF In')}, no pad. Ref Level −20, Center on the control channel, Span 1 MHz, RBW 3 kHz. Marker 1 → Set Freq / type the control channel. Write the dBm down.`,
      `<b>Dead frequency check:</b> same screen, Center → the dead frequency. Flat floor = good.`,
      sh ? `<b>Generator:</b> in the generator app, <b>Freq</b> → the dead frequency, <b>Level</b> → the control channel level (like −53 dBm), <b>Mod</b> off, <b>RF</b> on. The Signal Hound generator goes much higher than this, −53 is easy.`
        : `<b>Generator:</b> <b>Menu</b> → <b>CW Signal Generator</b> → Shift → <b>Preset (1)</b> → Preset → <b>Freq</b> → type the dead frequency → <b>MHz</b> → <b>Amplitude</b> → <b>Power Level</b> → type the control channel level (like −53) → <b>dBm</b> ${neg}. The bottom right button says <b>Turn Sig-Gen OFF</b> when it's on. The Anritsu tops out at 0 dBm, so −53 is plenty, no extra power needed. One Anritsu is enough: it makes the tone, the PCTEL does the reading.`,
      `<b>Hook up:</b> donor cable off the BDA ${P(q.dIn)}. Generator → BDA ${P(q.dIn)}, short jumper.`,
      `<b>PCTEL:</b> same setup as the grid walk, just tuned to the <b>dead frequency</b> instead of your channels.`,
      `<b>Inside check, then the outside walk:</b> strong under an inside antenna first, then the outside spots. Type each reading in the table.`,
      `<b>Put it back:</b> ${sh ? 'RF off in the generator app' : 'Turn Sig-Gen OFF, or leave CW mode'}, donor cable back on the BDA, torqued.`]);
    return box(`Step by step: leak test on the ${sh ? 'Signal Hound' : 'Anritsu'}`, ol(shortSteps) + ex('Reading it:', 'the tower isn\'t on the dead frequency, so every reading outside is your system alone. Lower is better. A spot that reads strong outside is where the system leaks, usually an antenna near an outside wall, a roll-up door or glass. Those are your isolation suspects too.') + ex('The limit:', 'depends on the AHJ, and some don\'t ask for this test at all. Check what yours wants before you call it a pass.') + full); };
  const leakTable = bands => { const a = lkGet(), rows = Math.max(10, (a.n || 0));
    const cell = (k, ph, w) => `<input class="lk" data-lk="${k}" placeholder="${ph}" value="${esc(a[k] || '')}"${w ? ' inputmode="decimal"' : ''}>`;
    return `<div class="lkwrap"><table class="lkt"><tr><th>Spot outside</th>${bands.map(B => `<th>${B.name} dBm</th>`).join('')}</tr>` +
      Array.from({ length: rows }, (_, r) => `<tr><td>${cell('s' + r, r === 0 ? 'NE corner' : r === 1 ? 'Roll-up door 2' : '')}</td>${bands.map(B => `<td>${cell('v' + r + '_' + B.key, '−', 1)}</td>`).join('')}</tr>`).join('') +
      `</table><p class="lkctl"><button type="button" class="cp" data-lkadd="1">Add a row</button> <span class="lkhint">Control channel level injected: ${bands.map(B => `${B.name} ${cell('inj_' + B.key, '−53', 1)}`).join(' ')}</span></p></div>`; };
  const leakCard = () => {
    const app = document.getElementById('app'), bands = devBands(); if (!app || !bands.length) return;
    const o = /\/split/.test(location.pathname) ? { split: true } : {};
    const sig = bands.map(B => B.key).join(',');
    let c = document.getElementById('step-LK');
    if (c && c.dataset.sig === sig) return;
    const open = c ? [...c.querySelectorAll('details')].map(d => d.open) : [];
    if (!c) { c = document.createElement('section'); c.className = 'card'; c.id = 'step-LK'; app.after(c); }
    c.dataset.sig = sig;
    c.innerHTML = `<h2><span class="n">LK</span>Leak test (outside)<span class="tag">SYSTEM ON</span></h2>` +
      `<p class="why"><b>What it is:</b> a check of how much of your system's signal gets outside the building. A fake channel on a dead frequency goes in at the donor level, and you walk the outside with the PCTEL.</p>` +
      `<p class="why"><b>Why:</b> some AHJs want proof the system doesn't spill outside, and the hot spots point you at isolation problems.</p>` +
      leakGuide('anr', bands, o).replace('<details class="how guide"', '<details class="how guide g-anr shotg"') +
      leakTable(bands);
    c.querySelectorAll('details').forEach((d, i) => { if (open[i]) d.open = true; });
  };
  document.addEventListener('input', e => { const i = e.target; if (!i.dataset || !i.dataset.lk) return; const a = lkGet(); a[i.dataset.lk] = i.value; try { localStorage.setItem(LKK, JSON.stringify(a)) } catch (x) {} });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lkadd]'); if (!b) return; const a = lkGet(); a.n = Math.max(10, a.n || 0) + 1; try { localStorage.setItem(LKK, JSON.stringify(a)) } catch (x) {} const c = document.getElementById('step-LK'); if (c) c.dataset.sig = ''; leakCard(); });

  // ---------- Fill from the design: drop the AWS design PDF, the Donor Site Information numbers fill the sheet ----------
  // Values sit on the same line as their label, a bit to the right, so match by position (both bands can be on one page).
  const DSG_LABELS = { mi: 'Distance to Donor Site', erp: 'Donor Site ERP', dlf: 'Downlink Frequency', gd: 'Donor Antenna Gain', dcl: 'Donor Cable & Attenuation Loss',
    weak: ['Weakest Antena Cable Loss', 'Weakest Antenna Cable Loss'], far: 'Far Distance to Server Antenna (Feet)', port: 'Portable Radio Output Power', nch: 'Number of Channels', dlg: 'Downlink Gain', ulg: 'Uplink Gain', ulmax: 'Max Uplink Output Power' };
  const dsgBand = f => f >= 758 && f < 776 ? '700' : f >= 788 && f < 806 ? '700' : f >= 851 && f < 870 ? '800' : f >= 806 && f < 825 ? '800' : f >= 400 && f < 520 ? 'uhf' : f >= 136 && f < 175 ? 'vhf' : null;
  const dsgPage = () => { try { if (typeof RSRC === 'function') return RSRC().page; } catch (e) {} try { if (typeof PAIR !== 'undefined' && PAIR.key) return PAIR.key; if (typeof BAND !== 'undefined') return BAND.slug || BAND.key; } catch (e) {} return location.pathname; };
  async function dsgRead(file, wantPlan, status) {
    const lib = await import('/report/pdf/pdf.min.mjs'); lib.GlobalWorkerOptions.workerSrc = '/report/pdf/pdf.worker.min.mjs';
    const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), standardFontDataUrl: '/report/pdf/standard_fonts/' }).promise;
    const bands = {}, models = {}, N = doc.numPages, planIds = [], stamp = Date.now().toString(36);
    let db = null; if (wantPlan) db = await new Promise(res => { try { const r = indexedDB.open('report2-imgs', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => res(r.result); r.onerror = () => res(null) } catch (e) { res(null) } });
    for (let p = 1; p <= N; p++) {
      status(`Reading page ${p} of ${N}…`);
      const page = await doc.getPage(p), tc = await page.getTextContent();
      const it = tc.items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str.trim(), x: i.transform[4], y: i.transform[5] }));
      const txt = it.map(i => i.s).join(' ');
      // equipment models, from the link budget tables
      const MD = '((?=[A-Z0-9-]*[A-Z])(?=[A-Z0-9-]*-)[A-Z0-9][A-Z0-9-]{4,})', mdl = (a, b) => { const m = new RegExp(MD + '\\s+' + a + '|' + b + '\\s+' + MD).exec(txt); return m ? (m[1] || m[2]) : null; };
      models.bda = models.bda || mdl('BDA1\\b', '\\bBDA1');
      models.donor = models.donor || mdl('Donor \\(ANT', 'Donor \\(ANT [^)]*\\)');
      models.svc = models.svc || mdl('ANT \\d+\\.\\d+ \\(dBd\\)', 'ANT \\d+\\.\\d+ \\(dBd\\)');
      const anchors = it.filter(i => i.s === 'Distance to Donor Site').sort((a, b) => b.y - a.y);
      if (anchors.length) {
        const num = /^-?\d+(\.\d+)?$/, blocks = anchors.map(() => ({}));
        const valOf = L => { const c = it.filter(i => num.test(i.s) && Math.abs(i.y - L.y) <= 4 && i.x > L.x && i.x < L.x + 600).sort((a, b) => a.x - b.x); return c.length ? +c[0].s : null };
        for (const [k, lab] of Object.entries(DSG_LABELS)) for (const L of it.filter(i => [].concat(lab).includes(i.s))) {
          const bi = anchors.reduce((best, A, j) => (A.y >= L.y - 4 && (best < 0 || A.y < anchors[best].y)) ? j : best, -1); if (bi < 0) continue;
          const v = valOf(L); if (v != null && blocks[bi][k] == null) blocks[bi][k] = v;
        }
        blocks.forEach(b => { const key = b.dlf ? dsgBand(b.dlf) : null; if (key && !bands[key]) bands[key] = b; });
      }
      if (db) { // the plan set for the report: same as dropping it there
        const v1 = page.getViewport({ scale: 1 }), rot = (page.rotate + (v1.width > v1.height ? 90 : 0)) % 360, v0 = page.getViewport({ scale: 1, rotation: rot });
        const vp = page.getViewport({ scale: Math.min(4, 2400 / Math.max(v0.width, v0.height)), rotation: rot });
        const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        await page.render({ canvasContext: x, viewport: vp }).promise; const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.88)); c.width = c.height = 0;
        const id = 'plan_' + stamp + '_' + p; await new Promise(res => { const t = db.transaction('img', 'readwrite'); t.objectStore('img').put({ blob, name: 'ERRCS plan page ' + p + '.jpg' }, id); t.oncomplete = res; t.onerror = res; }); planIds.push(id);
      }
      page.cleanup();
    }
    doc.destroy(); if (db) db.close();
    return { bands, models, planIds, file: file.name };
  }
  // type a value into the sheet's own box, so it saves and recalculates the normal way; never over something already typed
  const dsgSet = (k, i, v) => { const el = [`b.${i}.${k}`, `sh.${k}`, `s.${k}`].map(p => document.querySelector(`input[data-k="${p}"]`)).find(Boolean);
    if (!el) return 'nobox'; if (String(el.value).trim() !== '') return 'kept:' + el.value; el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); return 'filled'; };
  async function dsgGo(file) {
    const out = document.getElementById('dsgnout'), st = t => { if (out) out.innerHTML = `<p class="dsgst">${t}</p>`; };
    const wantPlan = !!(document.getElementById('dsgnplan') || {}).checked;
    let r; try { r = await dsgRead(file, wantPlan, st) } catch (e) { st("Couldn't read that PDF. Is it the AWS design?"); return; }
    const sheet = devBands(), rows = [], NAMES = { mi: 'Miles to its tower', gd: 'Donor gain (dBd)', dasOv: 'DAS loss', dr: 'Air distance to nearest antenna', radio: 'Radio power' };
    const found = sheet.filter(B => r.bands[B.key]);
    if (!found.length) { try { if (r.planIds.length) localStorage.setItem('report-plan-pending', JSON.stringify(r.planIds)); } catch (e) {}
      st(`No Donor Site Information found for ${sheet.map(B => B.name).join(' / ')} in ${esc(r.file)}. Type the numbers in like normal.` + (r.planIds.length ? ` The plan set (${r.planIds.length} pages) still goes to the report.` : '')); return; }
    const sharedDone = {};
    sheet.forEach((B, i) => { const d = r.bands[B.key]; if (!d) { rows.push(`<li><b>${B.name}:</b> not on this design</li>`); return; }
      const pairs = [['mi', d.mi], ['gd', d.gd], ['dasOv', d.weak], ['dr', d.far], ['radio', d.port]].filter(p => p[1] != null);
      const res = pairs.map(([k, v]) => { const shared = !!document.querySelector(`input[data-k="sh.${k}"]`); if (shared && sharedDone[k]) return null; if (shared) sharedDone[k] = 1;
        const how = dsgSet(k, i, v); if (how === 'nobox') return null;
        return how === 'filled' ? `${NAMES[k]} <b>${v}</b>` : `${NAMES[k]} kept yours (${esc(how.slice(5))}, design says ${v})`; }).filter(Boolean);
      rows.push(`<li><b>${B.name}:</b> ${res.join(' · ') || 'nothing new to fill'}${d.dcl != null ? `<br><small>Design donor cable &amp; attenuation loss: ${d.dcl} dB. Your cable, pad, filters and connectors should add up to about that.</small>` : ''}${d.erp != null ? `<br><small>Tower ERP ${d.erp} dBm goes to the report.</small>` : ''}</li>`); });
    try { localStorage.setItem('ws-design:' + dsgPage(), JSON.stringify({ when: Date.now(), file: r.file, bands: r.bands, models: r.models })); if (r.planIds.length) localStorage.setItem('report-plan-pending', JSON.stringify(r.planIds)); } catch (e) {}
    const eq = [r.models.bda && 'BDA ' + esc(r.models.bda), r.models.donor && 'donor ' + esc(r.models.donor), r.models.svc && 'service antennas ' + esc(r.models.svc)].filter(Boolean).join(', ');
    if (out) out.innerHTML = `<p class="dsgst"><b>Filled from ${esc(r.file)}</b></p><ul class="dsgl">${rows.join('')}</ul>` + (eq ? `<p class="dsgst"><small>Equipment for the report's Site Info: ${eq}.</small></p>` : '') +
      (r.planIds.length ? `<p class="dsgst"><small>Plan set: ${r.planIds.length} pages, added to the report's ERRCS Plan Set the next time you open the report.</small></p>` : '');
  }
  const dsgBox = () => `<div class="dsgn" tabindex="0"><div class="dsgrow"><button type="button" class="dsgbtn" data-dsgn="pick">Fill from the design (PDF)</button><label class="dsgchk"><input type="checkbox" id="dsgnplan" checked> Add the plan set to the report too</label></div><p class="dsgst"><small>Drop the AWS design here, or tap the button. It fills miles, donor gain, DAS loss, air distance and radio power from the Donor Site Information page, and never types over a number you already put in.</small></p><div id="dsgnout"></div></div>`;
  const dsgPick = document.createElement('input'); dsgPick.type = 'file'; dsgPick.accept = 'application/pdf,.pdf'; dsgPick.hidden = true;
  dsgPick.onchange = () => { const f = dsgPick.files[0]; dsgPick.value = ''; if (f) dsgGo(f); };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-dsgn]')) { if (!dsgPick.isConnected) document.body.appendChild(dsgPick); dsgPick.click(); } });
  document.addEventListener('dragover', e => { if (e.target.closest && e.target.closest('.dsgn')) e.preventDefault(); });
  document.addEventListener('drop', e => { const z = e.target.closest && e.target.closest('.dsgn'); if (!z) return; e.preventDefault(); const f = [...e.dataTransfer.files].find(f => /\.pdf$/i.test(f.name)); if (f) dsgGo(f); });

  const fill = () => {
    shSwap();
    fullSwap();
    leakCard();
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
      // Signal Hound guides: a Copy button next to each name, to paste into Spike's save box
      if (c.closest('details.g-sh') && !c.closest('table')) { let b = c.nextElementSibling; if (!b || !b.classList.contains('cp')) { b = document.createElement('button'); b.type = 'button'; b.className = 'cp'; b.textContent = 'Copy'; c.after(b); } if (b.dataset.copy !== t) b.dataset.copy = t; }
    });
  };
  let q = 0; const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; fill(); }); };
  document.addEventListener('DOMContentLoaded', () => { fill(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); });
  document.addEventListener('input', e => { if (e.target.matches && e.target.matches('input[data-k$="site.code"]')) fill(); });
})();
