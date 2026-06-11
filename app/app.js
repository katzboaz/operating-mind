/* Operating Mind — demo app. All data simulated. Company: Northwind Robotics (850 ppl). */

const MODELS = {
  rev:  { name: 'REVENUE·MODEL',  color: 'var(--cyan)',   bg: '#5BD0C8', companion: 'Companion: Y. Peretz, CRO' },
  cust: { name: 'CUSTOMER·MODEL', color: 'var(--violet)', bg: '#9D8CFF', companion: 'Companion: A. Stein, VP CX' },
  prod: { name: 'PRODUCT·MODEL',  color: 'var(--green)',  bg: '#7FC97F', companion: 'Companion: N. Adler, CPO' },
  ppl:  { name: 'PEOPLE·MODEL',   color: 'var(--rose)',   bg: '#E86A6A', companion: 'Companion: R. Cohen, CHRO' },
  om:   { name: 'OPERATING·MIND', color: 'var(--amber)',  bg: '#F5A524' },
};

/* ---------- The deliberation script (the wow sequence) ---------- */
const SCRIPT = [
  { m:'rev',  kind:'', wait:1400, text:'Pipeline velocity in EMEA mid-market is down <b>18% week-over-week</b>. Deal stage 2→3 conversion fell from 41% to 29%. Initial hypothesis: seasonal softness ahead of summer.' },
  { m:'cust', kind:'challenge', wait:2600, text:'Seasonality doesn\'t fit. The slowing cohort overlaps <b>71%</b> with accounts that experienced onboarding delays in Q1. Their health scores were already degrading before pipeline moved.' },
  { m:'prod', kind:'support', wait:2400, text:'Telemetry agrees. Activation step 3 (fleet-config import) shows a <b>34% drop-off</b> in exactly that cohort — correlation with stalled deals at <b>r = .82</b>. The defect shipped in v4.2.' },
  { m:'ppl',  kind:'', wait:2300, text:'Relevant constraint: the integrations team that owns fleet-config is at <b>94% load</b> and carries 2 open headcount. A rebuild displaces the Q3 connector roadmap.' },
  { m:'rev',  kind:'revise', wait:2500, text:'Hypothesis revised. This is an <b>experience defect surfacing as a sales metric</b>. A pricing or discount response would treat the symptom and burn margin. Withdrawing the seasonal hypothesis.' },
  { m:'cust', kind:'', wait:2200, text:'Projected exposure if unaddressed: <b>$2.4M ARR</b> across 31 renewals in the next two quarters. Earliest renewal at risk: Helix Logistics, 41 days out.' },
  { m:'om',   kind:'constitution', wait:2600, text:'Cross-domain conflict detected: Article II (customer-trust precedence) vs. Q3 revenue commitment and connector roadmap. Trade-off magnitude exceeds the constitutional threshold (0.72). <b>This is no longer an analytical question. Convening a Mixed Table.</b>' },
];

const HYPOTHESES = [
  { id:'h1', label:'Seasonal softness (EMEA summer)', conf: 62, dies: true },
  { id:'h2', label:'Onboarding defect cohort (v4.2 fleet-config)', conf: 18, peak: 91 },
  { id:'h3', label:'Competitor pricing pressure', conf: 20, dies: true },
];

/* ---------- State ---------- */
const S = { delibStarted:false, delibDone:false, tableOpen:false, decided:false, decision:null };
const $  = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

/* ---------- Views ---------- */
const V = {};

V.briefing = () => `
<div class="view-head">
  <div class="view-kicker">Personal Intelligence · Tuesday 07:42</div>
  <h1>Good morning, Dana. <em>Three things</em> actually need you.</h1>
  <div class="view-sub">Your Personal Intelligence deliberated with the four domain models overnight. Eleven items were resolved analytically. These were not.</div>
</div>
<div class="brief-grid">
  <div class="card">
    <div class="card-label"><span>Requires your judgment</span><span>SYNTHESIZED 07:41</span></div>
    <div class="brief-item"><span class="sev high"></span><div>
      <h3>EMEA pipeline anomaly is not a sales problem</h3>
      <p>Revenue flagged an 18% velocity drop. Customer and Product models traced it to a v4.2 onboarding defect — $2.4M ARR exposure. The Operating Mind has convened a Mixed Table.</p>
      <div class="why">WHY YOU: you arbitrate the Q3 roadmap vs. customer-trust trade-off. Your PI notes you historically weight retention 2:1 over new logo.</div>
      <div class="act"><button class="chip solid" data-goto="deliberation">Watch the deliberation →</button><button class="chip" data-goto="table">Open your Context Package</button></div>
    </div></div>
    <div class="brief-item"><span class="sev med"></span><div>
      <h3>CS capacity will break before the defect is fixed</h3>
      <p>People model projects support load crossing sustainable threshold in 12 days if ticket trend continues. Two contractors can bridge; approval is yours above $40k.</p>
      <div class="why">WHY YOU: spend authority. PI drafted the approval with your standard contractor terms — one click when ready.</div>
      <div class="act"><button class="chip" data-toast="Approval drafted and routed to finance. People·Model is tracking onboarding ETA.">Approve bridge capacity</button></div>
    </div></div>
    <div class="brief-item"><span class="sev low"></span><div>
      <h3>Board pre-read: the narrative needs your voice</h3>
      <p>The models drafted the operational sections of Thursday's board pre-read. The strategic framing — why Northwind wins the autonomy market — is intentionally left blank.</p>
      <div class="why">WHY YOU: taste and narrative are yours. The models know what happened; only you know what it means.</div>
      <div class="act"><button class="chip" data-toast="Draft opened in your workspace with the operational sections pre-filled.">Open draft</button></div>
    </div></div>
  </div>
  <div class="side-stack">
    <div class="card">
      <div class="card-label"><span>Meetings dissolved this week</span></div>
      <div class="dissolved">6<span style="font-size:20px;color:var(--paper-faint)"> of 9</span></div>
      <div class="dissolved-sub">Resolved by inter-model deliberation before they were needed. 4.5 hours returned to you.</div>
      <div class="strike-list">
        <div class="s">Weekly pipeline review <span class="tag">RESOLVED IN DELIBERATION</span></div>
        <div class="s">EMEA forecast sync <span class="tag">RESOLVED IN DELIBERATION</span></div>
        <div class="s">Support load triage <span class="tag">AUTO-BRIEFED</span></div>
        <div class="s">v4.2 incident standup <span class="tag">AUTO-BRIEFED</span></div>
        <div class="k">⊕ Mixed Table — pipeline/roadmap trade-off <span class="tag" style="color:var(--amber)">HUMAN JUDGMENT</span></div>
        <div class="k">Board pre-read working session</div>
      </div>
    </div>
    <div class="card">
      <div class="card-label"><span>From your Personal Intelligence</span></div>
      <div class="pi-note">"You tend to under-weight People-model signals when revenue is loud. <b>The contractor decision (#2) is more urgent than it reads</b> — support strain precedes churn in 80% of your past escalations. I'd take it before the Mixed Table."</div>
    </div>
  </div>
</div>`;

V.domains = () => {
  const spark = (vals, delay=0) => `<div class="spark">${vals.map((v,i)=>`<i style="height:${v}%;animation-delay:${delay + i*0.04}s"></i>`).join('')}</div>`;
  const d = (key, title, health, signals, vals) => `
  <div class="domain" style="--dc:${MODELS[key].bg}">
    <div class="domain-head"><h2>${title}</h2><span class="health">${health}</span></div>
    <div class="companion">${MODELS[key].companion} · 14 sources connected</div>
    ${spark(vals)}
    <div class="signals">${signals.map(s=>`<div class="signal${s.hot?' hot':''}"><span class="t">${s.t}</span><span>${s.x}</span></div>`).join('')}</div>
  </div>`;
  return `
<div class="view-head">
  <div class="view-kicker">Domain Models · Live</div>
  <h1>Four chambers, <em>one mind.</em></h1>
  <div class="view-sub">Each model maintains continuous intelligence on its own signals, at its own pace, paired with a human companion who supplies judgment and taste.</div>
</div>
<div class="domain-grid">
  ${d('rev','Revenue','⚠ ANOMALY ACTIVE',[
    {t:'07:38',x:'<b>Pipeline velocity −18% WoW</b> in EMEA mid-market — under deliberation',hot:true},
    {t:'07:12',x:'Stage 2→3 conversion 41% → <b>29%</b> (4-week trend)'},
    {t:'06:50',x:'NA enterprise pacing at 104% of plan — no action'},
  ],[62,58,64,55,49,52,44,38,41,33,29,26])}
  ${d('cust','Customers','● WATCHING',[
    {t:'07:39',x:'Churn-risk cohort overlap with onboarding delays: <b>71%</b>',hot:true},
    {t:'07:02',x:'Helix Logistics renewal in <b>41 days</b> — health score 54/100'},
    {t:'05:44',x:'NPS stable at 51; verbatims cite "setup friction" 3× more than last quarter'},
  ],[70,72,68,66,69,64,60,58,55,52,50,47])}
  ${d('prod','Product','● WATCHING',[
    {t:'07:40',x:'Activation step 3 drop-off <b>34%</b> in affected cohort (v4.2 fleet-config)',hot:true},
    {t:'06:31',x:'Correlation with stalled deals: <b>r = .82</b>'},
    {t:'04:18',x:'v4.3 canary clean across 1,240 device-hours'},
  ],[55,58,61,57,63,60,52,44,40,37,35,31])}
  ${d('ppl','People','● STABLE',[
    {t:'07:36',x:'Integrations team load <b>94%</b> · 2 open headcount',hot:true},
    {t:'06:58',x:'Support ticket volume +22% — bridge-capacity option drafted'},
    {t:'03:00',x:'Attrition risk model: no movement; eng engagement 8.1/10'},
  ],[80,82,79,84,86,83,88,90,87,92,94,94])}
</div>`;
};

V.deliberation = () => `
<div class="view-head">
  <div class="view-kicker">Deliberation Engine · Inter-model</div>
  <h1>Watch the company <em>argue with itself.</em></h1>
  <div class="view-sub">Models challenge, stress-test, and revise each other's hypotheses continuously. The Operating Mind escalates only when the trade-off exceeds what analysis can settle.</div>
</div>
<div class="delib-layout">
  <div class="feed" id="feed"></div>
  <div class="delib-side">
    <div class="card">
      <div class="card-label"><span>Constitutional tension</span></div>
      <div class="tension-meter"><div class="val" id="tension-val">0.18</div><div class="cap">ESCALATION THRESHOLD 0.72</div>
      <div class="tension-track"><i id="tension-bar" style="width:18%"></i></div></div>
    </div>
    <div class="card">
      <div class="card-label"><span>Competing hypotheses</span></div>
      <div id="hypos">${HYPOTHESES.map(h=>`
        <div class="hypo" id="${h.id}"><span class="label">${h.label}</span>
        <div class="conf"><div class="bar"><i style="width:${h.conf}%"></i></div><span class="pct">${h.conf}%</span></div></div>`).join('')}
      </div>
    </div>
    <button class="chip replay-btn" id="replay" style="display:none">↺ Replay deliberation</button>
  </div>
</div>`;

V.table = () => {
  if (!S.tableOpen) return `
<div class="view-head">
  <div class="view-kicker">Mixed Table</div>
  <h1>No table convened.</h1>
  <div class="view-sub">Mixed Tables are not scheduled — they are earned. One convenes only when inter-model deliberation surfaces a question that analysis cannot settle.</div>
</div>
<div class="table-empty">
  <div style="font-family:var(--serif);font-size:22px;color:var(--paper-dim)">The models are still deliberating.</div>
  <div class="mono">VISIT THE DELIBERATION ENGINE — A TABLE MAY CONVENE WHILE YOU WATCH</div>
  <div style="margin-top:18px"><button class="chip solid" data-goto="deliberation">Go to deliberation →</button></div>
</div>`;
  return `
<div class="view-head">
  <div class="view-kicker">Mixed Table · Convened 07:43 by the Operating Mind</div>
  <h1>Three humans. Four models. <em>One judgment call.</em></h1>
  <div class="view-sub">Everything analytically solvable was settled in the pre-meeting. What remains is the part only humans can do.</div>
</div>
<div class="table-layout">
  <div>
    <div class="seats">
      <div class="seat human"><div class="avatar">DM</div><div class="nm">Dana Mor</div><div class="rl">COO · YOU</div></div>
      <div class="seat human"><div class="avatar">YP</div><div class="nm">Yael Peretz</div><div class="rl">CRO · DRI, REVENUE</div></div>
      <div class="seat human"><div class="avatar">NA</div><div class="nm">Noa Adler</div><div class="rl">CPO · DRI, PRODUCT</div></div>
      <div class="seat model"><div class="avatar" style="background:${MODELS.om.bg}">§</div><div class="nm">Operating Mind</div><div class="rl">CONSTITUTIONAL</div></div>
      <div class="seat model"><div class="avatar" style="background:${MODELS.rev.bg}">◈</div><div class="nm">Revenue</div><div class="rl">MODEL</div></div>
      <div class="seat model"><div class="avatar" style="background:${MODELS.cust.bg}">◈</div><div class="nm">Customers</div><div class="rl">MODEL</div></div>
      <div class="seat model"><div class="avatar" style="background:${MODELS.prod.bg}">◈</div><div class="nm">Product</div><div class="rl">MODEL</div></div>
      <div class="seat model"><div class="avatar" style="background:${MODELS.ppl.bg}">◈</div><div class="nm">People</div><div class="rl">MODEL</div></div>
    </div>
    <div class="judgment">
      <div class="mono-label">THE QUESTION THAT SURVIVED THE PRE-MEETING</div>
      <h3>Do we delay the Q3 connector roadmap to rebuild fleet-config onboarding — protecting $2.4M in renewals at the cost of the quarter's biggest sales commitment?</h3>
      <p>The models agree on the facts and disagree on nothing measurable. This is a values call: Article II (customer trust precedes growth) against a revenue commitment made to the board. The constitution requires a human to own it.</p>
      <div class="options" id="options">
        <button class="option" data-opt="a"><div class="ot">Rebuild now, delay connectors 6 weeks</div><div class="od">Protects renewals; Q3 new-logo target slips ~8%. Aligned with Article II.</div><div class="om">MODELS: CUSTOMER ✓ · PRODUCT ✓ · REVENUE △ · PEOPLE ✓</div></button>
        <button class="option" data-opt="b"><div class="ot">Hotfix + dedicated tiger team, keep roadmap</div><div class="od">Faster but People model flags 94% load — burnout risk on the team that must execute it.</div><div class="om">MODELS: REVENUE ✓ · PEOPLE ✗ · CUSTOMER △ · PRODUCT △</div></button>
        <button class="option" data-opt="c"><div class="ot">Hold course, manage renewals commercially</div><div class="od">Discounts to bridge affected accounts. Treats the symptom; Operating Mind notes tension with Article II.</div><div class="om">MODELS: NONE ENDORSE · CONSTITUTIONAL FLAG</div></button>
      </div>
      <div id="decision-slot"></div>
    </div>
  </div>
  <div class="ctx-pkg">
    <div class="mono-label">CONTEXT PACKAGE</div>
    <div class="for">Prepared for Dana Mor — calibrated to how you decide</div>
    <div class="ctx-sec"><div class="t">What you already believe</div>You flagged onboarding friction in the March ops review. <b>This is that signal, matured.</b></div>
    <div class="ctx-sec"><div class="t">The number that matters to you</div>Retention-weighted exposure: <b>$2.4M ARR / 31 renewals</b>. New-logo slip under option A: <b>~8% of Q3 target</b>.</div>
    <div class="ctx-sec"><div class="t">Where the models disagree</div>Revenue accepts the slip reluctantly; People hard-blocks the tiger team. <b>No model endorses holding course.</b></div>
    <div class="ctx-sec"><div class="t">What Yael's package emphasizes (differs from yours)</div>Pipeline-recovery curves and board-commitment framing — she decides from forecast, you decide from trust.</div>
    <div class="ctx-sec you"><div class="t" style="font-style:normal">Your PI's read</div>"In 14 similar calls you chose customer trust 11 times and regretted none. The 3 exceptions all involved cash constraints you don't have today."</div>
  </div>
</div>`;
};

V.mind = () => `
<div class="view-head">
  <div class="view-kicker">The Operating Mind · Constitutional layer</div>
  <h1>Coherence without <em>control.</em></h1>
  <div class="view-sub">The constitution holds what Northwind believes. It never overrules a domain — it surfaces the conflicts no domain can see alone, and decides what deserves human judgment.</div>
</div>
<div class="mind-grid">
  <div class="card">
    <div class="card-label"><span>The Constitution</span><span>RATIFIED BY LEADERSHIP · V3</span></div>
    <div class="article"><span class="anum">ARTICLE I</span><b>Truth moves at machine speed; judgment moves at human speed.</b> No model may delay a material signal, and no model may make a values trade-off alone.</div>
    <div class="article"><span class="anum">ARTICLE II</span><b>Customer trust precedes growth.</b> When retention and acquisition conflict above threshold 0.72, the question escalates to humans.</div>
    <div class="article"><span class="anum">ARTICLE III</span><b>People capacity is a constraint, not a variable.</b> Plans that price in sustained overload are constitutionally invalid.</div>
    <div class="article"><span class="anum">ARTICLE IV</span><b>The roadmap emerges from reality.</b> When the intelligence layer cannot compose a solution, that failure is the backlog.</div>
    <div class="article"><span class="anum">ARTICLE V</span><b>Personal Intelligence belongs to the person.</b> It compounds with them and leaves with them. Company data does not.</div>
  </div>
  <div class="side-stack">
    <div class="card">
      <div class="card-label"><span>Hierarchy → Intelligence maturity</span></div>
      <div class="maturity"><div class="score">67<small>/100</small></div><div class="stage">STAGE 2 · DELIBERATE — APPROACHING INVERSION</div>
      <div class="mat-rows">
        <div class="mat-row"><span>Machine-readable work</span><div class="bar"><i style="width:81%"></i></div><span class="pct">81</span></div>
        <div class="mat-row"><span>Domain model coverage</span><div class="bar"><i style="width:74%"></i></div><span class="pct">74</span></div>
        <div class="mat-row"><span>Meetings dissolved</span><div class="bar"><i style="width:66%"></i></div><span class="pct">66</span></div>
        <div class="mat-row"><span>Decisions at the edge</span><div class="bar"><i style="width:58%"></i></div><span class="pct">58</span></div>
        <div class="mat-row"><span>Routing managers remaining</span><div class="bar"><i style="width:42%;background:var(--amber)"></i></div><span class="pct">42</span></div>
      </div></div>
    </div>
    <div class="card">
      <div class="card-label"><span>Conflict ledger · This week</span></div>
      <div class="conflict"><div class="cs escalated">ESCALATED · MIXED TABLE</div><p>Q3 connector roadmap vs. fleet-config rebuild (Article II, magnitude 0.78)</p></div>
      <div class="conflict"><div class="cs resolved">RESOLVED ANALYTICALLY</div><p>EMEA hiring pace vs. revenue plan — People & Revenue converged on phased start dates</p></div>
      <div class="conflict"><div class="cs resolved">RESOLVED ANALYTICALLY</div><p>Pricing-page test vs. brand guidelines — Product conceded, retest in Q4</p></div>
      <div class="conflict"><div class="cs watching">WATCHING</div><p>Support load trend vs. Article III threshold — 12-day horizon</p></div>
    </div>
  </div>
</div>`;

/* ---------- Router ---------- */
const main = $('#main');
let currentView = 'briefing';

function render(view) {
  currentView = view;
  main.innerHTML = `<div class="view active">${V[view]()}</div>`;
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  if (view === 'deliberation') initDeliberation();
  bindActions();
  window.scrollTo(0, 0);
}

function bindActions() {
  $$('[data-goto]').forEach(b => b.onclick = () => render(b.dataset.goto));
  $$('[data-toast]').forEach(b => b.onclick = () => { toast('ACTION TAKEN', b.dataset.toast); b.disabled = true; b.style.opacity = .45; });
  $$('[data-opt]').forEach(b => b.onclick = () => decide(b));
  const rp = $('#replay');
  if (rp) rp.onclick = () => { S.delibStarted = false; S.delibDone = false; render('deliberation'); };
}

$$('.nav-item').forEach(b => b.onclick = () => render(b.dataset.view));

/* ---------- Deliberation engine ---------- */
function initDeliberation() {
  const feed = $('#feed');
  if (S.delibDone) { SCRIPT.forEach(step => feed.appendChild(msgEl(step))); appendEscalation(feed); setTension(0.78); killHypos(); $('#replay').style.display='block'; return; }
  if (S.delibStarted) return; // already running elsewhere? (simple guard)
  S.delibStarted = true;
  let i = 0;
  const tensions = [0.24, 0.38, 0.47, 0.52, 0.58, 0.66, 0.78];
  const step = () => {
    if (currentView !== 'deliberation') { // paused off-screen; resume on return
      S.delibStarted = false; S.delibResumeAt = i; return;
    }
    if (i >= SCRIPT.length) { finishDeliberation(feed); return; }
    const s = SCRIPT[i];
    const t = typingEl(s);
    feed.appendChild(t); t.scrollIntoView({behavior:'smooth', block:'end'});
    setTimeout(() => {
      t.replaceWith(msgEl(s));
      setTension(tensions[i]);
      updateHypos(i);
      i++;
      setTimeout(step, 700);
    }, s.wait);
  };
  i = S.delibResumeAt || 0;
  // restore already-played messages on resume
  for (let k = 0; k < i; k++) feed.appendChild(msgEl(SCRIPT[k]));
  setTimeout(step, 800);
}

function finishDeliberation(feed) {
  S.delibDone = true;
  appendEscalation(feed);
  S.tableOpen = true;
  $('#badge-table').style.display = '';
  $('#badge-delib').textContent = 'IDLE';
  $('#badge-delib').classList.remove('live');
  $('#sysline-text').textContent = 'MIXED TABLE AWAITING JUDGMENT';
  const rp = $('#replay'); if (rp) rp.style.display = 'block';
  toast('OPERATING MIND', '<b>Mixed Table convened.</b> Context Packages generated for 3 participants. Your judgment is requested.', 'amber', () => render('table'));
}

function msgEl(s) {
  const d = document.createElement('div');
  d.className = `dmsg kind-${s.kind || 'plain'}`;
  d.innerHTML = `<span class="who" style="color:${MODELS[s.m].bg}">${MODELS[s.m].name}<span class="ts">07:${38 + SCRIPT.indexOf(s)}:0${SCRIPT.indexOf(s)*7%10}</span></span><span class="body">${s.text}</span>`;
  return d;
}
function typingEl(s) {
  const d = document.createElement('div');
  d.className = 'typing';
  d.innerHTML = `<span class="who" style="color:${MODELS[s.m].bg}">${MODELS[s.m].name}</span><span class="dots"><i></i><i></i><i></i></span>`;
  return d;
}
function appendEscalation(feed) {
  const e = document.createElement('div');
  e.className = 'escalation';
  e.innerHTML = `<div class="mono">⊕ MIXED TABLE CONVENED — 3 HUMANS, 4 MODELS</div>
  <p>Everything analytically solvable has been settled. One question requires human judgment. Context Packages have been generated per participant.</p>
  <button class="chip solid" data-goto="table">Take your seat at the table →</button>`;
  feed.appendChild(e);
  e.querySelector('[data-goto]').onclick = () => render('table');
  e.scrollIntoView({behavior:'smooth', block:'end'});
}
function setTension(v) {
  const val = $('#tension-val'), bar = $('#tension-bar');
  if (!val) return;
  val.textContent = v.toFixed(2);
  bar.style.width = (v*100) + '%';
  val.style.color = v >= 0.72 ? 'var(--amber)' : 'var(--paper)';
}
function updateHypos(i) {
  // h1 seasonal dies at step 1 (customer challenge); h2 grows; h3 dies at step 2
  const set = (id, pct, dead) => { const h = $('#'+id); if (!h) return; h.querySelector('.bar i').style.width = pct+'%'; h.querySelector('.pct').textContent = pct+'%'; if (dead) h.classList.add('dead'); };
  if (i === 1) { set('h1', 31); set('h2', 47); }
  if (i === 2) { set('h1', 12, true); set('h2', 74); set('h3', 8, true); }
  if (i === 4) { set('h2', 91); }
}
function killHypos() { updateHypos(1); updateHypos(2); updateHypos(4); }

/* ---------- Mixed Table decision ---------- */
function decide(btn) {
  if (S.decided) return;
  S.decided = true; S.decision = btn.dataset.opt;
  $$('[data-opt]').forEach(b => { if (b !== btn) { b.style.opacity = .35; b.disabled = true; } });
  btn.classList.add('chosen');
  const labels = { a: 'Rebuild now, delay connectors 6 weeks', b: 'Hotfix + tiger team', c: 'Hold course, manage commercially' };
  const slot = $('#decision-slot');
  slot.innerHTML = `<div class="decided-banner"><b>Judgment recorded.</b> "${labels[S.decision]}" — owned by Dana Mor. The Operating Mind is propagating the decision: Product re-sequences the roadmap, Revenue restates the Q3 forecast, Customer model notifies the 31 at-risk renewal owners, People releases the bridge-capacity plan. <b>No status meeting required.</b></div>`;
  $('#badge-table').style.display = 'none';
  $('#sysline-text').textContent = '4 MODELS EXECUTING YOUR DECISION';
  setTimeout(() => toast('REVENUE·MODEL', 'Q3 forecast restated: new-logo −8%, retention-weighted ARR <b>+$2.1M</b>. Board pre-read updated.'), 2500);
  setTimeout(() => toast('CUSTOMER·MODEL', 'Helix Logistics CSM briefed with talking points. Renewal risk <b>downgraded</b>.'), 5200);
  setTimeout(() => toast('PEOPLE·MODEL', 'Integrations load projection post-resequencing: <b>94% → 81%</b>. Article III satisfied.'), 7900);
}

/* ---------- Toasts ---------- */
function toast(title, body, kind, onclick) {
  const t = document.createElement('div');
  t.className = 'toast' + (kind === 'amber' ? ' amber' : '');
  t.innerHTML = `<div class="tt">${title}</div>${body}`;
  if (onclick) t.onclick = onclick;
  $('#toast-stack').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, kind === 'amber' ? 12000 : 7000);
}

/* ---------- Ambient life ---------- */
const AMBIENT = [
  ['PRODUCT·MODEL', 'v4.3 canary still clean — 1,610 device-hours and counting.'],
  ['REVENUE·MODEL', 'NA enterprise: Meridian Freight moved to stage 4. Pacing <b>104%</b> of plan.'],
  ['PEOPLE·MODEL', 'Offer accepted: senior integrations engineer. Start in 3 weeks.'],
  ['CUSTOMER·MODEL', 'NPS verbatim trend: "setup friction" mentions slowing week-over-week.'],
];
let ai = 0;
setInterval(() => { toast(AMBIENT[ai % AMBIENT.length][0], AMBIENT[ai % AMBIENT.length][1]); ai++; }, 45000);

/* ---------- Boot ---------- */
render('briefing');
toast('PERSONAL INTELLIGENCE', 'Good morning, Dana. Overnight deliberation resolved <b>11 of 14</b> open items. Three need you — briefing is ready.');
