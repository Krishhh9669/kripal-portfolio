{
  const P = window.PORTFOLIO;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ok = id => /^[\w-]{11}$/.test(id);

  // Video card that only loads the YouTube player when tapped (fast page).
  const vid = (v, vertical, big) => ok(v.id) ? `
    <div class="vid ${vertical ? "v" : "h"}" data-id="${esc(v.id)}" data-v="${vertical ? 1 : 0}">
      <img loading="lazy" alt="${esc(v.title)}" src="https://i.ytimg.com/vi/${esc(v.id)}/${big ? "maxresdefault" : "hqdefault"}.jpg"
           onerror="if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'}">
      <button class="play" aria-label="Play ${esc(v.title)}"><i>&#9654;</i></button>
    </div>` : "";

  const cap = (t, s) => `<div class="cap"><b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ""}</div>`;

  $("name").textContent = P.name;
  $("role").textContent = P.role;
  $("intro").textContent = P.intro;
  $("loc").textContent = P.location;
  $("hats").innerHTML = (P.hats || []).map(h => `<span>${esc(h)}</span>`).join("");
  $("yr").textContent = new Date().getFullYear();

  const J = P.currentJob;
  if (J) {
    if ($("jobbadge")) $("jobbadge").textContent = `${J.title} at ${J.company}`;
    if ($("locsep")) $("locsep").textContent = " \u00b7 ";
    if ($("jobco")) $("jobco").textContent = J.company;
    if ($("jobrole")) $("jobrole").textContent = `${J.title} \u00b7 ${J.product} \u00b7 since ${J.since}`;
    if ($("jobtext")) $("jobtext").textContent = J.text;
  }

  const R = P.reach;
  if (R && $("reach")) {
    $("reach").hidden = false;
    $("reach-badge").textContent = R.badge || "Still counting";
    $("reach-label").textContent = R.totalLabel || "";
    $("reach-note").textContent = R.note || "";
    $("reach-grid").innerHTML = (R.stats || []).map(s => `<div class="rcell"><small>${esc(s.platform || "")}</small><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
    const el = $("reach-total"), target = Number(R.total) || 0, fmt = n => n.toLocaleString("en-IN");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !target) { el.textContent = fmt(target) + "+"; }
    else {
      const t0 = performance.now(), dur = 2200;
      const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(Math.round(target * e)) + (p === 1 ? "+" : "");
        if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
  }

  const JY = P.journey;
  if (JY) {
    if ($("j-lede")) $("j-lede").textContent = JY.lede;
    if ($("jgrid")) $("jgrid").innerHTML = (JY.stats || []).map(s => `<div class="jcell"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
    if ($("j-note")) $("j-note").textContent = JY.note || "";
  }

  const hero = P.featured[0];
  if (hero) $("hero-media").innerHTML = vid(hero, false, true) + cap(hero.title, hero.channel);

  $("stats").innerHTML = (P.highlights || []).map(h => `<div class="stat"><b class="t">${esc(h.title)}</b><span>${esc(h.text)}</span></div>`).join("");
  $("featured").innerHTML = P.featured.map(v => `<div>${vid(v, false, true)}${cap(v.title, v.note)}</div>`).join("");
  $("shorts").innerHTML = P.shorts.map(v => `<div>${vid(v, true)}${cap(v.title, v.views)}</div>`).join("");
  $("brandgrid").innerHTML = P.brand.map(v => `<div>${vid(v, !!v.vertical)}${cap(v.title, v.note)}</div>`).join("");
  const lv = (P.localVideos || []).filter(v => v.file);
  if (lv.length) {
    $("localwrap").hidden = false;
    $("localgrid").innerHTML = lv.map(v => `<div><div class="vid ${v.vertical ? "v" : "h"} local"><video controls preload="none" playsinline ${v.poster ? `poster="${esc(v.poster)}"` : ""} src="${esc(v.file)}"></video></div>${cap(v.title, v.note)}</div>`).join("");
  }
  $("projectgrid").innerHTML = (P.projects || []).map(p => `<article class="proj"><small>${esc(p.tag)}</small><b>${esc(p.name)}</b><p>${esc(p.text)}</p></article>`).join("");
  $("steps").innerHTML = P.process.map(p => `<li><b>${esc(p.step)}</b><p>${esc(p.text)}</p></li>`).join("");
  $("skills").innerHTML = P.skills.map(g => `<div><h4>${esc(g.group)}</h4><div class="chips">${g.items.map(i => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  // About
  if ($("about-text")) $("about-text").innerHTML = (P.about || []).map(t => `<p>${esc(t)}</p>`).join("");

  // Experience, education, certifications
  const job = e => `<div class="job">
      <small>${esc(e.when)}</small>
      <b>${esc(e.title)}</b>
      ${e.org ? `<span class="org">${esc(e.org)}</span>` : ""}
      ${e.text ? `<p>${esc(e.text)}</p>` : ""}
      ${(e.points || []).length ? `<ul>${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </div>`;
  if ($("exp")) $("exp").innerHTML = (P.experience || []).map(job).join("");
  if ($("edu")) $("edu").innerHTML = (P.education || []).map(job).join("");
  if ($("certs")) $("certs").innerHTML = (P.certifications || []).map(c => `<li><b>${esc(c.name)}</b><span>${esc(c.issuer)} &middot; ${esc(c.when)}</span></li>`).join("");
  $("ach").innerHTML = (P.achievements || []).map(a => `<li>${esc(a)}</li>`).join("");

  // Instagram: Instagram's own embed page in an iframe - the same embed markup
  // Instagram's embed.js produces, but deterministic (no script race, no duplicates).
  const ig = P.instagram || [];
  if ($("iggrid") && ig.length) {
    $("iggrid").innerHTML = ig.map(p => `
      <figure class="ig">
        <div class="ig-clip" style="aspect-ratio:100/${Math.round((p.h || 1.19) * 100)}">
          <iframe class="ig-frame ${p.type === "reel" ? "tall" : "square"}"
                  src="https://www.instagram.com/p/${esc(p.id)}/embed/"
                  title="${esc(p.title)} - Instagram ${p.type === "reel" ? "reel" : "post"} by @${esc(p.account)}"
                  loading="lazy" scrolling="no" frameborder="0" allowtransparency="true"
                  allow="encrypted-media; picture-in-picture; clipboard-write"></iframe>
        </div>
        <figcaption><b>${esc(p.title)}</b><span>${esc(p.type === "reel" ? "Reel" : "Post")} &middot; @${esc(p.account)} &middot; ${esc(p.note)}</span></figcaption>
      </figure>`).join("");
  }

  // Facebook reels: Facebook's video plugin in an iframe, same card style as Instagram.
  const fb = P.facebook || [];
  if ($("fbgrid") && fb.length) {
    $("fbgrid").innerHTML = fb.map(p => `
      <figure class="ig fb">
        <iframe class="fb-frame"
                src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(p.url)}&show_text=false&width=340"
                width="340" height="600" scrolling="no" frameborder="0" allowfullscreen="true"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="${esc(p.title)}"></iframe>
        <figcaption><b>${esc(p.title)}</b><span>Campaign reel for the ${esc(p.page)} page &middot; ${esc(p.when)} &middot; ${esc(p.note)}</span></figcaption>
      </figure>`).join("");
  }

  const c = P.contact, items = [];
  if (c.email) items.push(c.email.startsWith("[") ? `<span>${esc(c.email)}</span>` : `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`);
  if (c.phone) items.push(c.phone.startsWith("[") ? `<span>${esc(c.phone)}</span>` : `<a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a>`);
  if (c.linkedin) items.push(`<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (c.resume) items.push(`<a href="${esc(c.resume)}" target="_blank" rel="noopener">Resume</a>`);
  $("contact-list").innerHTML = items.join("");
  $("links").innerHTML = P.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &#8599;</a>`).join("");

  // Tap to play
  document.addEventListener("click", e => {
    const box = e.target.closest(".vid");
    if (!box || box.querySelector("iframe")) return;
    const id = box.dataset.id;
    box.insertAdjacentHTML("beforeend",
      `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`);
  });

  // Shorts rail arrows
  const rail = $("shorts");
  const step = d => rail.scrollBy({ left: d * rail.clientWidth * 0.8, behavior: "smooth" });
  document.querySelector(".rail-btn.prev").addEventListener("click", () => step(-1));
  document.querySelector(".rail-btn.next").addEventListener("click", () => step(1));
}
