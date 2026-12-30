/*
  ============================================================
  ALL PORTFOLIO CONTENT LIVES IN THIS ONE FILE.
  Any person or AI can update the site by editing only this file.
  - Add a video: copy one { ... } line inside the right list and change the id/title.
    The id is the 11-character part of the YouTube link
    (youtube.com/watch?v=THIS_PART  or  youtube.com/shorts/THIS_PART).
  - Add an achievement: add a line to "achievements".
  - Text in [square brackets] is a placeholder for Kripal to fill in.
  Keep facts true. Do not invent numbers, clients or awards.
  ============================================================
*/
window.PORTFOLIO = {
  name: "Kripal Singh Rathore",
  role: "AI Video Creator & Graphic Designer",
  // Shown as chips under the name: the many hats.
  hats: ["AI video creator", "Graphic designer", "Automation builder (Apps Script, Python)", "Technical support manager", "Marketing & growth"],
  location: "Ujjain, Madhya Pradesh, India",
  // Highlighted in the hero and in its own band.
  currentJob: {
    title: "Technical Support Manager",
    company: "MR Softwares",
    product: "eSchoolApp, school ERP used across India",
    since: "Oct 2022",
    text: "I lead technical support for eSchoolApp, build the automations my support and sales teams use every day, and make the brand's marketing videos."
  },
  intro:
    "I write, direct and produce story-led AI videos from script to final edit: voice, frames, motion, sound design and the hook in the first second. I also build the automations that run a support and sales team, so I think like a creator and work like an engineer.",

  contact: {
    email: "[your email]",
    phone: "[your phone]",
    linkedin: "", // e.g. https://www.linkedin.com/in/your-name
    resume: ""    // link to a PDF resume, if any
  },

  // Live numbers. Last checked: 30 Dec 2026 (YouTube Studio).
  stats: [
    { value: "5.1M+", label: "Facebook views in 30 days (30 Nov to 29 Dec 2026)", platform: "Facebook" },
    { value: "3.1M+", label: "people reached on Facebook in the same 30 days", platform: "Facebook" },
    { value: "24.5K+", label: "new Facebook followers in 30 days", platform: "Facebook" },
    { value: "1.5 lakh+", label: "YouTube views on Krishhh Tales in the last 28 days", platform: "YouTube" },
    { value: "3.9 lakh+", label: "Instagram accounts reached in one week (20 to 26 Dec 2026)", platform: "Instagram" },
    { value: "65K+", label: "views on my best YouTube Short", platform: "YouTube" }
  ],
  // Numbers checked 30 Dec 2026 in YouTube Studio, Meta Business Suite and Instagram.
  statsNote: "Krishhh Tales, my own channel, started 28 Nov 2026. Instagram: 3,527 followers, YouTube: 263 subscribers (30 Dec 2026).",

  // Big 16:9 videos shown at the top of the work section.
  featured: [
    { id: "n39vFUnuOqU", title: "यमलोक के 16 नगर | Full film", note: "9-minute cinematic 3D journey through the 16 cities of Yamlok (Garuda Purana), later cut into a 10-part Shorts series.", channel: "Krishhh Tales" },
    { id: "UuWeDUq_bW0", title: "मौत के बाद के 365 दिन | गरुड़ पुराण", note: "Long-form story film. Its Shorts pulled 1 lakh+ views between them.", channel: "Krishhh Tales" }
  ],

  // Vertical Shorts / Reels. Ordered best first.
  shorts: [
    { id: "YMLHnKBndOw", title: "मौत के बाद आत्मा पहले कहाँ जाती है?", views: "65.6K views", channel: "Krishhh Tales" },
    { id: "nm2pAArEMxo", title: "यमलोक का रास्ता: 1 साल, 16 नगर", views: "35.6K views", channel: "Krishhh Tales" },
    { id: "kTeFuScuFSI", title: "यमराज किसके पैर धोते हैं?", views: "10.3K views", channel: "Krishhh Tales" },
    { id: "9nXfRUXM3H8", title: "काशी में चित्रगुप्त हिसाब क्यों नहीं लिखते?", views: "6.3K views", channel: "Krishhh Tales" },
    { id: "-6n-w491Ud8", title: "मौत के साढ़े पाँच महीने बाद क्या होता है?", views: "4.3K views", channel: "Krishhh Tales" },
    { id: "6Vg9wVAvRCQ", title: "रावण को राम ने नहीं बाँधा था", views: "1.7K views", channel: "Krishhh Tales" },
    { id: "loyg_IXVrks", title: "गांधारी ने कृष्ण को श्राप क्यों दिया? (puppet style)", views: "2.8K views", channel: "Krishhh Tales" },
    { id: "G0M222sKftc", title: "अर्जुन के रथ पर हनुमान जी क्यों थे? (3D)", views: "", channel: "Krishhh Tales" }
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

  // Videos stored in this repo (folder: videos/). For files from Drive that aren't on YouTube.
  // file: path inside the repo, poster: optional image, vertical: true for 9:16.
  // Leave the list empty until the files are uploaded.
  localVideos: [
    // { file: "videos/school-leaders-collage.mp4", poster: "videos/school-leaders-collage.jpg", title: "School leaders on eSchoolApp", note: "Testimonial collage", vertical: true }
  ],

  // Projects outside video: tools and systems I built.
  projects: [
    { name: "QA Master Tracking System", tag: "Google Apps Script", text: "QA tracker with SLA enforcement, stale-ticket detection, regression tracking, a performance dashboard and Google Chat alerts." },
    { name: "Hot Lead Sync & WaahApp Analyzer", tag: "Python · Apps Script · Gemini", text: "Pulls WhatsApp leads, cross-checks them with the CRM, classifies them with Gemini, syncs hot leads overnight and shows them on a web dashboard for the sales team." },
    { name: "Missed-call alert system", tag: "Apps Script · Google Chat", text: "Reads call records and flags every unanswered support call in a Google Chat space until someone calls back." },
    { name: "Demo reminder utility", tag: "WhatsApp Business API · Apps Script", text: "Sends clients WhatsApp reminders when a demo is booked, on the day and 10 minutes before, and alerts the sales team." },
    { name: "Subscriber email automation", tag: "Google Apps Script", text: "Automated email flows for product subscribers." },
    { name: "Expense entry & confirmation mails", tag: "Google Forms · Apps Script", text: "Gives every expense form entry a serial number and sends a confirmation email automatically." },
    { name: "Lead data pipelines", tag: "Python · scraping", text: "Collects and cleans public datasets of schools, coaching centres and institutes for sales outreach." },
    { name: "Multi-agent video pipeline", tag: "AI agents · Google Sheets", text: "One Google Sheet hub that several AI agents read and update: topics, scripts, approvals, posting schedule and analytics for Krishhh Tales." }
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
    { group: "Design & edit", items: ["Short-form editing", "Thumbnail & poster design", "Kinetic captions", "3D / anime / paper-cut looks", "Sound design", "ffmpeg"] },
    { group: "Content & growth", items: ["Hindi & English scripting", "Hooks & retention", "YouTube Studio", "Meta Business Suite", "Buffer scheduling", "Series planning"] },
    { group: "Tech", items: ["Google Apps Script automation", "WhatsApp Business API", "Google Play Console", "School ERP (QA & support)"] }
  ],

  experience: [
    { when: "Nov 2026 – now", title: "Creator, Krishhh Tales", text: "My own Hindi mythology and mystery story channel on YouTube, Instagram and Facebook. Every video is scripted, voiced, generated and edited by me with AI tools." },
    { when: "Oct 2022 – now", title: "Technical Support Manager, MR Softwares (eSchoolApp)", text: "Lead technical support and QA for eSchoolApp schools across India, build support and sales automations, and make eSchoolApp's marketing videos and reels." }
  ],

  // Add certificates, awards, milestones here. Keep them true.
  achievements: [
    "Krishhh Tales reached 5.1M+ Facebook views and 24.5K+ new Facebook followers in its first 30 days.",
    "Took Krishhh Tales from 0 to 1.5 lakh+ monthly YouTube views within about a month of starting.",
    "Built a 10-part Shorts series (यमलोक के 16 नगर) from one long-form film.",
    "[Add a certificate, award or milestone]"
  ],

  links: [
    { label: "MR Softwares", url: "https://mrsoftwares.in" },
    { label: "Krishhh Tales on YouTube", url: "https://www.youtube.com/@krishhhtales" },
    { label: "Krishhh Tales on Instagram", url: "https://www.instagram.com/krishhhtales/" },
    { label: "eSchoolApp on YouTube", url: "https://www.youtube.com/@eSchoolApp" }
  ]
};
