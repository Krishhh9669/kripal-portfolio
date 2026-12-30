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
    "My work spans eSchoolApp for school management, SCS for High Court cause lists and case information, Shramdoot for HR and payroll, and WaahApp for WhatsApp marketing and automation. I handle client demos, user training, onboarding and implementation, and stay involved in client relationships, lead generation and sales. I previously led support operations; since June 2026, my work has included revenue generation and sales conversion, working alongside the support team.",
    "I coordinate with teams and external providers on WhatsApp Business API, payment gateways, SMS, GPS, telecalling and courier integrations. My payment-integration work includes NTT DATA Payment Services, GrayQuest and ICICI Bank. School ERP delivery also includes data migration and hands-on GPS tracker installations.",
    "I automate practical workflows using Python, Selenium, Google Sheets and Apps Script. My projects include demo-kit dispatch and shipment tracking with Google Chat notifications, data-extraction workflows and an OpenCV face-cropping tool. I also handle day-to-day courier operations.",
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

  // Reach: views read from each platform's own dashboard on 30 December 2026
  // (Meta Business Suite > Insights > Results, "This year" 1 Jan - 30 Dec 2026, Pacific time;
  // YouTube figure is the public channel total). Numbers keep growing: re-read and update.
  reach: {
    total: 6201055,
    totalLabel: "views across Facebook, Instagram and YouTube since Krishhh Tales started on 28 Nov 2026",
    badge: "Still counting",
    stats: [
      { value: "5,161,659", label: "Facebook views", platform: "Facebook" },
      { value: "884,000", label: "Instagram views", platform: "Instagram" },
      { value: "155,396", label: "YouTube views", platform: "YouTube" },
      { value: "3,181,536", label: "people reached on Facebook in 30 days", platform: "Facebook" },
      { value: "65.6K", label: "views on my best YouTube Short", platform: "YouTube" },
      { value: "28,800+", label: "people following across all three", platform: "All" }
    ],
    note: "Read on 30 Dec 2026 from Meta Business Suite insights (1 Jan to 30 Dec 2026) and the YouTube channel page. The page shows a live snapshot; the real totals keep growing every day."
  },

  // Journey: how far the Krishhh Tales channels have come. Every figure below was read
  // from the public channel and profile pages on 30 December 2026; re-read the same
  // pages to update them. Instagram and Facebook view totals are in "reach" above.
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
    note: "Public counts on 30 December 2026. Instagram and Facebook view totals from their own insights are in the reach strip at the top."
  },

  // Big 16:9 videos shown at the top of the work section.
  featured: [
    { id: "n39vFUnuOqU", title: "यमलोक के 16 नगर | Full film", note: "9-minute cinematic 3D journey through the 16 cities of Yamlok (Garuda Purana), later cut into a 10-part Shorts series.", channel: "Krishhh Tales" },
    { id: "UuWeDUq_bW0", title: "मौत के बाद के 365 दिन | गरुड़ पुराण", note: "Long-form story film, later cut into a series of Shorts.", channel: "Krishhh Tales" }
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

  // Instagram posts, rendered as real Instagram embeds.
  // id = the shortcode after /p/ in the URL.
  instagram: [
    { id: "Df6Auy3qwaz", url: "https://www.instagram.com/p/Df6Auy3qwaz/", type: "reel", h: 1.18, account: "eschoolapp_",
      title: "Voucher Module: where the fee money actually went",
      note: "Product reel for eSchoolApp's Voucher Module: every expense - cash, bank, transfer - recorded and searchable, sitting next to fee collection." },
    { id: "DhfnWBlJ9vc", url: "https://www.instagram.com/p/DhfnWBlJ9vc/", type: "reel", h: 1.16, account: "eschoolapp_",
      title: "Degree hai, par teaching skill?",
      note: "Teacher-hiring reel with Dr Som Prakash: degree versus skill in the classroom, built around his book Beyond Chalk & Talk." },
    { id: "DaABVyiConw", url: "https://www.instagram.com/p/DaABVyiConw/", type: "reel", h: 0.94, account: "eschoolapp_",
      title: "Your ITI deserves a website",
      note: "Institute-website promo: an ITI needs more than a name online." },
    { id: "DaACSb8gtX0", url: "https://www.instagram.com/p/DaACSb8gtX0/", type: "reel", h: 0.91, account: "eschoolapp_",
      title: "Simplify stock, save time, reduce losses",
      note: "Inventory and stock module reel for school stores." },
    { id: "DetbDnvEZtw", url: "https://www.instagram.com/p/DetbDnvEZtw/", type: "post", h: 0.91, account: "eschoolapp_",
      title: "Vijayadashami 2025",
      note: "Festival creative: conquer school management challenges with eSchoolApp." },
    { id: "DfLqaPpD2TP", url: "https://www.instagram.com/p/DfLqaPpD2TP/", type: "reel", h: 0.91, account: "eschoolapp_",
      title: "Stop chasing fees. Start automating them.",
      note: "Fee-mandate explainer: one recurring payment authorisation, monthly auto-debit and receipts generated for parents." },
    { id: "Dhkw8LZFBIj", url: "https://www.instagram.com/p/Dhkw8LZFBIj/", type: "reel", h: 1.19, account: "scsapp_mrs",
      title: "Never miss a High Court case update",
      note: "SCSApp reel: High Court case updates and hearing reminders a day in advance on WhatsApp, email and the app." },
    { id: "DfJFn3fCcCd", url: "https://www.instagram.com/p/DfJFn3fCcCd/", type: "reel", h: 0.97, account: "scsapp_mrs",
      title: "One missed listing. One missed hearing.",
      note: "Cause-list reel: court room and item number for your listed matters, pushed to WhatsApp." },
    { id: "DfEP_x0AGlB", url: "https://www.instagram.com/p/DfEP_x0AGlB/", type: "reel", h: 0.97, account: "scsapp_mrs",
      title: "Tomorrow's cause list, without the PDF",
      note: "SCS reel: only your listed matters delivered automatically, instead of scrolling through cause-list PDFs." }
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
    { group: "Design & edit", items: ["Short-form editing", "Thumbnail & poster design", "Kinetic captions", "3D / anime / paper-cut looks", "Sound design", "Canva", "CapCut", "ffmpeg"] },
    { group: "Content & growth", items: ["Hindi & English scripting", "Hooks & retention", "YouTube Studio", "Meta Business Suite", "Social Media Marketing", "Series planning"] },
    { group: "Operations & delivery", items: ["Operations Management", "ERP implementation & training", "Team leadership", "Client onboarding & success", "Lead generation", "QA testing", "WordPress", "Google Workspace"] },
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
        "Python, Selenium, Google Sheets and Apps Script for data-extraction and operations automation, including demo-kit dispatch and shipment updates, plus OpenCV image-processing workflows.",
        "Product content planning and creation, social media, website checks and WordPress, app testing, Google Play listings and deployment."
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
      text: "Business and commerce, studied alongside ERP implementation, operations and automation work."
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
    { name: "Software Testing Tutorial", issuer: "Great Learning", when: "Aug 2024" }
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
    { label: "eSchoolApp on YouTube", url: "https://www.youtube.com/@eSchoolApp" }
  ]
};
