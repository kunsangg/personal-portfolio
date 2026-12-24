// This is the only file you need to edit. Change the text between the quotes, save, refresh.
// Leave a value as "" (or a list as []) to hide that part of the site.
window.SITE = {
  palette: "founder",              // "founder" (black, white, stone), "pine", "lagoon" or "plum"
  theme: "light",                  // what visitors see first: "light" or "dark"

  // The floating tiles. Put each official logo file in images/logos and write its path in logo,
  // e.g. logo: "images/logos/claude.svg". Until then the tile shows the name.
  aiTools: [
    { name: "Claude", logo: "images/logos/claude.png", rounded: true },
    { name: "ChatGPT", logo: "images/logos/chatgpt.png" },
    { name: "Dio", logo: "images/project-logos/dio-tile.svg" },
  ],

  // Cursors that wander the page like people editing with you. "says" is what they sometimes comment. [] removes them.
  peers: [
    { name: "Claude", says: ["Build passed", "Cleaner now"] },
    { name: "ChatGPT", says: ["Another idea", "Try this line"] },
    { name: "Dio", says: ["Listening", "Reminder set"] },
  ],

  name: "Kunsang Dorjay",
  email: "founder@teoor.tech",
  photo: "",                       // e.g. "images/me.jpg" (square works best)

  currently: { label: "Founder & CEO at", name: "Teoor", url: "https://www.teoor.tech" },
  headline: "I build AI products and ship them.",
  // Add lines here, like ["Second line.", "Third line."], to make the headline roll through them.
  moreHeadlines: [],
  intro: [
    "Founder, designer and developer, working from Darjeeling and Sikkim.",
    "Building Teoor for CA firms while studying computer science at SMIT.",
  ],

  // The cards. The first three share a row, the rest sit in pairs.
  // logo fills the card on the tile colour, logoWidth is its size. image is the screenshot shown when a card is opened.
  // url and code add buttons, award adds a line under the title. The full case studies are in cases.js, matched by id.
  projects: [
    { id: "deexen-ai", title: "Deexen AI", type: "AI development platform", year: "2026", logo: "images/project-logos/deexen-ai.png", logoWidth: "62%", tile: "#ffffff", image: "", url: "", code: "https://github.com/kunsangg/deexen-ai",
      award: "Founded at 19, incubated at the Atal Incubation Centre, SMIT",
      text: "A place to build, debug, learn and deploy, with AI help at each step. I founded it at 19 and led a team of 12." },
    { id: "teoor", title: "Teoor", type: "GST reconciliation for CA firms", year: "2026", logo: "images/project-logos/teoor.png", logoWidth: "62%", tile: "#fdf7f4", image: "images/projects/teoor.jpg", url: "https://www.teoor.tech", code: "",
      award: "Part of Microsoft for Startups",
      text: "Teoor matches purchase registers with GSTR-2B, shows why an invoice doesn't match, and drafts the supplier follow-up. Now running free 30-day pilots with CA firms." },
    { id: "nagi", title: "Nagi Research", type: "AI research workspace", year: "2026", logo: "images/project-logos/nagi.png", logoWidth: "42%", tile: "#eaf3fd", image: "images/projects/nagi.jpg", url: "https://nagi-ai-mvp.vercel.app", code: "https://github.com/kunsangg/nagi.ai-mvp-",
      award: "Built solo, accepted into Claude for Startups",
      text: "Finds the papers that matter, maps how they connect, spots gaps and helps draft the literature review. Piloting at SMIT." },
    { id: "sign-language", title: "Sign Language Translator", type: "Computer vision and machine learning", year: "2025 to now", logo: "images/project-logos/sign-language.svg", logoWidth: "25%", tile: "#232c63", image: "", url: "", code: "https://github.com/kunsangg/sign-language-translator",
      award: "",
      text: "Reads American Sign Language from a webcam and shows it as live subtitles. MediaPipe tracks the hands and body, and a neural network trained on the movements recognises each sign." },
    { id: "medi-os", title: "MEDI-OS", type: "Patient intake kiosk", year: "2026", logo: "images/project-logos/medi-mark.svg", logoWidth: "25%", tile: "#f7f2e6", image: "images/projects/medi-os.jpg", url: "https://demo-kioski.vercel.app", code: "https://github.com/kunsangg/demo-kioski",
      award: "Cleared the internal SIH selection, ranked 22nd of 69 teams",
      text: "Kiosk software for Indian hospitals. Patients answer a few calm questions by speaking or tapping before they see the doctor. It took our team through the internal selection for Smart India Hackathon." },
  ],

  about: {
    title: "Builder, designer, founder.",
    text: [
      "I'm a computer science student from Darjeeling who builds AI products end to end: the idea, the interface and the code.",
      "I don't wait for things to be perfect. I ship, learn and improve. Right now that means Teoor, which helps CA firms close GST reconciliation without the spreadsheet chase.",
    ],
    // Each one links to where it can be checked.
    highlights: [
      { icon: "press", chip: "Press", pinned: true, title: "Featured in Business of India", text: "An interview about building Nagi, starting Deexen AI at 19, and making AI products from Darjeeling for the world.", url: "https://www.businessofindia.io/p/creating-a-pathway-towards-research-os-with-ai" },
      { mark: "images/project-logos/nagi.png", tile: "#eaf3fd", chip: "Accepted", title: "Nagi accepted into Claude for Startups", text: "An AI research workspace I built solo.", url: "https://nagi-ai-mvp.vercel.app" },
      { mark: "images/project-logos/teoor-icon.png", tile: "#100f0f", fit: "100%", chip: "Program", title: "Teoor is part of Microsoft for Startups", text: "Joined in December 2026. Next up: Imagine Cup 2027.", url: "https://www.linkedin.com/feed/update/urn:li:activity:7541392156582682624/" },
      { mark: "images/project-logos/deexen-ai.png", tile: "#ffffff", fit: "82%", chip: "Age 19", title: "Founded Deexen AI at 19", text: "Led a team of 12 and was incubated at the Atal Incubation Centre, SMIT.", url: "https://github.com/kunsangg/deexen-ai" },
      { mark: "images/project-logos/medi-mark.svg", tile: "#f7f2e6", chip: "22 of 69", title: "Cleared the internal selection for Smart India Hackathon", text: "Ranked 22nd of 69 teams with MEDI-OS, a patient intake kiosk.", url: "https://demo-kioski.vercel.app" },
      { icon: "people", chip: "Pilot", title: "First CA firm in the Teoor pilot", text: "V S Charan & Co is testing Teoor in day-to-day practice.", url: "https://www.linkedin.com/feed/update/urn:li:activity:7533524325283500032/" },
      { mark: "images/logos/lvlup.png", tile: "#1c1326", fit: "70%", chip: "Selected", title: "Selected for the LvlUp Labs Flagship Program", text: "Turned it down to keep Teoor bootstrapped and focused on customers.", url: "https://www.linkedin.com/feed/update/urn:li:activity:7540257175449972736/" },
    ],
    experience: [
      { mark: "images/project-logos/teoor-icon.png", tile: "#100f0f", fit: "100%", place: "Teoor", role: "Founder & CEO", years: "Oct 2026 to now", url: "https://www.teoor.tech", text: "Leading product, talking to CA firms across India and building a seven-person team across India and Indonesia." },
      { mark: "images/project-logos/nagi.png", tile: "#eaf3fd", place: "Nagi", role: "Founder, built solo", years: "Jun 2026 to now", url: "https://nagiai.vercel.app", text: "An AI research tool that finds the papers that matter and helps students understand them. Piloting at SMIT." },
      { mark: "images/project-logos/deexen-ai.png", tile: "#ffffff", fit: "82%", place: "Deexen AI", role: "Founder, at 19", years: "Jan to Jun 2026", url: "https://github.com/kunsangg/deexen-ai", text: "Set the product vision and technical direction for an AI-powered code editor, and led the team building it." },
      { mark: "images/logos/inquisitech.png", tile: "#5a52bf", fit: "106%", place: "InQuisiTech", role: "User Experience Design Intern", years: "Sep to Dec 2025", url: "images/certificates/inquisitive-mindspace.jpg", text: "Designed interfaces for live projects and took responsive layouts from brief to handoff." },
    ],
    team: [
      { mark: "images/logos/claude.png", fit: "100%", name: "Claude", role: "Code", text: "Builds and reviews with me, from first prototype to final fix." },
      { mark: "images/logos/chatgpt.png", tile: "#ffffff", fit: "58%", name: "ChatGPT", role: "Ideas", text: "Where I think out loud, question a plan and find the words." },
      { mark: "images/project-logos/dio.svg", tile: "#5b3be8", name: "Dio", role: "Voice assistant", text: "My own personal voice assistant. I talk, Dio listens." },
    ],
    builds: [
      { mark: "images/project-logos/fitcritique.svg", tile: "#e5483a", title: "FitCritique", text: "My CS50 capstone. Upload an outfit and an AI stylist scores it and suggests changes.", url: "https://github.com/kunsangg/CS50-s---CapStone-Fitcritique" },
      { mark: "images/project-logos/teoor-icon.png", tile: "#100f0f", fit: "100%", title: "Teoor website", text: "The site that explains Teoor to CA firms and takes pilot applications.", url: "https://www.teoor.tech" },
      { mark: "images/project-logos/sikkim-tourism.svg", tile: "#0f5c63", title: "Sikkim Tourism App", text: "A Flutter app for discovering places across Sikkim.", url: "https://github.com/kunsangg/Sikkim-tourism-app-" },
    ],
    education: [
      { mark: "images/logos/smit.png", tile: "#ffffff", fit: "84%", place: "Sikkim Manipal Institute of Technology", role: "B.Tech, Computer Science & Engineering", years: "Third year", text: "" },
      { mark: "images/logos/north-point.png", tile: "#ffffff", fit: "84%", place: "St. Joseph's School, North Point", role: "Class XII, ISC, Darjeeling", years: "", text: "" },
    ],
    certificates: [
      { mark: "images/logos/aws.png", tile: "#161d2d", fit: "200%", title: "Machine Learning and AI Fundamentals", text: "Amazon Web Services, 2026", url: "https://drive.google.com/file/d/1PG5MTfVWTF6JzNmCq7Rj48YicQ_uTfch/view?usp=sharing" },
      { mark: "images/logos/harvard.png", tile: "#ffffff", fit: "84%", title: "CS50's Web Programming with Python and JavaScript", text: "Harvard University, 2026. Links to my final project.", url: "https://github.com/kunsangg/CS50-s---CapStone-Fitcritique" },
      { mark: "images/logos/anthropic.png", tile: "#f0efea", fit: "112%", title: "AI Fluency: Framework & Foundations", text: "Anthropic, 2026", url: "https://verify.skilljar.com/c/v9oz99z9wrq4" },
      { mark: "images/logos/semrush.png", tile: "#181d16", fit: "106%", title: "On-Page SEO and AI Search Essentials", text: "Semrush, 2026", url: "https://static.semrush.com/academy/certificates/8086f6fa3b/kunsang-dorjay-bhutia_25.pdf" },
      { mark: "images/logos/lloyds.png", tile: "#ffffff", fit: "128%", title: "UX Design Advanced", text: "Lloyds Banking Group job simulation, Forage, 2025", url: "images/certificates/lloyds-ux.jpg" },
      { mark: "images/logos/tata.png", tile: "#ffffff", fit: "70%", title: "Cybersecurity Analyst", text: "Tata job simulation, Forage, 2025", url: "images/certificates/tata-cybersecurity.jpg" },
      { mark: "images/logos/deloitte.png", tile: "#000000", fit: "104%", title: "Cyber", text: "Deloitte Australia job simulation, Forage, 2025", url: "images/certificates/deloitte-cyber.jpg" },
    ],
    tools: ["Figma", "React", "TypeScript", "Next.js", "Python", "FastAPI", "Flutter", "GSAP"],
    offTheClock: "",
  },

  // Your handle, like "yourname", or a full link. Empty ones stay hidden. Logos work the same way as the tiles above.
  socials: [
    { site: "LinkedIn", handle: "kunsangdorjay", logo: "images/logos/linkedin.png", fit: "100%" },
    { site: "GitHub", handle: "kunsangg", logo: "images/logos/github.png", fit: "72%" },
    { site: "Instagram", handle: "kunsangdorjay", logo: "images/logos/instagram.png", fit: "100%" },
    { site: "X", handle: "", logo: "" },
  ],
};
