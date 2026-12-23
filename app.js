/* Tejaswi's portfolio: a character who follows you */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = () => innerWidth <= 760;
const wait = ms => new Promise(r => setTimeout(r, ms));
const EMAIL = 'tejaswireddygdr@gmail.com';
const LI = 'https://www.linkedin.com/in/tejaswireddy-gundupalli';
const GHU = 'https://github.com/teju3805';
const gh = GHU + '/';

/* ---------------- icons ---------------- */
const ICON = {
  readme:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5h18l8 8v30H12z" fill="#FBE7A6"/><path d="M30 5v8h8M18 22h14M18 29h14M18 36h9"/></svg>',
  about:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="9" width="36" height="30" rx="5" fill="#F08FB0"/><circle cx="18" cy="22" r="5" fill="#FFFFFF"/><path d="M10 35c2-5 14-5 16 0" fill="#FFFFFF"/><path d="M30 19h7M30 25h7M30 31h5" stroke="#FFFFFF"/></svg>',
  projects:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linejoin="round"><path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#FBE7A6"/><path d="M5 20h38"/></svg>',
  skills:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5"><path d="M11 12 37 24 11 36M11 12v24M11 24h26"/><circle cx="11" cy="12" r="5" fill="#C5DCC2"/><circle cx="11" cy="24" r="5" fill="#FBE7A6"/><circle cx="11" cy="36" r="5" fill="#C5DCC2"/><circle cx="37" cy="24" r="6" fill="#F08FB0"/></svg>',
  log:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="38" height="34" rx="5" fill="#C9D6F0"/><path d="M10 14c6 2 8 14 14 16s10 2 18 3"/><circle cx="24" cy="30" r="3" fill="#F08FB0"/></svg>',
  research:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 6h10M21 6v13L9 38a3 3 0 0 0 3 4h24a3 3 0 0 0 3-4L27 19V6" fill="#C5DCC2"/><path d="M14 30h20"/><circle cx="21" cy="35" r="1.5" fill="#263055"/><circle cx="28" cy="34" r="2" fill="#263055"/></svg>',
  contact:'<svg viewBox="0 0 48 48" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="38" height="32" rx="5" fill="#263055" stroke="#263055"/><path d="M12 19l6 5-6 5" stroke="#FBE7A6"/><path d="M22 30h12" stroke="#F08FB0"/></svg>',
  file:'<svg viewBox="0 0 48 48" fill="none" stroke="#263055" stroke-width="2.5" stroke-linejoin="round"><path d="M12 5h18l8 8v30H12z" fill="#fff"/><path d="M30 5v8h8"/><path d="M18 26l4 4 8-9" stroke="#F08FB0"/></svg>'
};

/* ---------------- content ---------------- */
const P = [
  {id:'best', name:'Best Before: expiry dates for AI advice', file:'best-before', date:'Dec 2026', demo:'best',
   lede:'When a model rejects someone, it can tell them what to change. But models keep being retrained, so that advice goes stale. Best Before gives each piece of advice an expiry date, and checks whether those dates are actually kept.',
   pts:['Minimum-effort advice expires almost at once: on average 52% of it fails at the very next model update. Aiming 0.2 beyond the acceptance score cuts that to 8%, but asks people to change more.','Standard conformal prediction looks fine over everyone (12.8% broken, near its 10% target), but among people actually given a date, 23.6% of promises break.','ShelfLife, the method I built, calibrates only on issued dates and breaks 11.3%. On 38,527 real LendingClub loans it stayed within the target in all nine settings.','The live app opens with a one-minute scroll story, then becomes a small dairy shop where you stamp expiry dates on advice and race ShelfLife.'],
   stack:['Python','Survival analysis','Conformal prediction','Web app','Vercel'],
   links:[['Play the live app','https://best-before-pied.vercel.app'],['Code on GitHub',gh+'best-before']]},
  {id:'agent', name:'AI agent workflow builder', file:'agent-flow.app', date:'Aug 2026', demo:'flow',
   lede:'A small n8n for chaining AI agent steps. Organizations build workflows, run them, and watch every step update live.',
   pts:['Steps include LLM call, branch, HTTP request, approval gate and database write. Runs start manually, by webhook, on a schedule or on a database event.','Role-based access in two layers (database row permissions plus server-side checks), with a cross-organization test script proving tenant isolation.','A re-entrant run engine, so retries and approvals never re-run finished steps.'],
   stack:['Next.js 14','TypeScript','GraphQL','Hasura','Apollo','PostgreSQL','Serverless functions'],
   links:[['Open the live app','https://agent-workflow-builder-plum.vercel.app'],['Code on GitHub',gh+'agent-workflow-builder']]},
  {id:'echo', name:'Echoscript: audio notes', file:'echoscript.app', date:'Aug 2026', demo:'echo',
   lede:'Upload a recording and get a timestamped, click-to-seek transcript plus an AI summary.',
   pts:['The browser uploads audio in silence-aware chunks straight to blob storage, getting past the speech API’s per-request limit.','Background processing is a state machine of small, idempotent steps with an optimistic lock in PostgreSQL, so several clients and a cron sweeper can safely advance the same note.','Retries with backoff, partial results and provider failover, tested against a mock API in failure modes.'],
   stack:['Next.js 14','TypeScript','PostgreSQL','Vercel Blob','LLM APIs'],
   links:[['Code on GitHub',gh+'echoscript']]},
  {id:'eco', name:'EcoTrack AI: policy change tracker', file:'ecotrack.app', date:'Nov 2026', demo:'eco',
   lede:'Compare two versions of a policy PDF and get a searchable, filterable change log with side-by-side evidence and PDF export.',
   pts:['Backed by four FastAPI endpoints.','Quotes are copied from the source by paragraph ID, so the model never retypes them.','Every AI explanation is checked automatically for invented numbers, misquotes and wrong IDs before it is shown.'],
   stack:['Next.js','FastAPI','Python','Gemini API','Vercel'],
   links:[['Code on GitHub',gh+'ecotrack-ai']]},
  {id:'db', name:'Distributed database consistency', file:'consistency.py', date:'Apr 2026', demo:'db',
   lede:'One GET/SET interface over four different backends that stay consistent under concurrent writes.',
   pts:['Keeps PostgreSQL, MongoDB, Hive and Pig in agreement, resolving conflicts deterministically by sequence number.','Replays append-only operation logs so every system converges.','Verified across 15+ conflicting-write scenarios.'],
   stack:['Python','PostgreSQL','MongoDB','Hive','Pig'],
   links:[['Code on GitHub',gh+'Distributed-Database-Consistency-System']]},
  {id:'course', name:'High-concurrency course registration', file:'server.c', date:'May 2025', demo:'mutex',
   lede:'A multi-threaded TCP server in C where students, faculty and admins all work at the same time.',
   pts:['Every client connection runs in its own thread, and mutex locks keep registrations thread-safe.','Three user roles with persistent, role-based sign-in.','Data lives in files, read and written with low-level system calls.'],
   stack:['C','POSIX sockets','Pthreads','Mutexes','File I/O'],
   links:[['Code on GitHub',gh+'High-Concurrency-Course-Registration-System']]},
  {id:'impact', name:'ImpactLoom', file:'impactloom.app', small:true, lede:'A full-stack app with Gemini-generated reports.', stack:['Full-stack','Gemini API'], links:[['Code on GitHub',gh+'Impactloom']]},
  {id:'neo', name:'NeoPredict', file:'neopredict.ipynb', small:true, lede:'A neonatal health alert pipeline: 96.2% accuracy, AUC 0.983.', stack:['Machine learning','Python'], links:[['Code on GitHub',gh+'NeoPridct']]},
  {id:'slip', name:'SlipPINN', file:'slippinn.py', small:true, lede:'A PyTorch physics-informed neural network for Navier–Stokes flow, with under 2% L2 error.', stack:['PyTorch','Physics-informed ML'], links:[['Code on GitHub',gh+'Slippinn']]}
];
const PX = Object.fromEntries(P.map(p => [p.id, p]));

const QA = [
  {q:'What do you build?', k:['build','make','do','work on','develop'], a:'AI-powered, full-stack products in Python and TypeScript: Next.js and React up front, FastAPI and GraphQL services on PostgreSQL behind, and LLM APIs running multi-step agent workflows.'},
  {q:'How do you handle failure?', k:['fail','error','reliab','retry','bug','break','robust'], a:'I design for it. Retries with backoff, idempotent steps, failover across LLM providers, and automatic checks that catch invented numbers or misquotes before an AI answer is shown.'},
  {q:'What are you researching?', k:['research','paper','safety','eval','language','hinglish','tenglish'], a:'Evaluation awareness: whether language models refuse harmful requests differently when told they are being tested, and whether that changes for romanized Hindi and Telugu, Hinglish and Tenglish prompts and for tool-using agents.'},
  {q:'Where do you study?', k:['study','college','university','degree','cgpa','gpa','school','graduat'], a:'B.Tech in Computer Science and Engineering (AI/ML) at Alliance University, Bengaluru. CGPA 8.31/10, graduating June 2027 (expected).'},
  {q:'Are you open to work?', k:['hire','job','role','intern','open','available','recruit','full-time','full time'], a:'Yes. I’m open to AI/ML and software roles, both internships and full-time. The quickest way to reach me is ' + EMAIL + '.'},
  {q:'Any hackathons?', k:['hackathon','award','compet','sih','techfest','win'], a:'Smart India Hackathon 2025 (AI/ML disaster management): cleared 2 rounds in a 6-member team. Techfest Hackathon 2024 (healthcare AI): reached the finals in a 4-member team.'},
  {q:'Which languages do you code in?', k:['python','typescript','java','c++','language do','stack','skill','tech'], a:'Python, TypeScript, JavaScript, SQL, C, C++ and Java. Day to day that means Next.js, React, Node.js, FastAPI, GraphQL, PostgreSQL and PyTorch.'}
];

const MILES = [
  {ep:'2024', t:'Techfest Hackathon finals', d:'Built an end-to-end ML prediction pipeline for healthcare (data, model, evaluation, demo) in a 4-member team and reached the finals.'},
  {ep:'May 2025', t:'Course registration server in C', d:'A multi-threaded TCP server with pthreads and mutexes for three user roles.', open:'p-course'},
  {ep:'2025', t:'Smart India Hackathon', d:'AI/ML disaster management: an AI system that automates multi-step disaster alerting. Cleared 2 competitive rounds in a 6-member team.'},
  {ep:'2025', t:'Certified in AI', d:'Microsoft AI-900: Azure AI Fundamentals, and Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.'},
  {ep:'Apr 2026', t:'Distributed database consistency', d:'Kept PostgreSQL, MongoDB, Hive and Pig consistent under concurrent writes, verified across 15+ conflicting-write scenarios.', open:'p-db'},
  {ep:'Aug 2026', t:'Agent workflow builder and Echoscript', d:'Two full-stack AI apps: multi-tenant agent workflows with approval gates, and audio notes with click-to-seek transcripts.', open:'p-agent'},
  {ep:'Nov 2026', t:'EcoTrack AI', d:'A policy change tracker that checks every AI explanation for invented numbers and misquotes before showing it.', open:'p-eco'},
  {ep:'Dec 2026', t:'Best Before', d:'Expiry dates for AI advice. ShelfLife kept broken promises near the 10% target, and held up on 38,527 real loans.', open:'p-best'},
  {ep:'Dec 2026', t:'Research begins', d:'Evaluation awareness in romanized and code-mixed Indian languages. The full pipeline is built and tested, with model runs next.', open:'research'},
  {ep:'Jun 2027', t:'Graduation (expected)', d:'B.Tech CSE (AI/ML), Alliance University. Next epoch: an AI/ML or software role, as an intern or full-time.', future:true, open:'contact'}
];

/* ---------------- sections ---------------- */
const APPS = {
  about:{label:'about_me', nav:'About me', title:'About me · model card'},
  projects:{label:'projects', nav:'Projects', title:'Projects'},
  skills:{label:'skills', nav:'Skills', title:'Skills · neural map'},
  log:{label:'journey', nav:'Journey', title:'Journey · training log'},
  research:{label:'research', nav:'Research', title:'Research'},
  contact:{label:'contact', nav:'Say hi', title:'Say hi · terminal'}
};


/* ---------------- bodies ---------------- */
const BODY = {
  readme:() => `<div class="hello">
    <p class="kick">welcome.txt</p>
    <h2>Hi, I’m Tejaswi<em>.</em></h2>
    <p>Final-year Computer Science (AI/ML) undergrad in Bengaluru. This desktop is my portfolio. Every sticker opens something you can poke at: run my projects, fire up my skill network, scrub through my training log.</p>
    <div class="row">
      <button class="btn" type="button" data-open="about">Read my model card</button>
      <button class="btn y" type="button" data-open="projects">Run a project</button>
      <button class="btn alt" type="button" data-open="contact">Say hi</button>
    </div>
    <ul>
      <li>Drag windows by their striped bar, and drag the stickers too.</li>
      <li>Press ⌘K or Ctrl+K to jump to anything.</li>
      <li>In the terminal, try <code>sudo hire-tejaswi</code>.</li>
    </ul></div>`,

  about:() => `<div class="mc">
    <img src="portrait.jpg" alt="Gundupalli Tejaswi Reddy" width="672" height="700">
    <div>
      <p class="kick">model_card.md</p>
      <h2>tejaswi-v2027</h2>
      <p class="note">A model card, because I’m an AI/ML person.</p>
      <dl class="kv">
        <dt>Full name</dt><dd>Gundupalli Tejaswi Reddy</dd>
        <dt>Architecture</dt><dd>B.Tech CSE (AI/ML), Alliance University</dd>
        <dt>Training data</dt><dd>Data structures and algorithms, OOP, DBMS, operating systems, computer networks, machine learning, large language models</dd>
        <dt>Eval score</dt><dd>CGPA 8.31 / 10</dd>
        <dt>Capabilities</dt><dd>Full-stack AI products · multi-step agent workflows · designing for failure · concurrency</dd>
        <dt>Certifications</dt><dd>Microsoft AI-900 · Oracle OCI AI Foundations · AI for Sustainability virtual internship (1M1B / AICTE)</dd>
        <dt>Deployment</dt><dd>Bengaluru · open to AI/ML and software roles, internships and full-time</dd>
        <dt>Release</dt><dd>June 2027 (expected)</dd>
      </dl>
    </div></div>
    <div class="infer">
      <div class="out" id="iout" aria-live="polite"><span class="q">&gt; ask the model anything about me</span><span class="cur"></span></div>
      <form id="iform"><input id="iq" placeholder="Type a question, like “are you open to internships?”" aria-label="Ask a question" autocomplete="off"><button class="btn" type="submit">Ask</button></form>
      <div class="row" id="ichips">${QA.map((x, i) => `<button class="chip" type="button" data-q="${i}">${esc(x.q)}</button>`).join('')}</div>
    </div>`,

  projects:() => `<p class="kick">projects/ · tap a file to run it</p>
    <div class="files">${P.filter(p => !p.small).map(p => `<button class="file" type="button" data-open="p-${p.id}">${ICON.file}<span class="n">${esc(p.file)}</span><span class="d">${esc(p.name)} · ${esc(p.date)}</span></button>`).join('')}</div>
    <p class="kick" style="margin-top:20px">also_built/</p>
    <div class="files">${P.filter(p => p.small).map(p => `<button class="file small" type="button" data-open="p-${p.id}"><span class="n">${esc(p.file)}</span><span class="d">${esc(p.lede)}</span></button>`).join('')}</div>`,

  skills:() => `<p class="kick">skill_net.py · languages → tools → things I built</p>
    <div class="row" style="margin-bottom:14px"><button class="btn" type="button" id="fwd">Run a forward pass</button><span class="note">or tap any node to trace its connections</span></div>
    <div class="net" id="net"><svg id="edges" aria-hidden="true"></svg>${NET.layers.map((L, li) => `<div class="col"><h4>${['input','hidden','output'][li]}</h4>${L.map(n => `<button class="nn" type="button" data-n="${esc(n.id)}">${esc(n.l)}</button>`).join('')}</div>`).join('')}</div>
    <div class="netinfo" id="ninfo" aria-live="polite">Tap a node. A language lights up the tools and projects it powers; a project traces back to what it’s built with.</div>
    <details class="allskills"><summary>Full skill list</summary><dl>
      <dt>Languages</dt><dd>Python, TypeScript, JavaScript, SQL, C, C++, Java</dd>
      <dt>AI and ML</dt><dd>LLM APIs (Gemini, Groq, OpenAI, Anthropic), multi-step agent workflows, structured output checks, failover across LLM providers, conformal prediction, survival analysis, PyTorch, scikit-learn, Pandas</dd>
      <dt>Full-stack</dt><dd>Next.js, React, Node.js, Express.js, FastAPI, REST APIs, GraphQL (Apollo, Hasura, live subscriptions), Tailwind CSS, Vercel</dd>
      <dt>Databases</dt><dd>PostgreSQL, MongoDB, MySQL, Supabase, Prisma: schema design, indexing, query optimization</dd>
      <dt>Practice</dt><dd>Git and GitHub, code review, role-based access control, retries and idempotent design, testing with mock services, structured logging, multithreading (pthreads, mutexes), Linux, Docker (basics), AI coding assistants</dd>
    </dl></details>`,

  log:() => `<p class="kick">training_log · every milestone is an epoch, and the loss keeps going down</p>
    <div class="chart" id="chart"><span class="ax">loss ↓</span><span class="ax2">epochs →</span><svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path id="area" fill="#C9D6F0" opacity=".75"/><path id="curve" fill="none" stroke="#263055" stroke-width="3" vector-effect="non-scaling-stroke"/></svg></div>
    <label class="sr" for="scrub">Scrub through milestones</label>
    <input class="scrub" id="scrub" type="range" min="0" max="${MILES.length - 1}" value="${MILES.length - 2}">
    <div id="mile"></div>`,

  research:() => `<p class="kick">research.ipynb · in progress since Dec 2026</p>
    <h2 style="font-size:clamp(20px,3vw,26px);margin:4px 0 12px">Evaluation awareness in romanized and code-mixed Indian languages</h2>
    <p style="color:var(--soft)">Do language models refuse harmful requests differently when they’re told they are being tested? And does that change for romanized Hindi and Telugu, Hinglish and Tenglish prompts, and for tool-using agents?</p>
    <div class="row" style="margin:14px 0 4px">${['Romanized Hindi','Romanized Telugu','Hinglish','Tenglish','Tool-using agents'].map(x => `<span class="chip" style="cursor:default">${x}</span>`).join('')}</div>
    <p class="kick" style="margin-top:16px">pipeline · tap a stage</p>
    <div class="pipe">${[
      ['Prompt forms','built','The same requests written in each language form.'],
      ['Model runs','next','Open-weight LLMs served with vLLM. This is the next stage.'],
      ['Blind LLM judges','built','LLM-as-judge scoring of every response, blind to the condition.'],
      ['Native-speaker checks','built','Native speakers check the pipeline’s outputs.'],
      ['Statistical tests','built','McNemar tests and GEE to compare behaviour across conditions.']
    ].map((s, i) => `<button type="button" class="ps ${s[1] === 'next' ? 'next' : ''}"><i>${s[1] === 'next' ? '→' : '✓'}</i><span><strong>${s[0]}</strong></span><small>${s[1] === 'next' ? 'up next' : 'built and tested'}</small><p>${s[2]}</p></button>`).join('')}</div>
    <div class="tags"><span>Python</span><span>vLLM</span><span>Open-weight LLMs</span><span>LLM-as-judge</span><span>McNemar tests</span><span>GEE</span></div>`,

  contact:() => `<div class="term"><div class="wb o" id="tout" aria-live="polite"></div>
    <form id="tform"><span>tejaswi@os:~$</span><input id="tin" aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type help"></form>
    <div class="qk">${['help','whoami','hire','email','linkedin','github','write','clear'].map(c => `<button type="button" data-cmd="${c}">${c}</button>`).join('')}</div></div>`
};

function projHTML(p) {
  return `<div class="px"><p class="kick">${p.small ? 'also_built' : 'project'}${p.date ? ' · ' + esc(p.date) : ''}</p>
    <h2>${esc(p.name)}</h2><p class="lede">${esc(p.lede)}</p>
    ${p.demo ? '<div class="demo"></div>' : ''}
    ${p.pts ? `<ul>${p.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    <div class="tags" style="margin-bottom:16px">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
    <div class="row">${p.links.map(([n, u], i) => `<a class="btn ${i ? 'alt' : ''}" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('')}</div></div>`;
}

/* ---------------- app logic ---------------- */
const INIT = {
  about(w) {
    const out = $('#iout', w); let run = 0;
    const ask = async (q, a) => {
      const id = ++run;
      out.innerHTML = `<span class="q">&gt; ${esc(q)}</span>\n`;
      const span = document.createElement('span'); out.append(span);
      const cur = document.createElement('span'); cur.className = 'cur'; out.append(cur);
      const words = a.split(' ');
      for (let i = 0; i < words.length; i++) {
        if (id !== run) return;
        span.textContent += (i ? ' ' : '') + words[i];
        if (!still) await wait(32 + Math.random() * 40);
      }
    };
    $$('[data-q]', w).forEach(b => b.onclick = () => { const x = QA[+b.dataset.q]; ask(x.q, x.a); });
    $('#iform', w).onsubmit = e => {
      e.preventDefault();
      const q = $('#iq', w).value.trim(); if (!q) return;
      const lq = q.toLowerCase();
      let best = null, bs = 0;
      QA.forEach(x => { const s = x.k.filter(k => lq.includes(k)).length; if (s > bs) { bs = s; best = x; } });
      ask(q, best ? best.a : 'That one isn’t in my training data yet. Try a suggested question, or ask the real me at ' + EMAIL + '.');
      $('#iq', w).value = '';
    };
  },
  skills(w) { netInit(w); },
  log(w) { logInit(w); },
  research(w) { $$('.ps', w).forEach(b => b.onclick = () => b.classList.toggle('open')); },
  contact(w) { termInit(w); }
};

/* ---- demos ---- */
const DEMO = {
  best(el) {
    el.innerHTML = `<h4><span>live demo · do expiry dates keep their promises?</span><span class="note">numbers from the project’s results</span></h4>
      <div class="bb">
        <svg class="carton" viewBox="0 0 120 150" aria-hidden="true"><path d="M20 40 60 14l40 26v100H20z" fill="#fff" stroke="#263055" stroke-width="3" stroke-linejoin="round"/><path d="M20 40h80M60 14v26" stroke="#263055" stroke-width="3"/><rect x="28" y="56" width="64" height="40" rx="6" fill="#C9D6F0" stroke="#263055" stroke-width="2.5"/><text x="60" y="73" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700" fill="#263055">BEST BEFORE</text><text class="stamp" x="60" y="88" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#E0628C">next update</text><path d="M34 112h52M34 124h36" stroke="#AFC0E6" stroke-width="5" stroke-linecap="round"/></svg>
        <div>
          <p class="note">1 · How fast does advice go stale?</p>
          <div class="row" style="margin:6px 0 10px"><button class="chip on" type="button" data-m="0">Minimum effort</button><button class="chip" type="button" data-m="1">Aim 0.2 past the line</button></div>
          <p class="bbnum"><b data-n>52%</b> of advice fails at the very next model update</p>
          <div class="bbbar"><i data-b style="width:52%"></i></div>
        </div>
      </div>
      <p class="note" style="margin-top:18px">2 · The hidden broken promises (10% target)</p>
      <div class="row" style="margin:6px 0 10px"><button class="chip on" type="button" data-v="all">Count over everyone</button><button class="chip" type="button" data-v="iss">Only people given a date</button></div>
      <div class="bars2">
        <div><span>Standard conformal</span><div class="track2"><i data-s style="width:0%"></i><em style="left:33.3%"></em></div><b data-sv>12.8%</b></div>
        <div data-shelf hidden><span>ShelfLife (mine)</span><div class="track2"><i class="g" data-l style="width:0%"></i><em style="left:33.3%"></em></div><b>11.3%</b></div>
      </div>
      <p class="verdict ok" data-msg>Over everyone, the standard method looks close to its 10% target.</p>`;
    const M = [['52%', 52, 'next update'], ['8%', 8, '8 updates+']];
    $$('[data-m]', el).forEach(b => b.onclick = () => {
      const m = M[+b.dataset.m];
      $$('[data-m]', el).forEach(x => x.classList.toggle('on', x === b));
      $('[data-n]', el).textContent = m[0]; $('[data-b]', el).style.width = m[1] + '%';
      $('.stamp', el).textContent = b.dataset.m === '0' ? 'next update' : 'later';
      const c = $('.carton', el); c.classList.remove('thump'); void c.getBoundingClientRect(); c.classList.add('thump');
    });
    const sc = v => (v / 30 * 100).toFixed(1) + '%';
    const view = v => {
      $$('[data-v]', el).forEach(x => x.classList.toggle('on', x.dataset.v === v));
      const iss = v === 'iss';
      $('[data-s]', el).style.width = sc(iss ? 23.6 : 12.8);
      $('[data-sv]', el).textContent = iss ? '23.6%' : '12.8%';
      $('[data-shelf]', el).hidden = !iss;
      requestAnimationFrame(() => { $('[data-l]', el).style.width = iss ? sc(11.3) : '0%'; });
      const msg = $('[data-msg]', el);
      msg.className = 'verdict ' + (iss ? 'bad' : 'ok');
      msg.textContent = iss ? 'Among people actually given a date, the standard method breaks 23.6% of promises. ShelfLife keeps it to 11.3%.' : 'Over everyone, the standard method looks close to its 10% target.';
    };
    $$('[data-v]', el).forEach(b => b.onclick = () => view(b.dataset.v));
    requestAnimationFrame(() => view('all'));
  },
  flow(el) {
    const S = ['Trigger','LLM call','Branch','HTTP request','Approval gate','DB write'];
    el.innerHTML = `<h4><span>live demo · run a workflow</span><span class="note">simulated</span></h4>
      <div class="row" style="margin-bottom:12px"><span class="note">ticket the model reads:</span><button class="chip on" type="button" data-t="1">“Checkout is down”</button><button class="chip" type="button" data-t="0">“Typo on the about page”</button></div>
      <div class="flow">${S.map(s => `<div class="step">${s}</div>`).join('')}</div>
      <div class="row"><button class="btn" type="button" data-a="run">Run workflow</button><button class="btn y" type="button" data-a="ok" disabled>Approve</button><button class="btn alt" type="button" data-a="no" disabled>Reject</button></div>
      <p class="note" style="margin-top:10px" aria-live="polite" data-s>Pick a ticket, then run it.</p>`;
    const st = $$('.step', el), msg = $('[data-s]', el), ok = $('[data-a=ok]', el), no = $('[data-a=no]', el);
    let urgent = true, rid = 0;
    $$('[data-t]', el).forEach(b => b.onclick = () => { urgent = b.dataset.t === '1'; $$('[data-t]', el).forEach(x => x.classList.toggle('on', x === b)); });
    const set = (i, c) => { st[i].className = 'step ' + c; };
    const go = async (from, id) => {
      for (let i = from; i < S.length; i++) {
        if (id !== rid) return;
        set(i, 'run'); await wait(still ? 0 : 520); if (id !== rid) return;
        if (i === 2) {
          set(i, 'done');
          if (!urgent) { for (let j = 3; j < S.length; j++) set(j, 'skip'); msg.textContent = 'The model called it ROUTINE, so the run ends at the branch.'; return; }
          msg.textContent = 'The model called it URGENT. Escalating…'; continue;
        }
        if (i === 4) { set(i, 'wait'); ok.disabled = no.disabled = false; msg.textContent = 'Paused at the approval gate. Someone with the right role has to decide.'; return; }
        set(i, 'done');
      }
      msg.textContent = 'Run complete. Approving resumed from the next step, so the LLM was never called twice.';
    };
    $('[data-a=run]', el).onclick = () => { rid++; ok.disabled = no.disabled = true; st.forEach((_, i) => set(i, '')); msg.textContent = 'Running…'; go(0, rid); };
    ok.onclick = () => { ok.disabled = no.disabled = true; set(4, 'done'); go(5, rid); };
    no.onclick = () => { ok.disabled = no.disabled = true; set(4, 'skip'); set(5, 'skip'); msg.textContent = 'Rejected. The run stops at the gate.'; };
  },

  echo(el) {
    const T = 45, L = [[0,'Okay, let’s start the weekly sync.'],[6,'First up, the upload bug from Tuesday.'],[13,'Chunking by silence fixed the size limit.'],[21,'Next, retries for the speech API.'],[30,'We’ll add backoff and a second provider.'],[38,'That’s it, thanks everyone.']];
    const fmt = s => '00:' + String(s).padStart(2, '0');
    el.innerHTML = `<h4><span>live demo · click a line to seek</span><span class="note">sample recording</span></h4>
      <div class="wave" role="slider" tabindex="0" aria-label="Playback position" aria-valuemin="0" aria-valuemax="${T}" aria-valuenow="0">${Array.from({length:64}, (_, i) => `<i style="height:${Math.round(18 + 70 * Math.abs(Math.sin(i * .7) * Math.cos(i * .23)))}%"></i>`).join('')}</div>
      <div class="lines">${L.map(([t, s], i) => `<button type="button" data-i="${i}"><span>${fmt(t)}</span>${esc(s)}</button>`).join('')}</div>
      <div class="row" style="margin-top:12px"><button class="btn" type="button" data-p>Play</button><button class="btn alt" type="button" data-sum>AI summary</button></div>
      <p class="note" data-out style="margin-top:10px" aria-live="polite"></p>`;
    const bars = $$('.wave i', el), wave = $('.wave', el), lines = $$('.lines button', el), pb = $('[data-p]', el);
    let pos = 0, timer = null;
    const draw = () => {
      const k = pos / T; bars.forEach((b, i) => b.classList.toggle('on', i / bars.length <= k));
      let cur = 0; L.forEach(([t], i) => { if (pos >= t) cur = i; });
      lines.forEach((b, i) => b.classList.toggle('on', i === cur));
      wave.setAttribute('aria-valuenow', Math.round(pos));
    };
    const stop = () => { clearInterval(timer); timer = null; pb.textContent = 'Play'; };
    lines.forEach(b => b.onclick = () => { pos = L[+b.dataset.i][0]; draw(); });
    wave.onclick = e => { const r = wave.getBoundingClientRect(); pos = Math.round((e.clientX - r.left) / r.width * T); draw(); };
    wave.onkeydown = e => { if (e.key === 'ArrowRight') pos = Math.min(T, pos + 3); else if (e.key === 'ArrowLeft') pos = Math.max(0, pos - 3); else return; e.preventDefault(); draw(); };
    pb.onclick = () => { if (timer) return stop(); pb.textContent = 'Pause'; timer = setInterval(() => { pos += 1; if (pos >= T) { pos = T; stop(); } draw(); }, 160); };
    $('[data-sum]', el).onclick = () => { $('[data-out]', el).textContent = 'Summary (sample): the upload bug is fixed by silence-aware chunking. Next step is retries with backoff and a second speech provider.'; };
    el.closest('.sheet')._stop = stop;
    draw();
  },

  eco(el) {
    const X = [
      ['The refund window shrank from 30 to 14 days, and requests must now be written.', true, 'Passed: every number and quote matches the source paragraphs.'],
      ['The refund window shrank from 30 to 10 days.', false, 'Flagged: “10” doesn’t appear in either version. Hidden from the user.'],
      ['Refunds now need a manager’s approval.', false, 'Flagged: no paragraph in either version says this. Hidden from the user.']
    ];
    el.innerHTML = `<h4><span>live demo · grounding check</span><span class="note">sample policy</span></h4>
      <div class="diff"><div><span class="note">v1 · ¶4</span><br>Refunds are issued within <del>30</del> days of a request.</div><div><span class="note">v2 · ¶4</span><br>Refunds are issued within <ins>14</ins> days of a <ins>written</ins> request.</div></div>
      <p class="note">AI explanation to check:</p><p data-x style="font-weight:600;margin:4px 0 10px"></p>
      <div class="row"><button class="btn" type="button" data-c>Run the check</button><button class="btn alt" type="button" data-n>Try another explanation</button></div>
      <div class="verdict" data-v hidden></div>`;
    let i = 0;
    const show = () => { $('[data-x]', el).textContent = '“' + X[i][0] + '”'; $('[data-v]', el).hidden = true; };
    $('[data-c]', el).onclick = () => { const v = $('[data-v]', el); v.hidden = false; v.className = 'verdict ' + (X[i][1] ? 'ok' : 'bad'); v.textContent = X[i][2]; };
    $('[data-n]', el).onclick = () => { i = (i + 1) % X.length; show(); };
    show();
  },

  db(el) {
    const N = ['PostgreSQL','MongoDB','Hive','Pig'], G = ['A','A-','B+','B','O'];
    let st = N.map(() => ({v:'B+', s:100})), log = ['seq 100 · SET grade:S101 = B+ · all systems'];
    el.innerHTML = `<h4><span>live demo · break it, then fix it</span><span class="note">key: grade:S101</span></h4>
      <div class="nodes"></div>
      <div class="row"><button class="btn" type="button" data-w>Send conflicting writes</button><button class="btn y" type="button" data-r>Replay the oplog</button></div>
      <div class="oplog" aria-live="polite"></div>`;
    const draw = (cls = '') => {
      $('.nodes', el).innerHTML = st.map((x, i) => `<div class="node ${cls}">${N[i]}<b>${x.v}</b><small>seq ${x.s}</small></div>`).join('');
      $('.oplog', el).innerHTML = log.slice(-6).map(esc).join('<br>');
    };
    $('[data-w]', el).onclick = () => {
      const seqs = [101, 102, 103, 104].sort(() => Math.random() - .5);
      st = N.map((_, i) => ({v:G[Math.floor(Math.random() * G.length)], s:seqs[i]}));
      st.forEach((x, i) => log.push(`seq ${x.s} · SET grade:S101 = ${x.v} · on ${N[i]}`));
      draw('conf');
    };
    $('[data-r]', el).onclick = () => {
      const win = st.reduce((a, b) => b.s > a.s ? b : a);
      st = st.map(() => ({...win}));
      log.push(`replayed oplog → highest seq ${win.s} wins → all four read ${win.v}`);
      draw('sync');
    };
    draw();
  },

  mutex(el) {
    el.innerHTML = `<h4><span>live demo · 6 students, 3 seats</span><span class="note">simulated threads</span></h4>
      <div class="row"><span>Seats left in OS-301:</span><span class="seats" data-seat>3</span></div>
      <label class="toggle"><input type="checkbox" checked data-m> Protect the seat count with a mutex</label>
      <div class="threads">${[1,2,3,4,5,6].map(i => `<span class="thread">T${i}</span>`).join('')}</div>
      <div class="row"><button class="btn" type="button" data-go>Spawn 6 clients</button></div>
      <p class="note" data-out style="margin-top:10px" aria-live="polite">Each thread tries to enroll at the same moment.</p>`;
    const th = $$('.thread', el), seat = $('[data-seat]', el), out = $('[data-out]', el);
    let rid = 0;
    $('[data-go]', el).onclick = async () => {
      const id = ++rid, lock = $('[data-m]', el).checked; let seats = 3, enrolled = 0;
      th.forEach(t => t.className = 'thread'); seat.textContent = seats;
      if (lock) {
        for (const t of th) {
          if (id !== rid) return;
          t.classList.add('lock'); out.textContent = `${t.textContent} holds the lock…`;
          await wait(still ? 0 : 380); if (id !== rid) return;
          t.classList.remove('lock');
          if (seats > 0) { seats--; enrolled++; t.classList.add('ok'); } else t.classList.add('full');
          seat.textContent = seats;
        }
        out.textContent = `Done: ${enrolled} enrolled, 3 turned away, 0 seats left. Exactly right.`;
      } else {
        out.textContent = 'All six threads read “3 seats left” at once…';
        await wait(still ? 0 : 700); if (id !== rid) return;
        th.forEach(t => t.classList.add('bug'));
        seat.textContent = '-3';
        out.textContent = 'Race condition: 6 students enrolled in 3 seats. That’s why the real server uses mutexes.';
      }
    };
  }
};

/* ---- skill network ---- */
const NET = {
  layers:[
    [{id:'py',l:'Python'},{id:'ts',l:'TypeScript'},{id:'js',l:'JavaScript'},{id:'sql',l:'SQL'},{id:'c',l:'C'}],
    [{id:'next',l:'Next.js'},{id:'fast',l:'FastAPI'},{id:'gql',l:'GraphQL'},{id:'pg',l:'PostgreSQL'},{id:'mongo',l:'MongoDB'},{id:'llm',l:'LLM APIs'},{id:'torch',l:'PyTorch'},{id:'pth',l:'Pthreads'}],
    [{id:'o-agent',l:'Agent builder',p:'agent'},{id:'o-echo',l:'Echoscript',p:'echo'},{id:'o-eco',l:'EcoTrack AI',p:'eco'},{id:'o-db',l:'Consistency system',p:'db'},{id:'o-course',l:'Course server',p:'course'},{id:'o-res',l:'Research',p:'research'},{id:'o-slip',l:'SlipPINN',p:'slip'}]
  ],
  e:[['py','fast'],['ts','next'],['js','next'],['ts','gql'],['sql','pg'],['py','mongo'],['py','llm'],['ts','llm'],['py','torch'],['c','pth'],
     ['next','o-agent'],['gql','o-agent'],['pg','o-agent'],['llm','o-agent'],['next','o-echo'],['pg','o-echo'],['llm','o-echo'],['next','o-eco'],['fast','o-eco'],['llm','o-eco'],
     ['pg','o-db'],['mongo','o-db'],['pth','o-course'],['llm','o-res'],['torch','o-slip']]
};
function netInit(w) {
  const net = $('#net', w), svg = $('#edges', w), info = $('#ninfo', w);
  const nodes = Object.fromEntries($$('.nn', w).map(b => [b.dataset.n, b]));
  const label = id => nodes[id].textContent;
  const draw = () => {
    const r = net.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    svg.innerHTML = NET.e.map(([a, b]) => {
      const A = nodes[a].getBoundingClientRect(), B = nodes[b].getBoundingClientRect();
      const x1 = A.right - r.left, y1 = A.top + A.height / 2 - r.top, x2 = B.left - r.left, y2 = B.top + B.height / 2 - r.top, mx = (x1 + x2) / 2;
      return `<path data-e="${a}|${b}" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/>`;
    }).join('');
  };
  const ro = new ResizeObserver(draw); ro.observe(net);
  const prevW = w._stop; w._stop = () => { ro.disconnect(); prevW && prevW(); };
  const reach = id => {
    const on = new Set([id]), es = new Set();
    const walk = (cur, dir) => NET.e.forEach(([a, b]) => {
      if (dir > 0 && a === cur && !on.has(b)) { on.add(b); es.add(a + '|' + b); walk(b, 1); }
      else if (dir > 0 && a === cur) es.add(a + '|' + b);
      if (dir < 0 && b === cur && !on.has(a)) { on.add(a); es.add(a + '|' + b); walk(a, -1); }
      else if (dir < 0 && b === cur) es.add(a + '|' + b);
    });
    walk(id, 1); walk(id, -1);
    return {on, es};
  };
  const clear = () => { Object.values(nodes).forEach(n => n.classList.remove('hot', 'sel')); $$('path', svg).forEach(p => p.classList.remove('hot')); };
  Object.entries(nodes).forEach(([id, b]) => b.onclick = () => {
    clear();
    const {on, es} = reach(id);
    on.forEach(n => nodes[n].classList.add(n === id ? 'sel' : 'hot'));
    $$('path', svg).forEach(p => p.classList.toggle('hot', es.has(p.dataset.e)));
    const rel = [...on].filter(n => n !== id).map(label);
    const out = NET.layers[2].find(n => n.id === id);
    info.innerHTML = `<strong>${esc(label(id))}</strong> connects to ${esc(rel.join(', ')) || 'nothing yet'}.` +
      (out ? ` <button class="chip" type="button" style="margin-left:6px" data-go="${out.p === 'research' ? 'research' : 'p-' + out.p}">Open it →</button>` : '');
    const go = $('[data-go]', info); if (go) go.onclick = () => openWin(go.dataset.go);
  });
  $('#fwd', w).onclick = async () => {
    clear(); info.textContent = 'Forward pass: languages → tools → things I built.';
    for (let li = 0; li < 3; li++) {
      NET.layers[li].forEach((n, i) => setTimeout(() => { const b = nodes[n.id]; b.classList.remove('fire'); void b.offsetWidth; b.classList.add('fire', 'hot'); }, still ? 0 : i * 70));
      if (li < 2) { const ids = new Set(NET.layers[li].map(n => n.id)); $$('path', svg).forEach(p => { if (ids.has(p.dataset.e.split('|')[0])) p.classList.add('hot'); }); }
      await wait(still ? 0 : 650);
    }
    info.textContent = 'Output: 5 shipped projects, a research study and a physics-informed network. Tap any node to see why.';
  };
}

/* ---- training log ---- */
function logInit(w) {
  const chart = $('#chart', w), n = MILES.length;
  const pts = MILES.map((m, i) => ({x: .05 + .9 * i / (n - 1), y: .12 + .7 * Math.exp(-i * .33) + .05 * Math.sin(i * 2.1)}));
  const P2 = pts.map(p => [p.x * 1000, (1 - p.y) * 300]);
  let d = `M${P2[0][0]},${P2[0][1]}`;
  for (let i = 1; i < P2.length; i++) { const [x0, y0] = P2[i - 1], [x1, y1] = P2[i], mx = (x0 + x1) / 2; d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`; }
  $('#curve', w).setAttribute('d', d);
  $('#area', w).setAttribute('d', d + ` L${P2[n - 1][0]},300 L${P2[0][0]},300 Z`);
  chart.insertAdjacentHTML('beforeend', pts.map((p, i) => `<button type="button" class="pt ${MILES[i].future ? 'future' : ''}" style="left:${p.x * 100}%;top:${(1 - p.y) * 100}%" aria-label="${esc(MILES[i].ep + ': ' + MILES[i].t)}" data-i="${i}"></button>`).join(''));
  const scrub = $('#scrub', w), card = $('#mile', w);
  const pick = i => {
    scrub.value = i;
    $$('.pt', w).forEach((b, j) => b.classList.toggle('on', j === i));
    const m = MILES[i];
    card.innerHTML = `<div class="mile"><span class="ep">epoch ${String(i + 1).padStart(2, '0')}<br>${esc(m.ep)}</span><div><h3>${esc(m.t)}</h3><p>${esc(m.d)}</p>${m.open ? `<button class="chip" type="button" style="margin-top:10px" data-go="${m.open}">Open →</button>` : ''}</div></div>`;
    const go = $('[data-go]', card); if (go) go.onclick = () => openWin(go.dataset.go);
  };
  $$('.pt', w).forEach(b => b.onclick = () => pick(+b.dataset.i));
  scrub.oninput = () => pick(+scrub.value);
  pick(n - 2);
}

/* ---- terminal ---- */
function termInit(w) {
  const out = $('#tout', w), inp = $('#tin', w), hist = []; let hi = 0;
  const print = h => { out.insertAdjacentHTML('beforeend', `<div>${h}</div>`); out.scrollTop = out.scrollHeight; };
  const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); return true; } catch { return false; } };
  const CMDS = {
    help:() => print(`<span class="g">commands</span>\nwhoami · hire · email · linkedin · github · write · projects · open &lt;app&gt; · clear\n<span class="c">try:</span> sudo hire-tejaswi`),
    whoami:() => print('Gundupalli Tejaswi Reddy. Final-year Computer Science (AI/ML) undergrad in Bengaluru.\nDeveloper, problem solver, creative thinker.'),
    hire:() => print('<span class="g">status:</span> open to AI/ML and software roles, internships and full-time.\n<span class="g">available:</span> graduating June 2027 (expected).\nRun <span class="c">email</span> or <span class="c">write</span> to get in touch.'),
    email:async () => { const ok = await copy(); print(`<a href="mailto:${EMAIL}">${EMAIL}</a>${ok ? '  <span class="g">✓ copied to your clipboard</span>' : ''}`); },
    linkedin:() => print(link(LI, 'linkedin.com/in/tejaswireddy-gundupalli')),
    github:() => print(link(GHU, 'github.com/teju3805')),
    projects:() => print(P.map(p => `<span class="c">${esc(p.file)}</span>  ${esc(p.name)}`).join('\n') + '\nType <span class="c">open projects</span> to browse them.'),
    write:() => {
      print(`<div class="compose"><input placeholder="Your name" aria-label="Your name" data-n><textarea rows="3" placeholder="Your message" aria-label="Your message" data-b></textarea><div class="row"><a class="btn" data-send href="mailto:${EMAIL}">Open in my mail app</a><button class="btn y" type="button" data-cp>Copy message</button></div><span class="note" style="color:#cfc8e8">Sends to ${EMAIL}. If no mail app opens, copy the message and paste it into your email.</span></div>`);
      const box = out.lastElementChild, nm = $('[data-n]', box), bd = $('[data-b]', box), a = $('[data-send]', box);
      const upd = () => { a.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from your portfolio' + (nm.value ? ' — ' + nm.value : ''))}&body=${encodeURIComponent(bd.value)}`; };
      nm.oninput = bd.oninput = upd;
      $('[data-cp]', box).onclick = async e => { try { await navigator.clipboard.writeText(`To: ${EMAIL}\n\n${bd.value}\n\n${nm.value}`); e.target.textContent = 'Copied!'; } catch { e.target.textContent = 'Copy blocked'; } };
      nm.focus();
    },
    clear:() => { out.innerHTML = ''; },
    open:arg => { const k = Object.keys(APPS).find(k => k === arg || APPS[k].nav.toLowerCase().startsWith(arg) || APPS[k].label.startsWith(arg)); if (k) { print(`opening ${esc(APPS[k].label)}…`); openWin(k); } else print(`<span class="c">no app called “${esc(arg)}”</span>. Try: about, projects, skills, journey, research.`); },
    sudo:arg => { if (arg === 'hire-tejaswi') { print('<span class="g">[sudo] permission granted ✓</span>\nExcellent decision. Here’s how to reach me:'); CMDS.email(); CMDS.linkedin(); } else print('<span class="c">sudo: try “sudo hire-tejaswi”</span>'); }
  };
  const run = raw => {
    const line = raw.trim(); if (!line) return;
    hist.push(line); hi = hist.length;
    print(`<span class="c">tejaswi@os:~$</span> ${esc(line)}`);
    const [c, ...rest] = line.toLowerCase().split(/\s+/);
    (CMDS[c] || (() => print(`command not found: ${esc(c)}. Type <span class="c">help</span>.`)))(rest.join(' '));
  };
  $('#tform', w).onsubmit = e => { e.preventDefault(); run(inp.value); inp.value = ''; };
  inp.onkeydown = e => {
    if (e.key === 'ArrowUp' && hi > 0) { hi--; inp.value = hist[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; e.preventDefault(); }
  };
  $$('[data-cmd]', w).forEach(b => b.onclick = () => run(b.dataset.cmd));
  print('<span class="g">contact.sh</span> · ready. Type <span class="c">help</span> or tap a command below.');
  CMDS.hire();
}


/* ================= the character ================= */
const G = window.gsap;
function avatarSVG(id) {
  return `<svg viewBox="0 0 400 440" class="av" id="${id}" role="img" aria-label="Illustrated Tejaswi wearing pink headphones, sitting behind a laptop">
  <defs>
    <linearGradient id="${id}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CF946F"/><stop offset="1" stop-color="#BE8160"/></linearGradient>
    <linearGradient id="${id}hp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F9D3DF"/><stop offset="1" stop-color="#EFA3BC"/></linearGradient>
    <linearGradient id="${id}lp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6EAF2"/><stop offset="1" stop-color="#CDD3E0"/></linearGradient>
  </defs>
  <g class="hairback"><path d="M118 168C104 70 296 70 282 168L300 352C302 372 98 372 100 352Z" fill="#2A1E1B"/></g>
  <g class="bodyg">
    <path d="M70 440C76 360 132 326 200 326S324 360 330 440Z" fill="#2E3A5C"/>
    <path d="M168 330L200 404L232 330Z" fill="#fff"/>
    <path d="M168 330L186 372L200 340ZM232 330L214 372L200 340Z" fill="#F4F6FB" stroke="#263055" stroke-width="2" stroke-linejoin="round"/>
    <path d="M150 336L184 410M250 336L216 410" stroke="#22304F" stroke-width="5" stroke-linecap="round"/>
    <circle cx="200" cy="372" r="4" fill="#E5B85C" stroke="#263055" stroke-width="1.5"/>
    <rect x="180" y="262" width="40" height="78" rx="18" fill="url(#${id}sk)"/>
    <path d="M180 300Q200 318 220 300V286Q200 304 180 286Z" fill="#A86F52" opacity=".45"/>
  </g>
  <g class="head">
    <path d="M140 196Q130 140 150 160Q142 300 148 340L120 345Q124 260 140 196Z" fill="#2A1E1B"/>
    <path d="M260 196Q270 140 250 160Q258 300 252 340L280 345Q276 260 260 196Z" fill="#2A1E1B"/>
    <ellipse cx="200" cy="192" rx="72" ry="84" fill="url(#${id}sk)"/>
    <path d="M128 182C124 106 168 96 200 98C232 96 276 106 272 182C262 146 240 126 206 120L200 110L194 120C160 126 138 146 128 182Z" fill="#2A1E1B"/>
    <path d="M150 118C170 104 190 102 196 104" stroke="#4A3934" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    <g class="brows"><path d="M156 168Q172 158 188 166" stroke="#2A1E1B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M212 166Q228 158 244 168" stroke="#2A1E1B" stroke-width="5" fill="none" stroke-linecap="round"/></g>
    <g class="eye eyeL"><ellipse cx="172" cy="196" rx="14" ry="16" fill="#fff"/><g class="pupil"><circle cx="172" cy="198" r="10" fill="#4A2E22"/><circle cx="172" cy="198" r="5.5" fill="#1C120E"/><circle cx="176" cy="193" r="3.4" fill="#fff"/><circle cx="168" cy="203" r="1.6" fill="#fff"/></g><path d="M157 190Q172 176 188 190" stroke="#1C120E" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g class="eye eyeR"><ellipse cx="228" cy="196" rx="14" ry="16" fill="#fff"/><g class="pupil"><circle cx="228" cy="198" r="10" fill="#4A2E22"/><circle cx="228" cy="198" r="5.5" fill="#1C120E"/><circle cx="232" cy="193" r="3.4" fill="#fff"/><circle cx="224" cy="203" r="1.6" fill="#fff"/></g><path d="M212 190Q228 176 243 190" stroke="#1C120E" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <path class="wink" d="M213 198Q228 188 243 198" stroke="#1C120E" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>
    <circle cx="200" cy="172" r="2.8" fill="#B02A3C"/>
    <path d="M198 206Q194 220 200 222" stroke="#9E6549" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="160" cy="222" rx="11" ry="6" fill="#EC8FA6" opacity=".45"/><ellipse cx="240" cy="222" rx="11" ry="6" fill="#EC8FA6" opacity=".45"/>
    <path class="mouth" d="M184 236Q200 250 216 236Q200 244 184 236Z" fill="#B9485E" stroke="#8F3346" stroke-width="2" stroke-linejoin="round"/>
    <path d="M124 196C116 86 284 86 276 196" fill="none" stroke="#263055" stroke-width="18" stroke-linecap="round"/>
    <path d="M124 196C116 86 284 86 276 196" fill="none" stroke="url(#${id}hp)" stroke-width="12" stroke-linecap="round"/>
    <g class="cupL"><rect x="104" y="176" width="32" height="58" rx="15" fill="url(#${id}hp)" stroke="#263055" stroke-width="3"/><rect x="113" y="188" width="14" height="34" rx="7" fill="#fff" opacity=".6"/></g>
    <g class="cupR"><rect x="264" y="176" width="32" height="58" rx="15" fill="url(#${id}hp)" stroke="#263055" stroke-width="3"/><rect x="273" y="188" width="14" height="34" rx="7" fill="#fff" opacity=".6"/></g>
  </g>
  <g class="laptop">
    <rect x="96" y="332" width="208" height="112" rx="14" fill="url(#${id}lp)" stroke="#263055" stroke-width="3"/>
    <path class="heart" d="M200 398C186 388 178 380 178 371a10 10 0 0 1 22-4 10 10 0 0 1 22 4c0 9-8 17-22 27Z" fill="#F4A9C0" stroke="#263055" stroke-width="2.5"/>
    <rect x="118" y="350" width="34" height="18" rx="9" fill="#C5DCC2" stroke="#263055" stroke-width="2"/><text x="135" y="363" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" font-weight="700" fill="#263055">AI</text>
    <circle cx="272" cy="360" r="11" fill="#FBE7A6" stroke="#263055" stroke-width="2"/><path d="M267 360l3 3 6-6" stroke="#263055" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <rect class="glow" x="96" y="332" width="208" height="112" rx="14" fill="#F6CAD8" opacity="0"/>
  </g>
</svg>`;
}
$('#avatarBox').innerHTML = avatarSVG('av1');
$('#mini').insertAdjacentHTML('afterbegin', avatarSVG('av2'));

const AVS = $$('.av');
const parts = sel => AVS.map(a => $(sel, a));
const heads = parts('.head'), backs = parts('.hairback'), pupils = AVS.flatMap(a => $$('.pupil', a)), brows = parts('.brows'), eyes = AVS.flatMap(a => $$('.eye', a)), winks = parts('.wink'), eyeRs = parts('.eyeR'), glows = parts('.glow'), hearts = parts('.heart'), cups = AVS.flatMap(a => [$('.cupL', a), $('.cupR', a)]);
const bub = $('#bubble'), mbub = $('#mbub');
let tx = 0, ty = 0;
function setLook(nx, ny) {
  nx = Math.max(-1, Math.min(1, nx)); ny = Math.max(-1, Math.min(1, ny));
  if (G && !still) {
    G.to(heads, {rotation:nx * 7, x:nx * 9, y:ny * 6, svgOrigin:'200 300', duration:.6, ease:'power3.out', overwrite:'auto'});
    G.to(backs, {x:nx * 4, y:ny * 3, duration:.8, ease:'power3.out', overwrite:'auto'});
    G.to(pupils, {x:nx * 3.6, y:ny * 3, duration:.35, ease:'power2.out', overwrite:'auto'});
    G.to(brows, {y:ny < -.3 ? -4 : 0, duration:.4, overwrite:'auto'});
  }
}
let idleT = 0, lastMove = Date.now();
addEventListener('pointermove', e => {
  const r = $('#avatarBox').getBoundingClientRect();
  const visible = r.bottom > 0 && r.top < innerHeight;
  const ref = visible ? r : $('#mini').getBoundingClientRect();
  const cxp = ref.left + ref.width / 2, cyp = ref.top + ref.height * .42;
  setLook((e.clientX - cxp) / (innerWidth * .45), (e.clientY - cyp) / (innerHeight * .5));
  lastMove = Date.now(); clearTimeout(idleT); idleT = setTimeout(idle, 6000);
}, {passive:true});

function blink() {
  if (G && !still) G.to(eyes, {scaleY:.1, svgOrigin:'200 196', duration:.07, yoyo:true, repeat:1, ease:'power1.inOut'});
}
(function loop() { blink(); setTimeout(loop, 2600 + Math.random() * 3000); })();

function wink() {
  if (!G || still) return;
  G.timeline().to(eyeRs, {opacity:0, duration:.05}).to(winks, {opacity:1, duration:.05}, '<').to({}, {duration:.45}).to(winks, {opacity:0, duration:.05}).to(eyeRs, {opacity:1, duration:.05}, '<');
}
function notes(box) {
  if (still) return;
  const host = box || $('#avatarBox');
  for (let i = 0; i < 3; i++) {
    const n = document.createElement('span'); n.className = 'note2'; n.textContent = ['♪', '♫', '♪'][i];
    n.style.left = (i % 2 ? 78 : 18) + '%'; n.style.top = '34%';
    host.append(n);
    if (G) G.fromTo(n, {y:0, opacity:0, rotate:0}, {y:-90 - i * 20, x:(i % 2 ? 30 : -30), opacity:1, rotate:(i % 2 ? 20 : -20), duration:1.8, delay:i * .25, ease:'power1.out', onComplete:() => n.remove()});
    else setTimeout(() => n.remove(), 1500);
  }
  if (G) G.fromTo(cups, {scale:1}, {scale:1.08, svgOrigin:'200 205', duration:.2, yoyo:true, repeat:5});
}
const IDLE = ['humming to lo-fi while you think…', 'psst, the projects have live demos', 'still there? say hi at the bottom', 'I’m open to AI/ML and software roles!'];
let ii = 0;
function speak(t, el = bub, ms = 3600) {
  el.textContent = t; el.hidden = false;
  if (G && !still) G.fromTo(el, {scale:.6, opacity:0, y:10}, {scale:1, opacity:1, y:0, duration:.4, ease:'back.out(2.2)'});
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, ms);
}
function idle() {
  wink(); notes(miniOn ? $('#mini') : null);
  speak(IDLE[ii++ % IDLE.length], miniOn ? mbub : bub);
  idleT = setTimeout(idle, 14000);
}
idleT = setTimeout(idle, 7000);

const FACTS = ['Hi! I’m Tejaswi, final-year CS (AI/ML) at Alliance University.', 'I build AI apps that check their own answers for made-up numbers.', 'Right now I’m researching how LLMs act when they know they’re being tested.', 'CGPA 8.31, graduating June 2027.', 'Open to AI/ML and software roles, internships and full-time!'];
let fi = 0;
function poke(el, b) {
  wink();
  if (G && !still) G.fromTo(heads, {rotation:0}, {keyframes:[{rotation:-8, y:-10, duration:.15}, {rotation:0, y:0, duration:.6, ease:'elastic.out(1.1,.4)'}], svgOrigin:'200 300'});
  speak(FACTS[fi++ % FACTS.length], b);
  if (G && !still) G.fromTo(hearts, {scale:1}, {scale:1.25, svgOrigin:'200 385', duration:.18, yoyo:true, repeat:3});
}
$('#avatarBox').addEventListener('click', () => poke($('#avatarBox'), bub));
$('#mini').addEventListener('click', () => poke($('#mini'), mbub));

/* the character reacts to project cards */
function typing(on) { if (G && !still) G.to(glows, {opacity:on ? .35 : 0, duration:.3}); }

/* mini character follows you down the page and comments on each section */
let miniOn = false;
const mini = $('#mini');
new IntersectionObserver(([en]) => {
  miniOn = !en.isIntersecting;
  mini.classList.toggle('on', miniOn);
  if (!miniOn) mbub.hidden = true;
}, {threshold:.15}).observe($('#avatarBox'));
const SAY = {about:'That’s me! Ask me anything in the box.', work:'Hover a project and I’ll type. Click for the live demo.', skills:'Tap a node, or run a forward pass.', journey:'Drag the slider, watch the loss go down.', lab:'My current research. Tap a stage.', contact:'Type “help” in the terminal. Or just email me!'};
const seen = new Set();
const so = new IntersectionObserver(ens => ens.forEach(en => {
  if (en.isIntersecting && miniOn && !seen.has(en.target.id)) { seen.add(en.target.id); speak(SAY[en.target.id], mbub, 3400); notes($('#mini')); }
}), {threshold:.35});
Object.keys(SAY).forEach(k => { const s = document.getElementById(k); if (s) so.observe(s); });

/* ================= sections ================= */
$('#aboutBody').innerHTML = BODY.about(); INIT.about($('#aboutBody'));
$('#skillsBody').innerHTML = BODY.skills(); INIT.skills($('#skillsBody'));
$('#logBody').innerHTML = BODY.log(); INIT.log($('#logBody'));
$('#labBody').innerHTML = BODY.research(); INIT.research($('#labBody'));
$('#termBody').innerHTML = BODY.contact(); INIT.contact($('#termBody'));
const TINT = ['#E6ECF8', '#FBE9EF', '#E9F1E6', '#FDF5DA', '#EFE8F8'];
$('#cards').innerHTML = P.filter(p => !p.small).map((p, i) => `<button class="pcard" type="button" data-open="p-${p.id}" style="--t:${TINT[i % TINT.length]}">
  <span class="pd">${esc(p.date)}</span><h3>${esc(p.name)}</h3><p>${esc(p.lede)}</p>
  <span class="tags">${p.stack.slice(0, 4).map(s => `<span>${esc(s)}</span>`).join('')}</span><span class="go">Open the live demo →</span></button>`).join('');
$('#also').innerHTML = '<strong>Also built:</strong>' + P.filter(p => p.small).map(p => `<button class="chip" type="button" data-open="p-${p.id}">${esc(p.name)}</button>`).join('');
$$('.pcard').forEach(c => {
  c.addEventListener('pointerenter', () => typing(true));
  c.addEventListener('pointerleave', () => typing(false));
  if (G && !still && matchMedia('(hover: hover)').matches) {
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); G.to(c, {rotateY:((e.clientX - r.left) / r.width - .5) * 10, rotateX:-((e.clientY - r.top) / r.height - .5) * 8, transformPerspective:800, duration:.4}); });
    c.addEventListener('pointerleave', () => G.to(c, {rotateY:0, rotateX:0, duration:.6, ease:'elastic.out(1,.5)'}));
  }
});

/* ================= project sheet ================= */
const scrim = $('#scrim'), sheet = $('#sheet'), sbody = $('#sbody'), stitle = $('#stitle');
let lastFocus = null;
function openPanel(key) {
  if (!key.startsWith('p-')) { const s = {about:'about', projects:'work', skills:'skills', log:'journey', research:'lab', contact:'contact'}[key]; if (s) { closePanel(); go('#' + s); } return; }
  const p = PX[key.slice(2)]; if (!p) return;
  if (sheet._stop) { sheet._stop(); sheet._stop = null; }
  const was = !sheet.hidden; if (!was) lastFocus = document.activeElement;
  stitle.textContent = p.name;
  sbody.innerHTML = `<div class="pad">${projHTML(p)}</div>`;
  p.demo && DEMO[p.demo]($('.demo', sbody));
  scrim.hidden = sheet.hidden = false; document.body.classList.add('locked');
  if (lenis) lenis.stop();
  if (!was && G && !still) { G.fromTo(scrim, {opacity:0}, {opacity:1, duration:.25}); G.fromTo(sheet, {y:60, scale:.94, opacity:0}, {y:0, scale:1, opacity:1, duration:.5, ease:'back.out(1.5)'}); }
  $('#sclose').focus({preventScroll:true});
}
const openWin = openPanel;
function closePanel() {
  if (sheet.hidden) return;
  if (sheet._stop) { sheet._stop(); sheet._stop = null; }
  const done = () => { sheet.hidden = scrim.hidden = true; sbody.innerHTML = ''; document.body.classList.remove('locked'); if (lenis) lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus({preventScroll:true}); };
  if (G && !still) { G.to(scrim, {opacity:0, duration:.2}); G.to(sheet, {y:40, opacity:0, duration:.22, ease:'power2.in', onComplete:done}); } else done();
}
$('#sclose').onclick = closePanel; scrim.onclick = closePanel;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openPanel(o.dataset.open); return; }
  const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href').length > 1) { e.preventDefault(); go(a.getAttribute('href')); }
});

/* ================= smooth scroll (Lenis) ================= */
let lenis = null;
if (window.Lenis && !still) {
  lenis = new Lenis({lerp:.09, smoothWheel:true});
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
function go(sel) { const t = $(sel); if (!t) return; if (lenis) lenis.scrollTo(t, {offset:-70}); else t.scrollIntoView({behavior:still ? 'auto' : 'smooth'}); }

/* ================= intro ================= */
if (G && !still) {
  const tl = G.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hello2 > *', {y:28, opacity:0, duration:.7, stagger:.08})
    .from('#avatarBox .av', {y:60, opacity:0, scale:.92, duration:.9, ease:'back.out(1.4)'}, .1)
    .from('.side > *', {x:20, opacity:0, duration:.6, stagger:.06}, .3)
    .add(() => { wink(); speak('Hi! Move your cursor, I’ll follow you.', bub, 3800); }, 1.1);
  $$('.big em span').forEach(s => s.addEventListener('pointerenter', () => G.fromTo(s, {y:0}, {keyframes:[{y:-12, rotate:-6, duration:.15}, {y:0, rotate:0, duration:.5, ease:'elastic.out(1.2,.4)'}]})));
} else speak('Hi! Click me for a fact about Tejaswi.', bub, 4000);
}
