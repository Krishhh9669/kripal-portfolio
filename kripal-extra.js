/* ============================================================
   kripal-extra.js  —  Instinct additions, kept in one file so
   they can be re-attached after a page rebuild.

   HOW TO RE-APPLY after index.html is regenerated:
   add this one line just before </body> in index.html:
       <script src="kripal-extra.js" defer></script>
   Everything below then rebuilds itself: Visits on record,
   Recommendations (3 quotes), the extra skills, playable
   Instagram embeds, and the Résumé / Hire me / WhatsApp / Email
   buttons. Safe to run twice; it removes any earlier copy.
   ============================================================ */
(function () {
  "use strict";
  if (window.__KX_DONE) return;
  window.__KX_DONE = true;

  var IG = ["DhQN-s5hKuE","DhVflkxNGIn","DhZHfxPwAL8","DhPCa5jhia_","DhiRHj3ir9c","DhdCirEpsIm","DhkxGmrCFv2","Dhg5vcKQE08","DhmDashhNRa"];
  var EMAIL = "kripalsinghrathore9@gmail.com";
  var PHONE = "919669747184";
  var PDF = "Kripal-Singh-Rathore-Resume.pdf";

  var SKILLS_EXTRA = [
    ["Operations & delivery", ["SaaS","Business process automation","CRM lead sync & classification","Web data scraping"]],
    ["Tech", ["Google Forms","Google Chat automation","Payment gateway integration","GPS & telecalling integration","Biometric attendance integration","Generative AI","Microsoft Excel","Microsoft Office"]],
    ["Design & edit", ["Adobe Premiere Pro"]]
  ];

  var CSS = [
    ".kx-sec{padding:64px 0;position:relative}",
    ".kx-wrap{max-width:1120px;margin:0 auto;padding:0 22px}",
    ".kx-num{font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:var(--amber,#f5a623);font-weight:700;margin:0 0 10px}",
    ".kx-h2{font-size:clamp(1.6rem,3.4vw,2.5rem);line-height:1.15;margin:0 0 12px;color:var(--ink,#f7ead9)}",
    ".kx-h2 em{font-style:italic;color:var(--gold,#ffc95e)}",
    ".kx-lede{margin:0 0 28px;color:var(--muted,#c9ab8d);max-width:60ch}",
    ".kx-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}",
    ".kx-card{background:var(--panel,#1a0f0a);border:1px solid var(--line,rgba(245,166,35,.22));border-radius:16px;padding:20px 20px 18px}",
    ".kx-card h3{margin:0 0 8px;font-size:1.02rem;color:var(--ink,#f7ead9)}",
    ".kx-card p{margin:0;font-size:.92rem;line-height:1.55;color:var(--muted,#c9ab8d)}",
    ".kx-quote blockquote{margin:0 0 14px;font-size:.98rem;line-height:1.6;color:var(--ink,#f7ead9);white-space:pre-line}",
    ".kx-quote figcaption b{display:block;color:var(--gold,#ffc95e);font-size:.95rem}",
    ".kx-quote figcaption span{display:block;font-size:.8rem;color:var(--faint,#9a7c62);margin-top:3px}",
    ".kx-chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 18px}",
    ".kx-chip{font-size:.8rem;padding:7px 12px;border-radius:999px;border:1px solid var(--line,rgba(245,166,35,.22));color:var(--ink,#f7ead9);background:rgba(245,166,35,.07)}",
    ".kx-groupname{font-size:.74rem;letter-spacing:.18em;text-transform:uppercase;color:var(--faint,#9a7c62);margin:0 0 4px}",
    ".kx-ig-grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}",
    ".kx-ig{background:var(--panel,#1a0f0a);border:1px solid var(--line,rgba(245,166,35,.22));border-radius:16px;overflow:hidden;display:flex;flex-direction:column}",
    ".kx-ig iframe{width:100%;height:430px;border:0;background:#000;display:block}",
    ".kx-ig a{display:block;padding:11px 14px;font-size:.84rem;color:var(--gold,#ffc95e);text-decoration:none;border-top:1px solid var(--line2,rgba(247,234,217,.1))}",
    ".kx-ig a:hover{background:rgba(245,166,35,.08)}",
    ".kx-cta{position:fixed;right:18px;bottom:max(20px,env(safe-area-inset-bottom,0px));z-index:80;display:flex;flex-direction:column;gap:8px;align-items:flex-end}",
    ".kx-btn{display:inline-flex;align-items:center;gap:7px;border:0;cursor:pointer;font:inherit;font-weight:700;font-size:.86rem;padding:12px 18px;border-radius:999px;background:var(--amber,#f5a623);color:#1a0f0a;text-decoration:none;box-shadow:0 12px 26px rgba(0,0,0,.35);transition:transform .18s,box-shadow .18s}",
    ".kx-btn:hover{transform:translateY(-2px);box-shadow:0 16px 32px rgba(0,0,0,.45)}",
    ".kx-btn.kx-alt{background:var(--panel2,#22130c);color:var(--ink,#f7ead9);border:1px solid var(--line,rgba(245,166,35,.22))}",
    "@media(max-width:720px){.kx-cta{right:12px;bottom:max(14px,env(safe-area-inset-bottom,0px))}.kx-btn{padding:11px 15px;font-size:.8rem}.kx-ig iframe{height:380px}}",
    "@media print{.kx-cta{display:none}}"
  ].join("\n");

  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  function $(s) { return document.querySelector(s); }

  function style() {
    if ($("#kx-style")) return;
    var s = document.createElement("style");
    s.id = "kx-style";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* 1. Visits on record — after the "What I Do" section */
  function visits() {
    if ($("#kx-visits")) return;
    var host = $("#do") || $("#highlights");
    if (!host) return;
    var sec = el('<section class="kx-sec" id="kx-visits"><div class="kx-wrap">' +
      '<p class="kx-num">Visits on record</p>' +
      '<h2 class="kx-h2">Days spent <em>on site</em></h2>' +
      '<p class="kx-lede">Three schools and hospitals where the software was set up with the people who use it.</p>' +
      '<div class="kx-grid">' +
      '<article class="kx-card"><h3>Vidya Bhawan School, Ujjain</h3><p>An eSchoolApp ERP training session on site: going through the features with the staff, from day-to-day school operations to communication and the wider academic workflow.</p></article>' +
      '<article class="kx-card"><h3>Virgin Mary Higher Secondary School, Ujjain</h3><p>Live GPS tracking added to the school buses, so parents and the school office can see every route as it runs.</p></article>' +
      '<article class="kx-card"><h3>Sanjeevni Hospital, Ujjain</h3><p>Shramdoot staff-management onboarding: attendance, shifts and who is on the floor, set up with the team on a working day.</p></article>' +
      '</div></div></section>');
    host.parentNode.insertBefore(sec, host.nextSibling);
  }

  /* 2. Recommendations — three quotes, before Contact */
  function recs() {
    if ($("#kx-recs")) return;
    var contact = $("#contact");
    var sec = el('<section class="kx-sec" id="kx-recs"><div class="kx-wrap">' +
      '<p class="kx-num">Recommendations</p>' +
      '<h2 class="kx-h2">What colleagues <em>say</em></h2>' +
      '<p class="kx-lede">Three recommendations written on my LinkedIn, quoted word for word.</p>' +
      '<div class="kx-grid">' +
      '<figure class="kx-card kx-quote"><blockquote>I had the pleasure of working with Kripal Singh and found him to be a dedicated, professional, and supportive individual. He demonstrates strong commitment to his work, maintains a positive attitude, and approaches responsibilities with sincerity and professionalism. I truly appreciate his collaborative approach and wish him continued success in his career.</blockquote><figcaption><b>Vivek Satpute</b><span>Freelance Software Developer · Node.js, Angular, Python, FastAPI · LinkedIn recommendation, 22 November 2026</span></figcaption></figure>' +
      '<figure class="kx-card kx-quote"><blockquote>I would like to recommend him as he is very supportive, cooperative, hardworking, and responsible. He always maintains a positive attitude and is willing to help others whenever required. I believe he would be a valuable addition to the team.</blockquote><figcaption><b>Sandeep Silawat</b><span>Sales and administrative executive · LinkedIn recommendation, 22 November 2026</span></figcaption></figure>' +
      '<figure class="kx-card kx-quote"><blockquote>It was a pleasure working with Kripal. He is a supportive, approachable, and knowledgeable professional who brings a positive attitude to his work.\ni really appreciate his way of communicating and handling things. Wishing him all the very best for his future growth and success!</blockquote><figcaption><b>Uday Sharma</b><span>Software Developer · Senior to him, not his manager · LinkedIn recommendation, 9 December 2026</span></figcaption></figure>' +
      '</div></div></section>');
    if (contact) contact.parentNode.insertBefore(sec, contact);
    else document.body.appendChild(sec);
  }

  /* 3. Extra skills, in the page's own skills block */
  function skills() {
    if ($("#kx-skills")) return;
    var host = $("#skills");
    if (!host) return;
    var html = '<div id="kx-skills" style="margin-top:26px">';
    SKILLS_EXTRA.forEach(function (g) {
      html += '<p class="kx-groupname">' + g[0] + '</p><div class="kx-chips">' +
        g[1].map(function (s) { return '<span class="kx-chip">' + s + "</span>"; }).join("") + "</div>";
    });
    html += "</div>";
    host.parentNode.insertBefore(el(html), host.nextSibling);
  }

  /* 4. Instagram: real embeds, each with a link that always works */
  function instagram() {
    if ($("#kx-ig")) return;
    var host = $("#instagram");
    if (!host) return;
    var wrap = host.querySelector(".wrap") || host;
    var grid = '<div class="kx-ig-grid" id="kx-ig">' + IG.map(function (c) {
      return '<div class="kx-ig"><iframe src="https://www.instagram.com/p/' + c + '/embed/" loading="lazy" ' +
        'allowtransparency="true" allowfullscreen scrolling="no" title="Instagram reel"></iframe>' +
        '<a href="https://www.instagram.com/p/' + c + '/" target="_blank" rel="noopener">Open this reel on Instagram</a></div>';
    }).join("") + "</div>";
    var head = wrap.querySelector(".sec-head");
    if (head) head.insertAdjacentElement("afterend", el(grid));
    else wrap.appendChild(el(grid));
  }

  /* 5. Résumé / Hire me / WhatsApp / Email */
  function buttons() {
    var old = $("#resumeBtn");
    if (old) old.style.display = "none";
    if ($("#kx-cta")) return;
    var cta = el('<div class="kx-cta" id="kx-cta">' +
      '<a class="kx-btn" href="' + PDF + '" download="Kripal-Singh-Rathore-Resume.pdf">Résumé ↓</a>' +
      '<a class="kx-btn kx-alt" href="mailto:' + EMAIL + '?subject=Hire%20Kripal%20Singh%20Rathore">Hire me</a>' +
      '<a class="kx-btn kx-alt" href="https://wa.me/' + PHONE + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="kx-btn kx-alt" href="mailto:' + EMAIL + '">Email</a>' +
      "</div>");
    document.body.appendChild(cta);
  }

  function run() {
    style();
    try { visits(); } catch (e) {}
    try { recs(); } catch (e) {}
    try { skills(); } catch (e) {}
    try { instagram(); } catch (e) {}
    try { buttons(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
