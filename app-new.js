/* ================= content.js (inlined for this build) ================= */
/*
  ============================================================
  ALL PORTFOLIO CONTENT LIVES IN THIS ONE FILE.
  Any person or AI can update the site by editing only this file.
  - Add a video: copy one { ... } line inside the right list and change the id/title.
    The id is the 11-character part of the YouTube link
    (youtube.com/watch?v=THIS_PART  or  youtube.com/shorts/THIS_PART).
  - Add an Instagram post: add a line to "instagram" with the post URL and the
    shortcode (the part of the URL after /p/). It renders as a real embed.
  - Add an achievement: add a line to "achievements".
  Keep facts true. Do not invent numbers, clients or awards.
  ============================================================
*/
window.PORTFOLIO = {
  name: "Kripal Singh Rathore",
  role: "Manager, Multi-Product Operations & Client Success · AI video creator",
  // Shown as chips under the name: the many hats.
  hats: ["AI video creator", "Graphic designer", "Automation builder (Apps Script, Python)", "Multi-product operations", "Marketing & growth"],
  location: "Ujjain, Madhya Pradesh, India",
  // Hero opener. His own words, Dec 30 2026.
  intro:
    "I lead technical support for eSchoolApp, build the automations my support and sales teams use every day, and make the brand's marketing videos and images. I also run social media marketing end to end, from planning to execution.",

  // Long About, mirrored from my LinkedIn. One paragraph per line.
  about: [
    "I manage multi-product operations and client success at MR Softwares in Ujjain, working across revenue generation, sales conversion, client operations and software delivery across multiple EdTech and SaaS products. I connect client needs with hands-on ERP implementation, process automation and coordination across sales, development and support.",
    "My work spans eSchoolApp for school management, SCS for High Court cause lists and case information, Shramdoot for HR and payroll, and WaahApp for WhatsApp marketing and automation. I handle client demos, user training, onboarding and implementation, and stay involved in client relationships, lead generation and sales. That includes escalations, retention and renewals across school and institution accounts. I previously led support operations; since June 2026, my work has included revenue generation and sales conversion, working alongside the support team.",
    "I coordinate with teams and external providers on WhatsApp Business API, payment gateways, SMS, GPS, telecalling and courier integrations. My payment-integration work includes NTT DATA Payment Services, GrayQuest and ICICI Bank. School ERP delivery also includes data migration and hands-on GPS tracker installations.",
    "I automate practical workflows using Python, Selenium, Google Sheets and Apps Script. My projects include demo-kit dispatch and shipment tracking with Google Chat notifications, data-extraction workflows and an OpenCV face-cropping tool. I also handle day-to-day courier operations, including the Delhivery parcel workflow I automated in Sheets with Google Chat alerts.",
    "Beyond implementation, I plan and create content, edit images, manage social media, check websites and work with WordPress. I created and have run eSchoolApp's Instagram and Facebook presence, and created content for SCS. App testing, Google Play listings and deployment are also part of my work.",
    "The story videos on my own channel, Krishhh Tales, are AI-assisted and I say so plainly: I research and write every script and direct every shot, then produce voice, frames, motion and sound with AI tools (Google Flow, Gemini, ElevenLabs) and cut the final edit myself.",
    "My earlier event-operations work covered participant registration, databases, accommodation and on-ground coordination. I am pursuing an MBA alongside my work and welcome connections in software operations, ERP, customer success, sales, automation and marketing."
  ],

  contact: {
    email: "kripalsinghrathore9@gmail.com",
    phone: "+91 96697 47184",
    linkedin: "https://www.linkedin.com/in/kripalsrathore",
    resume: ""    // no PDF resume yet, so the button stays hidden
  },

  // Highlighted in the hero badge and in its own band.
  currentJob: {
    title: "Technical Support Manager",
    company: "MR Softwares",
    product: "eSchoolApp, the school ERP used across India",
    since: "Oct 2022",
    text: "I lead technical support for eSchoolApp, build the automations my support and sales teams use every day, and make the brand's marketing videos."
  },

  // Short summary strip under the hero. No follower or view counts on the page.
  highlights: [
    { title: "Krishhh Tales", text: "My own Hindi mythology and mystery channel: script, voice, frames, sound and the final cut." },
    { title: "Shorts", text: "Vertical cuts built around a hook in the first second." },
    { title: "Brand video", text: "Reels, promos and product films for eSchoolApp and SCS." },
    { title: "Operations", text: "Four software products at MR Softwares, from support to sales and client success." }
  ],

  // Journey: how far the Krishhh Tales channels have come. Every figure below was read
  // from the public channel and profile pages on 30 December 2026; re-read the same
  // pages to update them. Views totals for Instagram and Facebook are only visible in
  // those accounts' own insights, so they are not shown here.
  journey: {
    started: "28 November 2026",
    lede: "All three Krishhh Tales channels went live on 28 November 2026. Since then: 45 videos published on YouTube, 155,396 views there, and about 28,800 people following across YouTube, Instagram and Facebook.",
    stats: [
      { value: "45", label: "Videos published on YouTube" },
      { value: "155,396", label: "Views on YouTube" },
      { value: "263", label: "YouTube subscribers" },
      { value: "3,527", label: "Instagram followers" },
      { value: "25,000+", label: "Facebook followers" },
      { value: "\u224828,800", label: "Following across all three" }
    ],
    note: "Public counts on 30 December 2026. Instagram and Facebook do not show a channel-wide view total publicly, so the views figure above is YouTube's. In December 2026 I also started a second channel, Krishhh Unfiltered, for everyday and funny clips, on YouTube, Instagram and Facebook."
  },

  // Big 16:9 videos shown at the top of the work section.
  featured: [
    { id: "n39vFUnuOqU", title: "यमलोक के 16 नगर | Full film", note: "9-minute cinematic 3D journey through the 16 cities of Yamlok (Garuda Purana), later cut into a 10-part Shorts series.", channel: "Krishhh Tales" },
    { id: "UuWeDUq_bW0", title: "मौत के बाद के 365 दिन | गरुड़ पुराण", note: "Long-form AI film, later cut into a series of Shorts.", channel: "Krishhh Tales" }
  ],

  // Vertical Shorts / Reels. Ordered best first.
  shorts: [
    { id: "YMLHnKBndOw", title: "मौत के बाद आत्मा पहले कहाँ जाती है?", channel: "Krishhh Tales" },
    { id: "nm2pAArEMxo", title: "यमलोक का रास्ता: 1 साल, 16 नगर", channel: "Krishhh Tales" },
    { id: "kTeFuScuFSI", title: "यमराज किसके पैर धोते हैं?", channel: "Krishhh Tales" },
    { id: "9nXfRUXM3H8", title: "काशी में चित्रगुप्त हिसाब क्यों नहीं लिखते?", channel: "Krishhh Tales" },
    { id: "-6n-w491Ud8", title: "मौत के साढ़े पाँच महीने बाद क्या होता है?", channel: "Krishhh Tales" },
    { id: "6Vg9wVAvRCQ", title: "रावण को राम ने नहीं बाँधा था", channel: "Krishhh Tales" },
    { id: "loyg_IXVrks", title: "गांधारी ने कृष्ण को श्राप क्यों दिया? (puppet style)", channel: "Krishhh Tales" },
    { id: "G0M222sKftc", title: "अर्जुन के रथ पर हनुमान जी क्यों थे? (3D)", channel: "Krishhh Tales" }
  ],

  // Brand / product videos for eSchoolApp (school ERP).
  brand: [
    { id: "sVYsrbV8XW8", title: "Bada Hamara School: eSchoolApp song", note: "Brand jingle and lyric reel", vertical: true },
    { id: "dLmsKW6IfLs", title: "Shadow Father | Episode 1 of 3", note: "Mini-series storytelling", vertical: true },
    { id: "H17_VxtSCLY", title: "Shadow Father | Episode 2 of 3", note: "Mini-series storytelling", vertical: true },
    { id: "Qi_uypqRn-E", title: "Shadow Father | Episode 3 of 3", note: "Mini-series storytelling", vertical: true },
    { id: "S8FiMubFlsY", title: "Fee EMI for schools, full fees upfront", note: "Product promo Short", vertical: true },
    { id: "T4lHA2YXySE", title: "eSchoolApp Smart Attendance Terminal", note: "Product promo Short", vertical: true },
    { id: "wW8Wo0sWa8k", title: "Every student. One screen.", note: "Feature launch Short", vertical: true },
    { id: "kRsaQUrfh0k", title: "Fees pending again? Automate fee collection", note: "Product explainer", vertical: false },
    { id: "4ZiU8_ZkG04", title: "Attendance: teacher app, face, thumb & RFID", note: "Feature explainer", vertical: false }
  ],

  // Instagram reels from @krishhhtales, rendered as real Instagram embeds.
  // id = the shortcode after /reel/ in the URL. Read from the live
  // @krishhhtales profile on 31 December 2026, best-travelled first.
  instagram: [
    { id: "DhQN-s5hKuE", url: "https://www.instagram.com/reel/DhQN-s5hKuE/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "वैतरणी: वो नदी जिसमें पानी नहीं बहता",
      note: "Yamlok series: the Vaitarani river and the boatman's one question." },
    { id: "DhVflkxNGIn", url: "https://www.instagram.com/reel/DhVflkxNGIn/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "मौत के अठारहवें दिन का सवाल",
      note: "Yamlok series part 1: Saumyapur, the first city after death." },
    { id: "DhZHfxPwAL8", url: "https://www.instagram.com/reel/DhZHfxPwAL8/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "चक्का, भाग 1/6",
      note: "Horror series opener: what he asked for was not a flower." },
    { id: "DhPCa5jhia_", url: "https://www.instagram.com/reel/DhPCa5jhia_/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "रावण–सहस्रार्जुन, Part 2",
      note: "One word from sage Pulastya, and the thousand-armed king set Ravan free." },
    { id: "DhiRHj3ir9c", url: "https://www.instagram.com/reel/DhiRHj3ir9c/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "हवा में चलने वाला नगर",
      note: "Yamlok series: seven months after death, a city where you walk on air." },
    { id: "DhdCirEpsIm", url: "https://www.instagram.com/reel/DhdCirEpsIm/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "क्रौंचपुर और क्रूरपुर",
      note: "Yamlok series: five and a half months after death, the Yamdoots close in." },
    { id: "DhkxGmrCFv2", url: "https://www.instagram.com/reel/DhkxGmrCFv2/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "रोने वालों का नगर",
      note: "Yamlok series: Nanakrandpur and Sutaptabhavan, where everyone cries alone." },
    { id: "Dhg5vcKQE08", url: "https://www.instagram.com/reel/Dhg5vcKQE08/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "चक्का, भाग 4/6",
      note: "The spinning wheel is on his head now — when will it come off?" },
    { id: "DhmDashhNRa", url: "https://www.instagram.com/reel/DhmDashhNRa/", type: "reel", h: 1.19, account: "krishhhtales",
      title: "चक्का, आख़िरी भाग 6/6",
      note: "The Chakka finale: the truth of the wheel finally opens." }
  ],

  // Campaign reels I planned, scripted and produced for the Mahesh Parmar page in 2023.
  facebook: [
    { id: "1128546251860315", url: "https://www.facebook.com/reel/1128546251860315/", when: "16 Nov 2023", page: "Mahesh Parmar",
      title: "Campaign reel: मेरी विधानसभा, मेरा परिवार",
      note: "Rhyme about the assembly and the family, over a leader walking through fields." },
    { id: "984461722635460", url: "https://www.facebook.com/reel/984461722635460/", when: "12 Nov 2023", page: "Mahesh Parmar",
      title: "Campaign reel: #लहर",
      note: "A 28-second procession reel: flags, garlands and petals." }
  ],

  // Videos stored in this repo (folder: videos/). For files from Drive that aren't on YouTube.
  // file: path inside the repo, poster: optional image, vertical: true for 9:16.
  // Leave the list empty until the files are uploaded.
  localVideos: [
    // { file: "videos/school-leaders-collage.mp4", poster: "videos/school-leaders-collage.jpg", title: "School leaders on eSchoolApp", note: "Testimonial collage", vertical: true }
  ],

  // Projects outside video: tools and systems I built.
  projects: [
    { name: "QA Master Tracking System", stack: ["Google Apps Script"], text: "QA tracker with SLA enforcement, stale-ticket detection, regression tracking, a performance dashboard and Google Chat alerts." },
    { name: "Hot Lead Sync and WaahApp Analyzer", stack: ["Python", "Apps Script", "Gemini"], text: "Pulls WhatsApp leads, cross-checks them with the CRM, classifies them with Gemini, syncs hot leads overnight and shows them on a web dashboard for the sales team." },
    { name: "Missed-call alert system", stack: ["Apps Script", "Google Chat"], text: "Reads call records and flags every unanswered support call in a Google Chat space until someone calls back." },
    { name: "Demo reminder utility", stack: ["WhatsApp Business API", "Apps Script"], text: "Sends clients WhatsApp reminders when a demo is booked, on the day and 10 minutes before, and alerts the sales team." },
    { name: "Subscriber email automation", stack: ["Google Apps Script"], text: "Automated email flows for product subscribers." },
    { name: "Expense entry and confirmation mails", stack: ["Google Forms", "Apps Script"], text: "Gives every expense form entry a serial number and sends a confirmation email automatically." },
    { name: "Lead data pipelines", stack: ["Python", "scraping"], text: "Collects and cleans public datasets of schools, coaching centres, institutes and, for SCS, High Court lawyer records, for sales outreach." },
    { name: "Multi-agent video pipeline", stack: ["AI agents", "Google Sheets"], text: "One Google Sheet hub that several AI agents read and update: topics, scripts, approvals, posting schedule and analytics for Krishhh Tales." }
  ],


  // How I make a video. Shown as steps.
  process: [
    { step: "Research & hook", text: "Pick a story people already wonder about, check the source, write a first line that stops the scroll." },
    { step: "Script", text: "Second-by-second script with an emotion tag and SFX cue on every line, frames changing about every 2 seconds." },
    { step: "Voice", text: "Character voice and narration with emotion control in ElevenLabs." },
    { step: "Visuals", text: "Frames and clips in Google Flow and Gemini: photoreal, 3D, anime, puppet and paper-cut styles, kept consistent shot to shot." },
    { step: "Edit & sound", text: "Cutting, captions, ducked music bed and per-shot sound design, with no repeated angles and no black first frame." },
    { step: "Publish & learn", text: "Titles, descriptions, scheduling across YouTube, Instagram and Facebook, then retention data back into the next script." }
  ],

  skills: [
    { group: "AI video", items: ["ElevenLabs (voice, SFX, music)", "Google Flow", "Gemini", "Meta AI", "AI agent workflows", "Prompt design for consistent characters"] },
    { group: "Design & edit", items: ["Short-form editing", "Thumbnail & poster design", "Kinetic captions", "3D / anime / paper-cut looks", "Sound design", "Canva", "CapCut", "ffmpeg"] },
    { group: "Content & growth", items: ["Hindi & English scripting", "Hooks & retention", "YouTube Studio", "Meta Business Suite", "Social Media Marketing", "Social media management: calendars, publishing, community replies, review", "Series planning"] },
    { group: "Operations & delivery", items: ["Operations Management", "ERP implementation & training", "Team leadership", "Client onboarding & success", "Client relationships, escalations & renewals", "Vendor & provider management", "Billing & payment set-up", "Quality review & reporting", "Lead generation & lead data pipelines", "Sales conversion & product demos", "QA testing", "WordPress", "Google Workspace"] },
    { group: "Tech", items: ["Google Apps Script", "Python", "Selenium", "OpenCV", "Google Sheets", "WhatsApp Business API", "Google Play Console", "School ERP (QA & support)", "PayPal integration"] },
    { group: "Also on LinkedIn", items: ["ERP implementation project management", "Accelerated growth", "Labor and employment law", "On-air reporting"] }
  ],

  experience: [
    {
      when: "Jun 2026 – present",
      title: "Technical Support Manager",
      org: "MR Softwares · Ujjain, on-site",
      points: [
        "Revenue generation, sales conversion, lead generation and product demos across MR Softwares' software products.",
        "Client relationships, onboarding, implementation and user training across eSchoolApp, SCS, Shramdoot and WaahApp.",
        "Coordinate with sales, development and support on client needs, QA feedback and delivery.",
        "Work with external providers on WhatsApp Business API, payment-gateway, SMS, GPS, telecalling and courier integrations.",
        "Biomax biometric attendance integration for Shramdoot.",
        "Python, Selenium, Google Sheets and Apps Script for data-extraction and operations automation, including demo-kit dispatch and shipment updates, plus OpenCV image-processing workflows.",
        "Product content planning and creation, social media management (planning, calendars, publishing and community replies), website checks and WordPress, app testing, Google Play listings and deployment.",
        "Client relationships across school and institution accounts, including escalations, retention and renewals.",
        "Vendor and provider management: coordinating external providers across WhatsApp Business API, payment gateways, SMS, GPS, telecalling and courier integrations, including delivery and billing follow-up."
      ]
    },
    {
      when: "Oct 2023 – May 2026",
      title: "Team Lead",
      org: "MR Softwares",
      points: [
        "Led support operations and coordinated sales, development and support work across the product line.",
        "Lead generation, product demos, client onboarding, ERP implementation, user training and ongoing client support.",
        "Coordinated QA testing, reported software issues and worked with the development team on fixes.",
        "Worked with providers on WhatsApp Business API, payment-gateway, SMS, GPS, telecalling and courier integrations.",
        "Built data-extraction and operations-automation workflows in Python, Selenium, Google Sheets and Apps Script, including demo-kit dispatch and shipment tracking."
      ]
    },
    {
      when: "Oct 2022 – Sep 2023",
      title: "Technical Support Specialist",
      org: "MR Softwares",
      points: [
        "Technical support for school ERP software and day-to-day client queries.",
        "QA testing, issue reporting and coordination with the development team on fixes.",
        "Supported ERP users with setup and day-to-day workflows."
      ]
    },
    {
      when: "Apr 2021 – Apr 2022",
      title: "Event Manager",
      org: "Rahul Event · Vadodara, on-site",
      text: "On-ground event operations: participant registration, databases, accommodation and coordination on the day."
    },
    {
      when: "2023",
      title: "Political campaign content",
      org: "Mahesh Parmar page",
      text: "Planning, scripting and production of campaign reels."
    },
    {
      when: "Feb 2020 – Mar 2021",
      title: "Social Media Marketing Consultant",
      org: "Digital Mantra · Ujjain, on-site",
      text: "Social media and online marketing for client accounts."
    }
  ],

  education: [
    {
      when: "Jan 2026 – 2028",
      title: "Master of Business Administration (MBA)",
      org: "Vikram University, Ujjain",
      text: "In progress, alongside full-time work."
    },
    {
      when: "Jan 2019 – Jan 2023",
      title: "Bachelor of Commerce (B.Com)",
      org: "Maharishi Mahesh Yogi Vedic Vishwavidyalaya",
      text: "Business and commerce, 2022, first division. Studied alongside ERP implementation, operations and automation work."
    }
  ],

  certifications: [
    { name: "Introduction to IT Architecture", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "IT Service Management Foundations: Change Management", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "Succeeding as a First-Time Tech Manager", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "IT Service Desk: Service Management", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "Customer Success Management Fundamentals", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "Onboarding and Adoption Best Practices for Customer Success Management", issuer: "LinkedIn", when: "Nov 2026" },
    { name: "Social Media Marketing Certification", issuer: "HubSpot Academy", when: "Nov 2026" },
    { name: "Critical Thinking in the AI Era", issuer: "HP LIFE", when: "Jul 2026" },
    { name: "Social Media Marketing", issuer: "HP", when: "Jul 2026" },
    { name: "Software Testing Tutorial", issuer: "Great Learning", when: "Aug 2024" },
    { name: "Store Listing", issuer: "Google Play Academy", when: "Aug 2024" }
  ],

  // Milestones only. Keep them true.
  achievements: [
    "Built Krishhh Tales from a standing start into a Hindi mythology and mystery channel across YouTube, Instagram and Facebook.",
    "Built the यमलोक के 16 नगर Shorts series from one long-form film.",
    "Created and run eSchoolApp's Instagram and Facebook presence, writing and editing the reels and posts.",
    "Built the support and sales automations MR Softwares uses every day: QA tracking, lead sync, missed-call alerts and demo reminders."
  ],

  links: [
    { label: "Krishhh Tales on YouTube", url: "https://www.youtube.com/@krishhhtales" },
    { label: "Krishhh Tales on Instagram", url: "https://www.instagram.com/krishhhtales/" },
    { label: "eSchoolApp on YouTube", url: "https://www.youtube.com/@eSchoolApp" }
  ]
};

/* Reach strip data (content.js > reach): Facebook and Instagram views read
   from Meta Business Suite > Insights > Results, "This year" 1 Jan–30 Dec 2026;
   YouTube is the Journey figure. Facebook reach is the last 30 days. */
window.PORTFOLIO.reach = {
  total: "6,201,055",
  facebook: 5161659,
  instagram: 884000,
  youtubeStored: 155396,
  youtubeHandle: "@krishhhtales",
  items: [
    { value: "5,161,659", label: "Facebook views · 2026 to 30 Dec", id: "reachFb" },
    { value: "884,000", label: "Instagram views · 2026 to 30 Dec", id: "reachIg" },
    { value: "155,396", label: "YouTube views · 30 Dec 2026", id: "reachYt" }
  ],
  note: "Facebook and Instagram views are Meta Business Suite insights for 2026 (1 Jan–30 Dec) — Meta does not publish lifetime views publicly, so those two are refreshed by hand. YouTube views as read on 30 December 2026. Facebook reach alone was 3,181,536 in the last 30 days. Still counting.",
  liveNote: "YouTube views are live from the public @krishhhtales channel count, and the total above recomputes with them. Facebook and Instagram views are Meta Business Suite insights for 2026 (1 Jan–30 Dec) — Meta does not publish lifetime views publicly, so those two are refreshed by hand. Facebook reach alone was 3,181,536 in the last 30 days. Still counting."
};
;
/* ================= app.js (inlined for this build) ================= */
(function(){
  "use strict";
  var P = window.PORTFOLIO;
  var $ = function(id){ return document.getElementById(id); };
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var ok = function(id){ return /^[\w-]{11}$/.test(id); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var vid = function(v, vertical, big){
    if (!ok(v.id)) return "";
    return '<div class="vid ' + (vertical ? "v" : "h") + '" data-id="' + esc(v.id) + '">' +
      '<img loading="lazy" alt="' + esc(v.title) + '" src="https://i.ytimg.com/vi/' + esc(v.id) + '/' +
      (big ? "maxresdefault" : "hqdefault") + '.jpg" ' +
      'onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg\'}">' +
      '<button class="play" aria-label="Play ' + esc(v.title) + '"><i>&#9654;</i></button></div>';
  };
  var cap = function(t, s){
    return '<div class="cap"><b>' + esc(t) + '</b>' + (s ? '<span>' + esc(s) + '</span>' : '') + '</div>';
  };

  /* hero */
  var nameParts = P.name.split(" ");
  $("name").innerHTML = esc(nameParts.slice(0,-1).join(" ")) +
    ' <span class="gold">' + esc(nameParts[nameParts.length-1]) + '</span>';
  $("role").textContent = P.role;
  $("intro").textContent = P.intro;
  $("loc").textContent = P.location;
  $("hats").innerHTML = (P.hats || []).map(function(h){ return "<span>" + esc(h) + "</span>"; }).join("");
  $("yr").textContent = new Date().getFullYear();

  var J = P.currentJob;
  if (J) {
    $("jobbadge").textContent = J.title + " at " + J.company;
    $("locsep").textContent = " \u00b7 ";
    $("jobco").textContent = J.company;
    $("jobrole").textContent = J.title + " \u00b7 " + J.product + " \u00b7 since " + J.since;
    $("jobtext").textContent = J.text;
  }

  /* reach: Facebook/Instagram are dated stored figures (Meta does not
     publish lifetime views); YouTube tries a live public count with no
     API key and falls back to the stored figure if that fails. */
  if (P.reach) {
    $("reachTotal").textContent = P.reach.total;
    $("reachGrid").innerHTML = P.reach.items.map(function(r){
      return '<div class="reach-cell"><b' + (r.id ? ' id="' + esc(r.id) + '"' : '') + '>' +
        esc(r.value) + '</b><span' + (r.id ? ' id="' + esc(r.id) + 'Label"' : '') + '>' +
        esc(r.label) + '</span></div>';
    }).join("");
    $("reachNote").textContent = P.reach.note || "";
    (function(){
      var fmt = function(n){ return Math.round(n).toLocaleString("en-US"); };
      /* Counter: starts 200 below the stored total (the 200 split
         across the platform cards in proportion to their share),
         ticks up slowly to the stored figures, then keeps ticking
         +1 every few seconds for as long as the page stays open —
         it never stops at the total. The dated source note under
         the cards stays as the record of the stored figures. */
      var target = { fb: P.reach.facebook || 0, ig: P.reach.instagram || 0,
                     yt: P.reach.youtubeStored || 0 };
      var shown = null, tickTimer = null;
      var renderCounts = function(){
        if (!shown) return;
        var fb = $("reachFb"), ig = $("reachIg"), yt = $("reachYt"), total = $("reachTotal");
        if (fb) fb.textContent = fmt(shown.fb);
        if (ig) ig.textContent = fmt(shown.ig);
        if (yt) yt.textContent = fmt(shown.yt);
        if (total) total.textContent = fmt(shown.fb + shown.ig + shown.yt) + "+";
      };
      /* pick a platform weighted by the given weights */
      var pickWeighted = function(pairs){
        var sum = 0, i;
        for (i = 0; i < pairs.length; i++) sum += Math.max(pairs[i][1], 0);
        if (sum <= 0) return pairs[0][0];
        var r = Math.random() * sum;
        for (i = 0; i < pairs.length; i++) {
          r -= Math.max(pairs[i][1], 0);
          if (r < 0) return pairs[i][0];
        }
        return pairs[pairs.length - 1][0];
      };
      var schedule = function(delay){
        if (tickTimer) clearTimeout(tickTimer);
        tickTimer = setTimeout(tick, delay);
      };
      var tick = function(){
        tickTimer = null;
        if (!shown) return;
        var gaps = [["fb", target.fb - shown.fb], ["ig", target.ig - shown.ig],
                    ["yt", target.yt - shown.yt]]
          .filter(function(g){ return g[1] > 0; });
        if (gaps.length) {
          /* still climbing to the stored/live figures: one tick at a
             time, weighted by each card's remaining gap (bigger steps
             only if a live YouTube figure lands far ahead) */
          var remaining = gaps.reduce(function(s, g){ return s + g[1]; }, 0);
          var pick = pickWeighted(gaps);
          var stepBy = remaining > 200 ? Math.ceil(remaining / 100) : 1;
          shown[pick] += Math.min(stepBy, target[pick] - shown[pick]);
          renderCounts();
          schedule(reduced ? 1400 : 320 + Math.random() * 560);
        } else {
          /* past the total: keep counting, +1 every few seconds,
             landing on the cards in proportion to their share */
          var pick2 = pickWeighted([["fb", target.fb], ["ig", target.ig],
                                    ["yt", target.yt]]);
          shown[pick2] += 1;
          renderCounts();
          schedule(reduced ? 6000 : 2200 + Math.random() * 2300);
        }
      };
      var startCounters = function(){
        if (shown) return;
        if (reduced) {
          shown = { fb: target.fb, ig: target.ig, yt: target.yt };
        } else {
          var totalTarget = target.fb + target.ig + target.yt || 1;
          var fbCut = Math.round(200 * target.fb / totalTarget);
          var igCut = Math.round(200 * target.ig / totalTarget);
          var ytCut = 200 - fbCut - igCut;
          shown = { fb: target.fb - fbCut, ig: target.ig - igCut,
                    yt: target.yt - ytCut };
        }
        renderCounts();
        schedule(reduced ? 5000 : 650);
      };
      /* start as soon as the site opens and keep going while it is open */
      startCounters();
      var applyLive = function(views){
        if (!views || !(views > 0)) return false;
        var label = $("reachYtLabel");
        if (!$("reachYt") || !$("reachTotal")) return false;
        target.yt = views;
        if (label) label.textContent = "YouTube views · live";
        if (P.reach.liveNote) $("reachNote").textContent = P.reach.liveNote;
        /* the running tick loop picks the new target up on its own:
           it speeds back up until it catches the live figure, then
           returns to the slow +1 ticks. It never counts backwards. */
        if (shown && !tickTimer) schedule(400);
        return true;
      };
      var urls = [
        "https://yt.lemnoslife.com/noKey/channels?handle=" +
          encodeURIComponent(P.reach.youtubeHandle || "@krishhhtales") + "&part=statistics",
        "https://yt.lemnoslife.com/noKey/channels?handle=" +
          encodeURIComponent((P.reach.youtubeHandle || "@krishhhtales").replace(/^@/, "")) + "&part=statistics"
      ];
      var attempt = function(i){
        if (i >= urls.length || !window.fetch) return;
        var ctrl = window.AbortController ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function(){ ctrl.abort(); }, 7000) : null;
        fetch(urls[i], ctrl ? { signal: ctrl.signal } : undefined)
          .then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function(d){
            if (timer) clearTimeout(timer);
            var item = d && d.items && d.items[0];
            var views = item && item.statistics &&
              parseInt(item.statistics.viewCount, 10);
            if (!applyLive(views)) attempt(i + 1);
          })
          .catch(function(){ if (timer) clearTimeout(timer); attempt(i + 1); });
      };
      attempt(0);
    })();
  }

  /* highlights */
  $("highlightGrid").innerHTML = (P.highlights || []).map(function(h, i){
    return '<div class="hl reveal' + (i ? " d" + Math.min(i,3) : "") + '"><b>' + esc(h.title) +
      '</b><span>' + esc(h.text) + '</span></div>';
  }).join("");

  /* what I do — the multitasker aspects, each with a small visual
     drawn from the actual work instead of a stock icon */
  var aspects = [
    { t:"Technical Support Lead", hand:"The Support Hand",
      p:"I lead technical support for eSchoolApp at MR Softwares — client success, onboarding, ERP implementation and training across four software products.",
      viz:'<div class="viz" aria-hidden="true"><p class="viz-label">Support queue</p>' +
        '<div class="viz-row"><span>eSchoolApp<small>school ERP · onboarding &amp; training</small></span><span class="viz-tag ok">Resolved</span></div>' +
        '<div class="viz-row"><span>SCS<small>High Court cause lists</small></span><span class="viz-tag">In progress</span></div>' +
        '<div class="viz-row"><span>WaahApp<small>WhatsApp marketing &amp; automation</small></span><span class="viz-tag warn">Waiting</span></div></div>' },
    { t:"Automation Builder", hand:"The Code Hand",
      p:"Apps Script and Python systems my support and sales teams use every day — QA tracking, lead sync, missed-call alerts and demo reminders.",
      viz:'<div class="viz" aria-hidden="true"><p class="viz-label">Apps Script · daily automation</p>' +
        '<p class="viz-code"><b>function</b> checkSLA() {\n  <i>// stale ticket?</i>\n  Chat.<b>alert</b>(ticket.owner);\n}</p></div>' },
    { t:"Marketing Video & Image Maker", hand:"The Camera Hand",
      p:"Brand reels, promos, product films and festival creatives for eSchoolApp and SCS — written, shot and edited end to end.",
      viz:'<div class="viz" aria-hidden="true"><p class="viz-label">Edit timeline · hook first</p>' +
        '<div class="viz-playhead"><div class="viz-track"><span class="on" style="flex:1.4"></span><span style="flex:2"></span><span class="alt" style="flex:1.6"></span><span style="flex:2.4"></span></div></div>' +
        '<div class="viz-wave"><i style="height:40%"></i><i style="height:85%"></i><i style="height:60%"></i><i style="height:100%"></i><i style="height:55%"></i><i style="height:80%"></i><i style="height:45%"></i><i style="height:70%"></i><i style="height:95%"></i><i style="height:50%"></i><i style="height:75%"></i><i style="height:60%"></i></div>' +
        '<div class="viz-row"><span>0:00 hook<small>first frame carries the story</small></span><span class="viz-tag">9:16</span></div></div>' },
    { t:"Social Media, End to End", hand:"The Phone Hand",
      p:"I run social media marketing from planning to execution — I created and run eSchoolApp's Instagram and Facebook presence.",
      viz:'<div class="viz" aria-hidden="true"><div class="viz-phone">' +
        '<p class="hook">रावण बंदी है…</p><p class="who">@krishhhtales · reel</p>' +
        '<div class="viz-bar"><i></i></div></div></div>' },
    { t:"AI Video Creator — Krishhh Tales", hand:"The Flame Hand",
      p:"Hindi mythology and mystery films: I research and write every script, direct every shot, and cut the final edit myself.",
      viz:'<div class="viz" aria-hidden="true"><p class="viz-label">Series on Krishhh Tales</p>' +
        '<div class="viz-row"><span>यमलोक के 16 नगर<small>long film, then a Shorts series</small></span><span class="viz-tag">Yamlok</span></div>' +
        '<div class="viz-row"><span>रावण–सहस्रार्जुन<small>the prisoner king, in two parts</small></span><span class="viz-tag">Part 1–2</span></div>' +
        '<div class="viz-row"><span>चक्का<small>horror serial, six parts</small></span><span class="viz-tag">भाग 1–6</span></div></div>' },
    { t:"Graphic Designer", hand:"The Pen Hand",
      p:"Thumbnails, posters, kinetic captions and cover art — design that makes the first screen impossible to scroll past.",
      viz:'<div class="viz" aria-hidden="true"><div class="viz-thumb">' +
        '<p class="big">मौत के बाद?</p><p class="sub">Krishhh Tales · thumbnail</p></div></div>' }
  ];
  $("doGrid").innerHTML = aspects.map(function(a, i){
    return '<article class="do-card reveal' + (i % 3 ? " d" + (i % 3) : "") + '">' +
      '<span class="n">0' + (i+1) + '</span>' + a.viz +
      '<h3>' + esc(a.t) + '</h3><p>' + esc(a.p) + '</p>' +
      '<p class="hand">' + esc(a.hand) + '</p></article>';
  }).join("");

  /* work */
  $("featured").innerHTML = P.featured.map(function(v){
    return '<div class="reveal">' + vid(v, false, true) + cap(v.title, v.note) + '</div>';
  }).join("");
  $("shorts").innerHTML = P.shorts.map(function(v){
    return '<div class="reveal">' + vid(v, true) + cap(v.title, v.channel) + '</div>';
  }).join("");
  $("brandgrid").innerHTML = P.brand.map(function(v){
    return '<div class="reveal">' + vid(v, !!v.vertical) + cap(v.title, v.note) + '</div>';
  }).join("");
  var lv = (P.localVideos || []).filter(function(v){ return v.file; });
  if (lv.length) {
    $("localwrap").hidden = false;
    $("localgrid").innerHTML = lv.map(function(v){
      return '<div><div class="vid ' + (v.vertical ? "v" : "h") + '">' +
        '<video controls preload="none" playsinline ' + (v.poster ? 'poster="' + esc(v.poster) + '"' : '') +
        ' src="' + esc(v.file) + '" style="width:100%;height:100%;object-fit:cover"></video></div>' +
        cap(v.title, v.note) + '</div>';
    }).join("");
  }

  /* Instagram embeds — video only, clipped like the original */
  $("iggrid").innerHTML = (P.instagram || []).map(function(p){
    return '<figure class="ig reveal">' +
      '<div class="ig-clip" style="aspect-ratio:100/' + Math.round((p.h || 1.19) * 100) + '">' +
      '<iframe class="ig-frame" src="https://www.instagram.com/p/' + esc(p.id) + '/embed/" ' +
      'title="' + esc(p.title) + ' - Instagram ' + (p.type === "reel" ? "reel" : "post") + ' by @' + esc(p.account) + '" ' +
      'loading="lazy" scrolling="no" frameborder="0" allowtransparency="true" ' +
      'allow="encrypted-media; picture-in-picture; clipboard-write"></iframe></div>' +
      '<figcaption><b>' + esc(p.title) + '</b><span>' + (p.type === "reel" ? "Reel" : "Post") +
      ' &middot; @' + esc(p.account) + ' &middot; ' + esc(p.note) +
      ' <a href="' + esc(p.url) + '" target="_blank" rel="noopener">Open on Instagram</a></span></figcaption></figure>';
  }).join("");

  /* Facebook reels */
  $("fbgrid").innerHTML = (P.facebook || []).map(function(p){
    return '<figure class="ig reveal">' +
      '<iframe class="fb-frame" src="https://www.facebook.com/plugins/video.php?href=' +
      encodeURIComponent(p.url) + '&show_text=false&width=340" width="340" height="600" scrolling="no" ' +
      'frameborder="0" allowfullscreen="true" loading="lazy" ' +
      'allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" ' +
      'title="' + esc(p.title) + '"></iframe>' +
      '<figcaption><b>' + esc(p.title) + '</b><span>Campaign reel for the ' + esc(p.page) +
      ' page &middot; ' + esc(p.when) + ' &middot; ' + esc(p.note) +
      ' <a href="' + esc(p.url) + '" target="_blank" rel="noopener">Open on Facebook</a></span></figcaption></figure>';
  }).join("");

  /* journey */
  var JY = P.journey;
  if (JY) {
    $("j-lede").textContent = JY.lede;
    $("jgrid").innerHTML = (JY.stats || []).map(function(s){
      return '<div class="jcell reveal"><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>';
    }).join("");
    $("j-note").textContent = JY.note || "";
  }

  /* projects, process, skills */
  $("projectgrid").innerHTML = (P.projects || []).map(function(p){
    return '<article class="proj reveal"><b>' + esc(p.name) + '</b><p>' + esc(p.text) + '</p>' +
      '<div class="tags">' + (p.stack || []).map(function(s){ return "<span>" + esc(s) + "</span>"; }).join("") +
      '</div></article>';
  }).join("");
  $("steps").innerHTML = P.process.map(function(p){
    return '<li class="reveal"><b>' + esc(p.step) + '</b><p>' + esc(p.text) + '</p></li>';
  }).join("");
  $("skills").innerHTML = P.skills.map(function(g){
    return '<div class="reveal"><h4>' + esc(g.group) + '</h4><div class="chips">' +
      g.items.map(function(i){ return "<span>" + esc(i) + "</span>"; }).join("") + '</div></div>';
  }).join("");

  /* about, experience, education, achievements */
  $("about-text").innerHTML = (P.about || []).map(function(t){ return "<p>" + esc(t) + "</p>"; }).join("");
  var job = function(e){
    return '<div class="job reveal"><small>' + esc(e.when) + '</small><div><b>' + esc(e.title) + '</b>' +
      (e.org ? '<span class="org">' + esc(e.org) + '</span>' : '') +
      (e.text ? '<p>' + esc(e.text) + '</p>' : '') +
      ((e.points || []).length ? '<ul>' + e.points.map(function(p){ return "<li>" + esc(p) + "</li>"; }).join("") + '</ul>' : '') +
      '</div></div>';
  };
  $("exp").innerHTML = (P.experience || []).map(job).join("");
  $("edu").innerHTML = (P.education || []).map(job).join("");
  $("ach").innerHTML = (P.achievements || []).map(function(a){
    return '<li class="reveal">' + esc(a) + '</li>';
  }).join("");

  /* credentials grouped by issuer */
  var certs = P.certifications || [], order = [], byIssuer = {};
  certs.forEach(function(c){
    if (!byIssuer[c.issuer]) { byIssuer[c.issuer] = []; order.push(c.issuer); }
    byIssuer[c.issuer].push(c);
  });
  order.sort(function(x, y){ return byIssuer[y].length - byIssuer[x].length; });
  var tones = ["#1d1850", "#4330c9", "#5a43e0", "#2c1e9e", "#6d5df0", "#14102e"];
  var mono = function(s){
    var words = s.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean);
    return (words.length > 1 ? words.map(function(w){ return w[0]; }).join("") :
      (words[0] || "").slice(0, 2)).slice(0, 2).toUpperCase();
  };
  $("credgrid").innerHTML = order.map(function(iss, i){
    var list = byIssuer[iss];
    return '<article class="issuer reveal"><header class="issuer-head">' +
      '<span class="imon" style="--tone:' + tones[i % tones.length] + '">' + esc(mono(iss)) + '</span>' +
      '<div><b>' + esc(iss) + '</b><span>' + list.length + ' certificate' + (list.length > 1 ? "s" : "") + '</span></div></header>' +
      '<ul>' + list.map(function(c){
        return '<li><b>' + esc(c.name) + '</b><span>' + esc(c.when) + '</span></li>';
      }).join("") + '</ul></article>';
  }).join("");

  /* contact */
  var c = P.contact, items = [];
  var crow = function(label, value){
    return '<span class="cl-label">' + label + '</span><span class="cl-value">' +
      value + '</span><span class="cl-arrow" aria-hidden="true">&#8599;</span>';
  };
  if (c.email) items.push('<a href="mailto:' + esc(c.email) + '?subject=' + encodeURIComponent("Hello Kripal") + '">' + crow("Email", esc(c.email)) + '</a>');
  if (c.phone) items.push('<a href="tel:' + esc(c.phone.replace(/\s/g, "")) + '">' + crow("Phone", esc(c.phone)) + '</a>');
  if (c.linkedin) items.push('<a href="' + esc(c.linkedin) + '" target="_blank" rel="noopener">' + crow("LinkedIn", "in/kripalsrathore") + '</a>');
  if (c.resume) items.push('<a href="' + esc(c.resume) + '" target="_blank" rel="noopener">' + crow("Resume", "Download") + '</a>');
  $("contact-list").innerHTML = items.join("");
  $("links").innerHTML = P.links.map(function(l){
    return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' &#8599;</a>';
  }).join("");

  /* email form: validates, then opens the visitor's email app with a
     prefilled message; fallback link + copy stay available if the
     mailto handoff is blocked (e.g. inside an in-app browser) */
  var ef = $("emailForm");
  if (ef) {
    var efStatus = $("efStatus"), efFallback = $("efFallback"), efMailto = $("efMailto");
    var fields = { name: $("efName"), email: $("efEmail"),
                   subject: $("efSubject"), message: $("efMessage") };
    var setStatus = function(msg, isError){
      efStatus.textContent = msg;
      efStatus.className = "ef-status" + (isError ? " error" : "");
    };
    Object.keys(fields).forEach(function(k){
      fields[k].addEventListener("input", function(){
        fields[k].classList.remove("invalid");
        if (efStatus.classList.contains("error")) setStatus("", false);
      });
    });
    ef.addEventListener("submit", function(e){
      e.preventDefault();
      var name = fields.name.value.trim(), from = fields.email.value.trim(),
          subject = fields.subject.value.trim(), message = fields.message.value.trim();
      var bad = null, why = "";
      if (!name) { bad = fields.name; why = "Please add your name."; }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) { bad = fields.email; why = "Please add a valid email address so I can reply."; }
      else if (!subject) { bad = fields.subject; why = "Please add a subject."; }
      else if (!message) { bad = fields.message; why = "Please write your message."; }
      if (bad) {
        bad.classList.add("invalid"); setStatus(why, true); bad.focus();
        return;
      }
      var body = message + "\n\n— " + name + "\nReply to: " + from;
      var href = "mailto:" + (c.email || "kripalsinghrathore9@gmail.com") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      efMailto.href = href;
      efFallback.hidden = false;
      setStatus("Opening your email app with your message ready — just press send there.", false);
      efMailto.click();
    });
    $("efCopy").addEventListener("click", function(){
      var addr = c.email || "kripalsinghrathore9@gmail.com";
      var done = function(){ setStatus("Email address copied: " + addr, false); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(done, function(){
          setStatus("Copy this address: " + addr, false);
        });
      } else {
        var t = document.createElement("textarea");
        t.value = addr; t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); }
        catch (err) { setStatus("Copy this address: " + addr, false); }
        document.body.removeChild(t);
      }
    });
  }


  /* tap to play */
  document.addEventListener("click", function(e){
    var box = e.target.closest ? e.target.closest(".vid") : null;
    if (!box || box.querySelector("iframe") || !box.dataset.id) return;
    box.insertAdjacentHTML("beforeend",
      '<iframe src="https://www.youtube-nocookie.com/embed/' + box.dataset.id +
      '?autoplay=1&rel=0&playsinline=1" title="YouTube video" ' +
      'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>');
  });

  /* marquee */
  var words = ["AI Video","Automation","eSchoolApp","Krishhh Tales","Social Media","Graphic Design","Operations","AI Films"];
  var seq = words.map(function(w){ return "<span>" + w + "</span><i>·</i>"; }).join("");
  $("marqueeTrack").innerHTML = seq + seq;

  /* scroll progress */
  var prog = $("progress");
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();

  /* reveal on scroll — content is visible by default, .in only animates */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, {threshold:.06, rootMargin:"0px 0px -4% 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
  function sweep(){
    document.querySelectorAll(".reveal:not(.in)").forEach(function(el){
      if (el.getBoundingClientRect().top < window.innerHeight * 1.15) el.classList.add("in");
    });
  }
  window.addEventListener("scroll", sweep, {passive:true});
  window.addEventListener("resize", sweep);
  setTimeout(sweep, 500);

  /* hero portrait tilt: lerped engine in the v5 motion script */

  /* ember particles */
  var canvas = $("embers");
  if (canvas && !reduced) {
    var ctx = canvas.getContext("2d"), W, H, parts = [];
    function resize(){ W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
    resize(); window.addEventListener("resize", resize);
    for (var i = 0; i < 42; i++) parts.push({
      x: Math.random(), y: Math.random(), r: Math.random()*2.1 + .6,
      s: Math.random()*.00045 + .00016, drift: (Math.random()-.5)*.00022,
      tw: Math.random()*Math.PI*2
    });
    (function draw(t){
      ctx.clearRect(0,0,W,H);
      parts.forEach(function(p){
        p.y -= p.s; p.x += p.drift + Math.sin(t/1600 + p.tw)*.00008;
        if (p.y < -.02){ p.y = 1.02; p.x = Math.random(); }
        if (p.x < -.02) p.x = 1.02; if (p.x > 1.02) p.x = -.02;
        var a = .16 + .28*Math.abs(Math.sin(t/900 + p.tw));
        ctx.beginPath(); ctx.arc(p.x*W, p.y*H, p.r, 0, Math.PI*2);
        ctx.fillStyle = "rgba(207,201,255," + a + ")";
        ctx.shadowColor = "rgba(169,155,255,.7)"; ctx.shadowBlur = 7;
        ctx.fill(); ctx.shadowBlur = 0;
      });
      requestAnimationFrame(draw);
    })(0);
  }
})();
;
/* ===== motion layer: counters, magnetic hover, tilt, cursor glow,
   parallax layers, nav state (inspiration only, original code) ===== */
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer:fine)").matches;

  /* preloader cleanup (CSS hides it even without JS) */
  var pre = document.getElementById("preloader");
  if (pre) setTimeout(function(){ pre.remove(); }, reduced ? 60 : 3400);

  /* animated counters: reach total, reach cells, journey stats */
  function countUp(el){
    var raw = el.textContent.trim();
    var m = raw.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m || reduced) return;
    var target = parseInt(m[2].replace(/,/g, ""), 10);
    if (!target) return;
    var pre2 = m[1], suf = m[3], t0 = null, dur = 1700;
    function frame(t){
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre2 + Math.round(target * e).toLocaleString("en-US") + suf;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = el.dataset.final || raw;
    }
    requestAnimationFrame(frame);
  }
  var cio = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (e.isIntersecting){ countUp(e.target); cio.unobserve(e.target); }
    });
  }, {threshold:.35});
  document.querySelectorAll(".jcell b")
    .forEach(function(el){ cio.observe(el); });

  /* nav: deepen on scroll + active section link */
  var nav = document.querySelector("nav");
  function navState(){ nav.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", navState, {passive:true}); navState();
  var links = {};
  nav.querySelectorAll("a.link[href^='#']").forEach(function(a){
    links[a.getAttribute("href").slice(1)] = a;
  });
  var sio = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (e.isIntersecting && links[e.target.id]){
        nav.querySelectorAll("a.link.active").forEach(function(a){ a.classList.remove("active"); });
        links[e.target.id].classList.add("active");
      }
    });
  }, {rootMargin:"-38% 0px -55% 0px"});
  Object.keys(links).forEach(function(id){
    var s = document.getElementById(id); if (s) sio.observe(s);
  });

  if (reduced || !fine) return;

  /* magnetic hover */
  document.querySelectorAll(".btn,nav a.cta").forEach(function(el){
    el.addEventListener("mousemove", function(ev){
      var r = el.getBoundingClientRect();
      var x = ev.clientX - r.left - r.width/2, y = ev.clientY - r.top - r.height/2;
      el.style.transform = "translate(" + x*.16 + "px," + y*.2 + "px) scale(1.02)";
    });
    el.addEventListener("mouseleave", function(){ el.style.transform = ""; });
  });

  /* card tilt */
  document.querySelectorAll(".art-card")
  .forEach(function(card){
    card.addEventListener("mousemove", function(ev){
      var r = card.getBoundingClientRect();
      var x = (ev.clientX - r.left)/r.width - .5;
      var y = (ev.clientY - r.top)/r.height - .5;
      card.style.transform = "perspective(800px) rotateY(" + x*5 + "deg) rotateX(" +
        (-y*5) + "deg) translateY(-3px)";
    });
    card.addEventListener("mouseleave", function(){ card.style.transform = ""; });
  });

  /* cursor glow + hero parallax layers, one lerped rAF loop */
  var glow = document.getElementById("glow");
  var layers = Array.prototype.slice.call(
    document.querySelectorAll("#heroArt [data-depth]"));
  var heroArt = document.getElementById("heroArt");
  var mx = innerWidth/2, my = innerHeight/2, gx = mx, gy = my, px = 0, py = 0;
  window.addEventListener("mousemove", function(ev){
    mx = ev.clientX; my = ev.clientY;
    glow.style.opacity = "1";
  }, {passive:true});
  (function loop(){
    gx += (mx - gx) * .08; gy += (my - gy) * .08;
    glow.style.transform = "translate(" + (gx - 280) + "px," + (gy - 280) + "px)";
    var tx = (mx / innerWidth - .5), ty = (my / innerHeight - .5);
    px += (tx - px) * .05; py += (ty - py) * .05;
    layers.forEach(function(el){
      var d = parseFloat(el.getAttribute("data-depth")) || 0;
      /* chips stay inside the safe area on phones: no parallax drift */
      el.style.translate = innerWidth <= 640 ? "" : (px * d) + "px " + (py * d) + "px";
    });

    requestAnimationFrame(loop);
  })();
})();
;
/* ===== v5 motion engine: reference elements, original code ===== */
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(pointer:fine)").matches;
  var $ = function(id){ return document.getElementById(id); };

  /* smooth eased scrolling (Lenis when the CDN loads, native otherwise) */
  var lenis = null;
  if (!reduced && typeof Lenis !== "undefined") {
    try {
      lenis = new Lenis({ duration: 1.35, smoothWheel: true,
        easing: function(t){ return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
      document.documentElement.style.scrollBehavior = "auto";
    } catch (e) { lenis = null; }
  }
  function scrollToEl(el){
    if (lenis) lenis.scrollTo(el, { offset: -64, duration: 1.5 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(ev){
      var id = a.getAttribute("href").slice(1);
      var el = id && document.getElementById(id);
      if (el) { ev.preventDefault(); scrollToEl(el); }
    });
  });
  var toTop = $("toTop");
  if (toTop) toTop.addEventListener("click", function(){
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  /* 1. preloader: marquee, % pill, welcome, curtain */
  var pre = $("preloader"), preTrack = $("preTrack");
  if (preTrack) {
    var seq = ["AI Video Creator","Automation Builder","Graphic Designer","Operations Lead"]
      .map(function(w){ return "<span>" + w + "</span><i>·</i>"; }).join("");
    preTrack.innerHTML = seq + seq;
  }
  function finishLoad(){
    document.body.classList.add("loaded");
    if (pre) { pre.classList.add("done"); setTimeout(function(){ pre.remove(); }, 1050); }
  }
  if (reduced || !pre) { finishLoad(); }
  else {
    var pct = $("prePct"), fill = $("preFill"), label = $("preLabel"), t0 = null;
    (function count(t){
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 900, 1);
      var e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(e * 100);
      if (pct) pct.textContent = v + "%";
      if (fill) fill.style.width = v + "%";
      if (p < 1) requestAnimationFrame(count);
      else {
        if (label) label.textContent = "WELCOME";
        if (pct) pct.textContent = "100%";
        pre.classList.add("welcome");
        setTimeout(finishLoad, 340);
      }
    })(performance.now());
    setTimeout(function(){ if (!document.body.classList.contains("loaded")) finishLoad(); }, 3200);
  }

  /* nav link text roll */
  document.querySelectorAll("nav a.link").forEach(function(a){
    var txt = a.textContent.trim();
    a.innerHTML = '<span class="roll"><span>' + txt + '</span><span aria-hidden="true">' + txt + "</span></span>";
  });

  /* 2. alternating role words, staggered letter roll */
  var rot = $("rotator");
  var roles = ["AI Video Creator","Automation Builder","Graphic Designer","Storyteller","Operations Lead"];
  function showRole(word, out){
    if (!rot) return;
    rot.setAttribute("aria-label", word);
    rot.innerHTML = word.split(" ").map(function(w){
      return '<span class="w">' + w.split("").map(function(c){
        return '<span class="ch' + (out ? " out" : "") + '">' + c + "</span>";
      }).join("") + "</span>";
    }).join(" ");
    rot.querySelectorAll(".ch").forEach(function(ch, i){
      ch.style.animationDelay = (i * 0.035) + "s";
    });
  }
  if (rot) {
    var ri = 0; showRole(roles[0], false);
    if (!reduced) setInterval(function(){
      showRole(roles[ri], true);
      setTimeout(function(){ ri = (ri + 1) % roles.length; showRole(roles[ri], false); }, 430);
    }, 3000);
  }

  /* reveal variants, alternating by position in each grid */
  document.querySelectorAll(".reveal").forEach(function(el, i){
    if (!el.dataset.rv) el.dataset.rv = ["up","left","zoom","right"][i % 4];
  });

  var ghostEls = [];

  /* about: word-by-word scrub */
  var aboutWords = [];
  var aboutText = $("about-text");
  if (aboutText && !reduced) {
    aboutText.querySelectorAll("p").forEach(function(p){
      p.innerHTML = p.textContent.split(/\s+/).filter(Boolean).map(function(w){
        return '<span class="w">' + w.replace(/&/g,"&amp;").replace(/</g,"&lt;") + "</span>";
      }).join(" ");
    });
    aboutWords = Array.prototype.slice.call(aboutText.querySelectorAll(".w"));
  }

  /* 5. skills accordion */
  document.querySelectorAll("#skills > div").forEach(function(group, gi){
    var h = group.querySelector("h4"), chips = group.querySelector(".chips");
    if (!h || !chips) return;
    group.classList.add("skill-panel");
    var head = document.createElement("button");
    head.type = "button"; head.className = "skill-head";
    head.setAttribute("aria-expanded", gi === 0 ? "true" : "false");
    head.innerHTML = "<span>" + h.textContent + '</span><span class="plus" aria-hidden="true">+</span>';
    var body = document.createElement("div"); body.className = "skill-body";
    var inner = document.createElement("div"); inner.appendChild(chips); body.appendChild(inner);
    group.innerHTML = ""; group.appendChild(head); group.appendChild(body);
    if (gi === 0) group.classList.add("open");
    chips.querySelectorAll("span").forEach(function(c, ci){
      c.style.animationDelay = (ci * 0.05) + "s";
    });
    head.addEventListener("click", function(){
      var open = group.classList.toggle("open");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* 7. projects horizontal carousel */
  var grid = $("projectgrid"), carIndex = 0, carCount = 0, track = null, dots = [];
  if (grid) {
    var cards = Array.prototype.slice.call(grid.children);
    carCount = cards.length;
    var viewport = document.createElement("div"); viewport.className = "carousel-viewport";
    track = document.createElement("div"); track.className = "carousel-track";
    cards.forEach(function(card, i){
      card.classList.add("slide"); card.classList.remove("reveal");
      var name = card.querySelector("b"), text = card.querySelector("p"), tags = card.querySelector(".tags");
      /* one specific diagram per system, labelled from its own
         description — no shared dashboard placeholder */
      var sysVisuals = [
        /* QA Master Tracking System */
        '<div class="viz"><p class="viz-label">QA queue · SLA enforcement</p>' +
        '<div class="viz-row"><span>Ticket in QA<small>regression tracking</small></span><span class="viz-tag ok">On track</span></div>' +
        '<div class="viz-row"><span>Stale ticket<small>no update from owner</small></span><span class="viz-tag warn">Flagged</span></div>' +
        '<div><div class="viz-row"><span>SLA window</span><span class="viz-tag">Google Chat alert</span></div>' +
        '<div class="viz-meter" style="margin-top:8px"><i style="width:72%"></i></div></div></div>',
        /* Hot Lead Sync and WaahApp Analyzer */
        '<div class="viz"><p class="viz-label">Overnight lead sync</p>' +
        '<div class="viz-flow"><span class="viz-node">WhatsApp lead</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">Gemini<small>classifies intent</small></span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">CRM<small>cross-checked</small></span></div>' +
        '<div class="viz-row"><span>Hot lead<small>ready for the sales team</small></span><span class="viz-tag hot">Hot</span></div>' +
        '<div class="viz-row"><span>New lead<small>shown on the web dashboard</small></span><span class="viz-tag">Synced</span></div></div>',
        /* Missed-call alert system */
        '<div class="viz"><p class="viz-label">Support call log</p>' +
        '<div class="viz-row"><span>Incoming call<small>unanswered</small></span><span class="viz-tag warn">Callback pending</span></div>' +
        '<div class="viz-row"><span>Google Chat space<small>flagged until someone calls back</small></span><span class="viz-tag">Alert sent</span></div>' +
        '<div class="viz-row"><span>Callback done<small>flag cleared automatically</small></span><span class="viz-tag ok">Cleared</span></div></div>',
        /* Demo reminder utility */
        '<div class="viz"><p class="viz-label">WhatsApp reminders</p>' +
        '<div class="viz-flow"><span class="viz-node">Demo booked</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">On the day</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node solid">10 min before</span></div>' +
        '<div class="viz-bubble">Your eSchoolApp demo is today. See you there!<small>WhatsApp · client reminder</small></div>' +
        '<div class="viz-row"><span>Sales team<small>alerted on every booking</small></span><span class="viz-tag ok">Alerted</span></div></div>',
        /* Subscriber email automation */
        '<div class="viz"><p class="viz-label">Automated email flow</p>' +
        '<div class="viz-flow"><span class="viz-node">New subscriber</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">Welcome mail</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">Product updates</span></div>' +
        '<div class="viz-row"><span>Flows run themselves<small>Google Apps Script</small></span><span class="viz-tag ok">Hands-off</span></div></div>',
        /* Expense entry and confirmation mails */
        '<div class="viz"><p class="viz-label">Expense entry</p>' +
        '<div class="viz-flow"><span class="viz-node">Form entry</span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">Serial number<small>assigned automatically</small></span><span class="viz-arrow">→</span>' +
        '<span class="viz-node">Confirmation mail</span></div>' +
        '<div class="viz-row"><span>Every entry numbered &amp; confirmed<small>no manual follow-up</small></span><span class="viz-tag ok">Automatic</span></div></div>',
        /* Lead data pipelines */
        '<div class="viz"><p class="viz-label">Public datasets → sales list</p>' +
        '<div class="viz-row"><span>Schools<small>collected &amp; cleaned</small></span><span class="viz-tag ok">Cleaned</span></div>' +
        '<div class="viz-row"><span>Coaching centres<small>duplicates removed</small></span><span class="viz-tag">Deduped</span></div>' +
        '<div class="viz-row"><span>Institutes<small>ready for sales outreach</small></span><span class="viz-tag">For outreach</span></div></div>',
        /* Multi-agent video pipeline */
        '<div class="viz"><p class="viz-label">One sheet, several AI agents</p>' +
        '<div class="viz-flow"><span class="viz-node solid">Google Sheet<small>Krishhh Tales hub</small></span></div>' +
        '<div class="viz-flow"><span class="viz-node">Topics</span><span class="viz-node">Scripts</span>' +
        '<span class="viz-node">Approvals</span><span class="viz-node">Schedule</span>' +
        '<span class="viz-node">Analytics</span></div>' +
        '<div class="viz-row"><span>Agents read &amp; update the same hub<small>no version chaos</small></span><span class="viz-tag ok">In sync</span></div></div>'
      ];
      var dash = sysVisuals[i % sysVisuals.length];
      card.innerHTML =
        '<div class="slide-text"></div>' +
        '<div class="proj-visual" aria-hidden="true">' + dash + "</div>";
      var st = card.querySelector(".slide-text");
      if (name) st.appendChild(name); if (text) st.appendChild(text); if (tags) st.appendChild(tags);
      track.appendChild(card);
    });
    viewport.appendChild(track); grid.appendChild(viewport);
    var ui = document.createElement("div"); ui.className = "carousel-ui";
    ui.innerHTML = '<button class="car-btn" type="button" aria-label="Previous project">&#8592;</button>' +
      '<button class="car-btn" type="button" aria-label="Next project">&#8594;</button>' +
      '<span class="car-dots"></span><span class="car-count"></span>';
    grid.appendChild(ui);
    var dotWrap = ui.querySelector(".car-dots"), countEl = ui.querySelector(".car-count");
    for (var d = 0; d < carCount; d++) {
      var dot = document.createElement("button");
      dot.type = "button"; dot.setAttribute("aria-label", "Go to project " + (d + 1));
      (function(idx){ dot.addEventListener("click", function(){ goCar(idx); }); })(d);
      dotWrap.appendChild(dot); dots.push(dot);
    }
    function goCar(i){
      carIndex = (i + carCount) % carCount;
      track.style.transform = "translateX(" + (-carIndex * 100) + "%)";
      dots.forEach(function(dot, di){ dot.classList.toggle("on", di === carIndex); });
      countEl.textContent = ("0" + (carIndex + 1)).slice(-2) + " / " + ("0" + carCount).slice(-2);
    }
    ui.children[0].addEventListener("click", function(){ goCar(carIndex - 1); });
    ui.children[1].addEventListener("click", function(){ goCar(carIndex + 1); });
    var startX = null;
    viewport.addEventListener("pointerdown", function(e){ startX = e.clientX; });
    viewport.addEventListener("pointerup", function(e){
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (Math.abs(dx) > 55) goCar(carIndex + (dx < 0 ? 1 : -1));
    });
    goCar(0);
  }

  /* resume download, built from this page's own content data */
  var resumeBtn = $("resumeBtn");
  if (resumeBtn && window.PORTFOLIO) resumeBtn.addEventListener("click", function(){
    var P = window.PORTFOLIO, lines = [];
    lines.push(P.name, P.role, P.location, P.contact.email + " | " + (P.contact.phone || ""), P.contact.linkedin, "", P.intro, "");
    lines.push("EXPERIENCE");
    (P.experience || []).forEach(function(e){
      lines.push("", e.title + " - " + (e.org || ""), e.when);
      (e.points || []).forEach(function(pt){ lines.push("  - " + pt); });
      if (e.text) lines.push("  " + e.text);
    });
    lines.push("", "EDUCATION");
    (P.education || []).forEach(function(e){ lines.push(e.title + " - " + (e.org || "") + " (" + e.when + ")"); });
    lines.push("", "CERTIFICATES");
    (P.certifications || []).forEach(function(c){ lines.push("  - " + c.name + " (" + c.issuer + ", " + c.when + ")"); });
    lines.push("", "ACHIEVEMENTS");
    (P.achievements || []).forEach(function(a){ lines.push("  - " + a); });
    var blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Kripal-Singh-Rathore-Resume.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  });

  /* footer local time (Ujjain / IST) */
  var clock = $("localTime");
  function tickClock(){
    if (!clock) return;
    try {
      clock.textContent = new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata"
      }).format(new Date());
    } catch (e) { clock.textContent = new Date().toLocaleTimeString(); }
  }
  tickClock(); setInterval(tickClock, 20000);

  /* 3 + 4. cursor halo, lerped hero tilt, scroll scrub engine */
  var cursor = $("cursor"), cursorLabel = $("cursorLabel");
  var heroArt = $("heroArt"), portrait = $("portrait");
  var heroLeft = document.querySelector(".hero-left"), heroRight = document.querySelector(".hero-right");
  var exp = $("exp"), tlMarker = null;
  if (exp) { tlMarker = document.createElement("span"); tlMarker.className = "tl-marker";
    tlMarker.setAttribute("aria-hidden", "true"); exp.appendChild(tlMarker); }
  var mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  var tx = 0, ty = 0, rx = 0, ry = 0, lastScroll = window.scrollY, velocity = 0;
  var parallaxImgs = Array.prototype.slice.call(
    document.querySelectorAll(".vid img, .art-card .media img"));
  if (fine && !reduced) {
    window.addEventListener("mousemove", function(e){
      mx = e.clientX; my = e.clientY;
      if (cursor) cursor.style.opacity = "1";
      var t = e.target;
      var hot = t.closest && t.closest("a,button,.vid,.skill-head,.car-btn");
      if (cursor) {
        cursor.classList.toggle("big", !!hot);
        cursorLabel.textContent = hot && hot.classList.contains("vid") ? "PLAY" : "";
      }
      if (heroArt) {
        var r = heroArt.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
        ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
      }
    }, { passive: true });
  }
  function clamp01(v){ return Math.max(0, Math.min(1, v)); }
  (function engine(t){
    requestAnimationFrame(engine);
    if (lenis) lenis.raf(t);
    var sy = window.scrollY;
    velocity += ((sy - lastScroll) - velocity) * 0.12; lastScroll = sy;
    if (cursor && fine && !reduced) {
      cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
      var half = cursor.classList.contains("big") ? 38 : 19;
      cursor.style.transform = "translate(" + (cx - half) + "px," + (cy - half) + "px)";
    }
    if (reduced) return;
    /* lerped 3D tilt on the grand subject */
    rx += (tx - rx) * 0.06; ry += (ty - ry) * 0.06;
    /* scroll storytelling: subject scrubs scale/position/crop out of hero.
       On phones the hero is stacked, so the scrub is off — sliding the
       text columns and figure past each other only made them collide. */
    var hp = innerWidth <= 640 ? 0 : clamp01(sy / (innerHeight * 0.95));
    if (portrait) portrait.style.transform =
      "perspective(950px) rotateY(" + (rx * 9) + "deg) rotateX(" + (-ry * 9) + "deg)" +
      " translateY(" + (hp * 130) + "px) scale(" + (1 - hp * 0.1) + ") rotate(" + (hp * -2.2) + "deg)";
    if (heroLeft) { heroLeft.style.transform = "translateY(" + (hp * -70) + "px)";
      heroLeft.style.opacity = String(1 - hp * 0.85); }
    if (heroRight) { heroRight.style.transform = "translateY(" + (hp * -110) + "px)";
      heroRight.style.opacity = String(1 - hp * 0.85); }
    /* marquee velocity skew */
    var marq = document.querySelector(".marquee");
    if (marq) marq.style.transform = "skewX(" + Math.max(-4, Math.min(4, velocity * -0.14)) + "deg)";
    /* ghost words drift across */
    ghostEls.forEach(function(g){
      var r = g.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var p = clamp01((innerHeight - r.top) / (innerHeight + r.height));
      g.style.transform = "translateX(" + ((p - 0.5) * -260) + "px)";
    });
    /* image parallax inside cards */
    parallaxImgs.forEach(function(img){
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.setProperty("--py", (p * -26) + "px");
    });
    /* about words light up with scroll */
    if (aboutWords.length && aboutText) {
      var ar = aboutText.getBoundingClientRect();
      var ap = clamp01((innerHeight * 0.88 - ar.top) / (ar.height + innerHeight * 0.35));
      var lit = Math.floor(ap * aboutWords.length);
      aboutWords.forEach(function(w, i){ w.classList.toggle("lit", i < lit); });
    }
    /* timeline glowing marker travels */
    if (exp && tlMarker) {
      var er = exp.getBoundingClientRect();
      var ep = clamp01((innerHeight * 0.62 - er.top) / Math.max(er.height, 1));
      tlMarker.style.top = (ep * er.height) + "px";
      exp.style.setProperty("--tl-fill", (ep * er.height) + "px");
    }
  })(performance.now());
})();
;
/* Moving purple graph behind the view counters (decorative). */
(function(){
  "use strict";
  var cv = document.getElementById("reachGraph");
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext("2d");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size(){
    var r = cv.parentElement.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  size();
  window.addEventListener("resize", function(){
    size(); draw(window.performance ? performance.now() : 0);
  });
  function wave(x, t){
    return Math.sin(x * 0.006 + t * 0.00045) * 0.34 +
           Math.sin(x * 0.0021 - t * 0.00028) * 0.42 +
           Math.sin(x * 0.013 + t * 0.0009) * 0.14;
  }
  function draw(t){
    ctx.clearRect(0, 0, W, H);
    /* faint grid */
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    var gx, gy;
    for (gx = 0; gx <= W; gx += 72) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (gy = 0; gy <= H; gy += 56) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    var base = H * 0.44, amp = H * 0.30, x, y;
    /* moving bars rising from the bottom, purple on black */
    var bw = 26, gap = 20;
    for (x = 6; x < W; x += bw + gap) {
      var bh = H * (0.16 + 0.30 * (0.5 + 0.5 * wave(x + 90, t)) + 0.22 * (x / W));
      var bg = ctx.createLinearGradient(0, H - bh, 0, H);
      bg.addColorStop(0, "rgba(139,92,246,0.42)");
      bg.addColorStop(1, "rgba(139,92,246,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(x, H - bh, bw, bh);
      ctx.fillStyle = "rgba(196,181,253,0.55)";
      ctx.fillRect(x, H - bh, bw, 2.5);
    }
    /* area fill */
    var grad = ctx.createLinearGradient(0, base - amp, 0, H * 0.92);
    grad.addColorStop(0, "rgba(167,139,250,0.20)");
    grad.addColorStop(0.55, "rgba(167,139,250,0.08)");
    grad.addColorStop(1, "rgba(167,139,250,0)");
    ctx.beginPath();
    for (x = 0; x <= W; x += 6) {
      y = base - (wave(x, t) * 0.5 + (x / W) * 0.55) * amp;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    /* glowing line */
    ctx.beginPath();
    for (x = 0; x <= W; x += 6) {
      y = base - (wave(x, t) * 0.5 + (x / W) * 0.55) * amp;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.92)";
    ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.shadowBlur = 20;
    ctx.stroke();
    ctx.shadowBlur = 0;
    /* travelling pulse dot */
    var px = ((t * 0.045) % (W + 120)) - 60;
    if (px >= 0 && px <= W) {
      var py = base - (wave(px, t) * 0.5 + (px / W) * 0.55) * amp;
      ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0,0,0,0)"; ctx.shadowBlur = 0;
      ctx.fill(); ctx.shadowBlur = 0;
    }
    /* second, quieter echo line */
    ctx.beginPath();
    for (x = 0; x <= W; x += 8) {
      y = base + H * 0.1 - (wave(x + 240, t) * 0.38 + (x / W) * 0.4) * amp;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(167,139,250,0.60)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  draw(0);
  if (reduced) return;
  var running = true, raf = null;
  function frame(t){ if (!running) return; draw(t || 0); raf = requestAnimationFrame(frame); }
  if (window.IntersectionObserver) {
    new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(frame); }
        else if (!e.isIntersecting && running) { running = false; if (raf) cancelAnimationFrame(raf); }
      });
    }, { threshold: 0.02 }).observe(cv.parentElement);
  }
  raf = requestAnimationFrame(frame);
})();
;
/* Hook reveal: normal photo first, multihands transformation a few
   seconds after the preloader lifts; replays when the hero is
   scrolled away from and back to. Reduced motion keeps the
   multihands version from the start (this script does nothing). */
(function(){
  "use strict";
  var art = document.getElementById("heroArt");
  if (!art) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var timer = null, revealed = false, started = false, left = false;
  function clearTimer(){ if (timer) { clearTimeout(timer); timer = null; } }
  function reveal(){
    timer = null;
    if (revealed) return;
    revealed = true;
    art.classList.add("multi-on");
  }
  function schedule(ms){ clearTimer(); timer = setTimeout(reveal, ms); }
  function reset(){
    clearTimer();
    revealed = false;
    art.classList.add("hook-reset");
    art.classList.remove("multi-on");
    art.classList.add("hook-armed");
    void art.offsetWidth;
    art.classList.remove("hook-reset");
  }
  reset();
  function begin(){
    if (started) return;
    started = true;
    schedule(2600);
  }
  if (document.body.classList.contains("loaded")) begin();
  else {
    var mo = new MutationObserver(function(){
      if (document.body.classList.contains("loaded")) { mo.disconnect(); begin(); }
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    setTimeout(begin, 4200);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.intersectionRatio < 0.08) {
          if (revealed || timer) { left = true; reset(); }
        } else if (e.intersectionRatio > 0.45 && left) {
          left = false;
          schedule(2200);
        }
      });
    }, { threshold: [0, 0.08, 0.45, 0.7] }).observe(art);
  }
})();

/* 8. toolstack physics spheres (self-contained) */
  var __reduced = (typeof reduced !== "undefined") ? reduced : false;
  var __q = (typeof $ !== "undefined") ? $ : function(id){ return document.getElementById(id); };
/* 8. toolstack physics spheres */
  var canvas = __q("spheres");
  if (canvas) {
    var tools = ["ElevenLabs","Flow","Gemini","Meta AI","Canva","CapCut","ffmpeg","Python",
      "Apps Script","Selenium","OpenCV","Sheets","WhatsApp API","WordPress","YouTube","Meta Suite",
      "Google Docs","Google Slides","Google Forms","Google Chat","Google Drive","Google Vids",
      "ChatGPT","Claude","Veo","Kling","Runway","Muse","Antigravity","HTML/CSS","GSAP","Google Play Console"];
    var ctx = canvas.getContext("2d"), W = 0, H = 0, balls = [], pointer = { x: -999, y: -999 };
    var tones = [[245,166,35],[224,122,63],[255,201,94],[92,26,18],[201,106,58],[255,170,80]];
    function sizeCanvas(){
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed(){
      balls = tools.map(function(name, i){
        var rad = (W < 640 ? 17 : 32) + (name.length % 5) * 3;
        return { name: name, r: rad,
          x: rad + Math.random() * Math.max(W - rad * 2, 10),
          y: -rad - i * 46, vx: (Math.random() - .5) * 2, vy: Math.random() * 2,
          tone: tones[i % tones.length] };
      });
    }
    sizeCanvas(); seed();
    var resizeT;
    window.addEventListener("resize", function(){
      clearTimeout(resizeT); resizeT = setTimeout(function(){ sizeCanvas(); seed(); }, 220);
    });
    canvas.addEventListener("pointermove", function(e){
      var r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    });
    canvas.addEventListener("pointerleave", function(){ pointer.x = -999; pointer.y = -999; });
    canvas.addEventListener("pointerdown", function(e){
      var r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
      balls.forEach(function(b){
        var dx = b.x - px, dy = b.y - py, dist = Math.hypot(dx, dy) || 1;
        if (dist < 190) { b.vx += dx / dist * 7; b.vy += dy / dist * 7 - 3; }
      });
    });
    var spheresVisible = false;
    new IntersectionObserver(function(es){ spheresVisible = es[0].isIntersecting; })
      .observe(canvas);
    (function physics(){
      requestAnimationFrame(physics);
      if (!spheresVisible || !W) return;
      ctx.clearRect(0, 0, W, H);
      balls.forEach(function(b){
        if (!__reduced) {
          b.vy += 0.32; b.vx *= 0.995; b.vy *= 0.998;
          var dx = b.x - pointer.x, dy = b.y - pointer.y, dist = Math.hypot(dx, dy);
          if (dist < b.r + 74 && dist > 0.1) {
            var f = (b.r + 74 - dist) / (b.r + 74) * 1.15;
            b.vx += dx / dist * f; b.vy += dy / dist * f;
          }
          b.x += b.vx; b.y += b.vy;
          if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.72; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.72; }
          if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy) * 0.62; b.vx *= 0.94; }
          if (b.y < b.r && b.vy < 0 && b.y > -b.r) { /* allow entry drop */ }
        } else if (b.y < H - b.r) { b.y = H - b.r - (balls.indexOf(b) % 3) * 8; }
      });
      for (var i = 0; i < balls.length; i++) for (var j = i + 1; j < balls.length; j++) {
        var a = balls[i], c = balls[j];
        var ddx = c.x - a.x, ddy = c.y - a.y, dd = Math.hypot(ddx, ddy), min = a.r + c.r;
        if (dd > 0.1 && dd < min) {
          var push = (min - dd) / 2, nx = ddx / dd, ny = ddy / dd;
          a.x -= nx * push; a.y -= ny * push; c.x += nx * push; c.y += ny * push;
          var rvx = c.vx - a.vx, rvy = c.vy - a.vy, vn = rvx * nx + rvy * ny;
          if (vn < 0) { a.vx += vn * nx * 0.8; a.vy += vn * ny * 0.8;
                        c.vx -= vn * nx * 0.8; c.vy -= vn * ny * 0.8; }
        }
      }
      balls.forEach(function(b){
        var g = ctx.createRadialGradient(b.x - b.r * .38, b.y - b.r * .42, b.r * .12,
          b.x, b.y, b.r);
        g.addColorStop(0, "rgba(255,243,214,.96)");
        g.addColorStop(.32, "rgba(" + b.tone.join(",") + ",.94)");
        g.addColorStop(1, "rgba(43,16,8,.96)");
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = g; ctx.shadowColor = "rgba(245,166,35,.4)"; ctx.shadowBlur = 22;
        ctx.fill(); ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.ellipse(b.x - b.r * .36, b.y - b.r * .46, b.r * .3, b.r * .16, -0.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill();
        ctx.fillStyle = "#fff7e8"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        var words = b.name.split(" "), lines = [b.name];
        if (words.length > 1 && b.name.length > 9) {
          var best = 1, bestDiff = 1e9;
          for (var wi = 1; wi < words.length; wi++) {
            var l1 = words.slice(0, wi).join(" "), l2 = words.slice(wi).join(" ");
            var d = Math.abs(l1.length - l2.length);
            if (d < bestDiff) { bestDiff = d; best = wi; }
          }
          lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
        }
        var fs = Math.max(10, b.r * 0.31);
        ctx.font = "800 " + fs + "px Manrope, sans-serif";
        var widest = function(){ return Math.max.apply(null, lines.map(function(l){ return ctx.measureText(l).width; })); };
        while (fs > 8 && widest() > b.r * 1.72) { fs -= 0.5; ctx.font = "800 " + fs + "px Manrope, sans-serif"; }
        if (lines.length === 1) ctx.fillText(lines[0], b.x, b.y);
        else {
          ctx.fillText(lines[0], b.x, b.y - b.r * .21);
          ctx.fillText(lines[1], b.x, b.y + b.r * .22);
        }
      });
    })();
  }
