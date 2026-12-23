/* Shearpoint interview data. All questions are original, written for Shearpoint.
   Company lines say what each company makes. Interview formats are general
   patterns for that industry, not confirmed questions from any company. */
window.SP = (() => {
  const industries = {
    tech: {name: "Big tech & software",
      rounds: ["Coding", "System design", "Behavioral"],
      format: "Usually coding rounds, a system design round for experienced roles, and a behavioral round.",
      qs: [
        {q: "Walk me through how you'd design a URL shortener that millions of people use.", k: ["hash", "database", "cache", "scale", "redirect", "id"], f: "How would you handle the load if one link goes viral?"},
        {q: "How would you find duplicate records in a list too big to fit in memory?", k: ["hash", "sort", "disk", "chunk", "partition", "merge"], f: "What's the time and memory cost of your approach?"},
        {q: "Explain what happens between typing a website address and seeing the page.", k: ["dns", "tcp", "http", "server", "browser", "ip", "tls"], f: "Where does most of the waiting usually happen?"},
        {q: "An API your team owns has become slow. How do you find and fix the problem?", k: ["profile", "log", "database", "index", "cache", "latency", "measure"], f: "How would you know your fix actually worked?"}
      ]},
    semi: {name: "Semiconductor",
      rounds: ["Technical deep dive", "Circuits or process", "Coding for software roles", "Behavioral"],
      format: "Expect device physics, digital or analog design, or process questions depending on the role, plus coding for software and verification roles.",
      qs: [
        {q: "Explain how a MOSFET turns on and off.", k: ["gate", "voltage", "threshold", "channel", "source", "drain"], f: "What sets the threshold voltage?"},
        {q: "What's the difference between setup time and hold time in a flip-flop?", k: ["clock", "edge", "before", "after", "stable", "violation"], f: "How would you fix a hold time violation?"},
        {q: "Why does a chip's power go up when you raise the clock frequency?", k: ["switching", "capacitance", "voltage", "frequency", "dynamic"], f: "Why does lowering the voltage help so much?"},
        {q: "Yield on a wafer line dropped this week. How would you find the cause?", k: ["defect", "data", "process", "tool", "particle", "variation", "map"], f: "What data would you look at first?"},
        {q: "How would you speed up code that runs on a GPU?", k: ["parallel", "memory", "threads", "bandwidth", "cache", "occupancy"], f: "How would you find where the bottleneck is?"}
      ]},
    defense: {name: "Defense & aerospace",
      rounds: ["Technical interview", "Design or analysis problem", "Behavioral"],
      format: "Technical questions on your field, a design or analysis problem, and behavioral questions about teamwork and following strict requirements. Many roles require citizenship or a security clearance.",
      qs: [
        {q: "How would you design a system to stay reliable when nobody can repair it?", k: ["redundancy", "failure", "test", "margin", "fault", "backup"], f: "How would you prove it's reliable before launch?"},
        {q: "Explain how a feedback control loop keeps an aircraft stable.", k: ["feedback", "sensor", "error", "gain", "actuator", "pid"], f: "What happens if the gain is set too high?"},
        {q: "Why do engineers use a factor of safety, and how do you pick one?", k: ["load", "uncertainty", "failure", "weight", "margin", "material"], f: "What does a bigger factor of safety cost you?"},
        {q: "How does a rocket engine make thrust?", k: ["exhaust", "nozzle", "mass", "momentum", "pressure", "velocity"], f: "Why does the nozzle shape matter?"}
      ]},
    auto: {name: "Automotive & EV",
      rounds: ["Technical interview", "Design problem", "Behavioral"],
      format: "Hands-on technical questions about vehicles, batteries or manufacturing, a design problem, and questions about what you've built.",
      qs: [
        {q: "How would you keep a battery pack cool during fast charging?", k: ["heat", "coolant", "cell", "temperature", "flow", "thermal"], f: "What happens if one cell gets much hotter than the rest?"},
        {q: "How does regenerative braking work?", k: ["motor", "generator", "energy", "battery", "kinetic"], f: "Why can't it fully replace the friction brakes?"},
        {q: "How would you design a part to be cheap to make at high volume?", k: ["cost", "tolerance", "parts", "assembly", "process", "material"], f: "How would you know your design is cheaper?"},
        {q: "A part is failing in customers' cars. How do you find the root cause?", k: ["data", "test", "reproduce", "failure", "why", "inspect"], f: "How would you stop it happening again?"}
      ]},
    energy: {name: "Energy",
      rounds: ["Technical interview", "Case or design problem", "Behavioral"],
      format: "Questions on power systems, thermodynamics or batteries, a case or sizing problem, and safety-minded behavioral questions.",
      qs: [
        {q: "How does the power grid stay balanced when solar output drops suddenly?", k: ["frequency", "storage", "demand", "supply", "reserve", "battery"], f: "What role do batteries play there?"},
        {q: "How would you size a home battery for a house with solar panels?", k: ["load", "capacity", "kwh", "hours", "peak", "usage"], f: "What numbers would you need from the homeowner?"},
        {q: "Where does energy get lost in a power plant, and how would you cut those losses?", k: ["heat", "loss", "efficiency", "conversion", "friction", "temperature"], f: "Which loss is usually the biggest?"},
        {q: "What safety risks matter most in battery storage, and how do you manage them?", k: ["fire", "thermal", "runaway", "monitor", "cooling", "separation"], f: "How would you detect a problem early?"}
      ]},
    robotics: {name: "Robotics & autonomy",
      rounds: ["Technical interview", "Coding or math", "Behavioral"],
      format: "Controls, sensing and software questions, often with some coding or math, plus questions about robots you've built.",
      qs: [
        {q: "How does a robot figure out where it is?", k: ["sensor", "localization", "map", "encoder", "fusion", "gps", "lidar"], f: "What happens when the sensors disagree?"},
        {q: "Explain PID control like you would to a friend who isn't an engineer.", k: ["error", "proportional", "integral", "derivative", "feedback"], f: "What does the integral part fix?"},
        {q: "How would you pick a motor for a robot arm joint?", k: ["torque", "speed", "gear", "load", "inertia", "power"], f: "How much margin would you add, and why?"},
        {q: "How would you test a robot safely before it works around people?", k: ["simulation", "test", "stop", "limit", "speed", "safety"], f: "What's your plan if it fails a test?"}
      ]},
    industrial: {name: "Industrial & manufacturing",
      rounds: ["Phone or video screen", "Behavioral (STAR)", "Resume and project deep dive", "Basics for your field"],
      format: "Usually a short phone or video screen, then one or two interviews of 30 to 60 minutes with engineers or a manager. Mostly behavioral STAR questions and your projects, with some basics for your field.",
      qs: [
        {q: "A production line keeps making a part that's slightly out of tolerance. How do you find the cause?", k: ["root cause", "measure", "data", "why", "variation", "sample", "process"], f: "Once you've fixed it, how do you stop it from coming back?"},
        {q: "How would you cut the cost of a part without hurting its quality?", k: ["material", "process", "tolerance", "supplier", "design", "volume", "test"], f: "How would you prove the quality didn't drop?"},
        {q: "How would you pick a motor for a new conveyor?", k: ["torque", "speed", "load", "power", "gear", "safety factor", "duty"], f: "When would you choose a servo motor instead of an induction motor?"},
        {q: "Tell me about a time you made a process faster or cheaper. What did you measure?", k: ["before", "after", "data", "time", "result", "measure"], f: "What would you do differently next time?"}
      ]},
    build: {name: "Civil & construction",
      rounds: ["Phone screen", "Behavioral and site safety", "Projects and technical basics"],
      format: "Usually a phone screen, then interviews with a project manager or engineers, often two at once. Expect questions on teamwork, safety and long days on site, plus basics like loads, concrete and schedules.",
      qs: [
        {q: "How would you check whether a simply supported beam can carry a new floor load?", k: ["load", "moment", "shear", "deflection", "code", "section", "factor"], f: "What would you do if it fails the deflection check?"},
        {q: "A concrete pour is planned for tomorrow and heavy rain is forecast. What do you do?", k: ["schedule", "cure", "cover", "supplier", "foreman", "quality", "weather"], f: "Who needs to hear about your decision, and when?"},
        {q: "You see a crew member working at height without fall protection. What do you do?", k: ["stop", "safety", "talk", "supervisor", "report", "hazard"], f: "What if they push back because the job is behind schedule?"},
        {q: "How would you read a project schedule to find what could delay it?", k: ["critical path", "float", "dependency", "procurement", "resource", "lead time"], f: "How would you win back two weeks of delay?"}
      ]},
    medtech: {name: "Medical devices",
      rounds: ["Recruiter or video screen", "Behavioral", "Projects, testing and design rules", "Team interview"],
      format: "Often a recruiter or recorded video screen, then behavioral interviews with engineers and a manager. Technical questions cover your projects, testing, and how medical devices are designed and checked under strict rules.",
      qs: [
        {q: "How would you test that a new device handle survives a year of daily use?", k: ["cycle", "fatigue", "load", "fixture", "sample", "failure", "accelerated"], f: "How many samples would you test, and why that many?"},
        {q: "What's the difference between verification and validation for a medical device?", k: ["requirement", "design", "user", "need", "test", "right"], f: "Give an example of each for a simple device."},
        {q: "A supplier wants to change the plastic used in one of your parts. What do you check before you agree?", k: ["biocompatibility", "material", "test", "risk", "documentation", "sterilization", "change"], f: "Who has to approve that change?"},
        {q: "Why do you want to work on medical devices?", k: ["patient", "impact", "people", "technology", "learn"], f: "Which device would you most like to work on, and why?"}
      ]},
    consult: {name: "Consulting",
      rounds: ["Fit questions", "Case interview", "Market sizing"],
      format: "Usually two back-to-back interviews per round. Each opens with 5 to 10 minutes of fit questions, then a case with market sizing, a framework and some math.",
      qs: [
        {q: "Why consulting, and why this firm instead of another one?", k: ["problem", "learn", "people", "impact", "variety", "specific"], f: "What's one thing you'd want to work on in your first year?"},
        {q: "Tell me about a time you had to persuade a group that disagreed with you.", k: ["data", "listen", "convinced", "result", "stakeholder"], f: "What would you do if they still said no?"}
      ]},
    finance: {name: "Finance & trading",
      rounds: ["Fit and \"why finance\"", "Technical: accounting and valuation, or markets and probability", "Behavioral"],
      format: "Banks ask fit plus accounting and valuation. Trading firms ask mental math, probability and market questions. First rounds are often 30 minutes, sometimes with two interviewers.",
      qs: [
        {q: "Walk me through your resume and why you want to work in finance.", k: ["interest", "markets", "learned", "because", "role"], f: "What's a deal or market move you've followed recently?"},
        {q: "Tell me about a market or company you follow and what you think happens next.", k: ["because", "rates", "earnings", "risk", "valuation", "growth"], f: "What would change your mind?"}
      ]}
  };

  /* Interview style, written from general public descriptions of each company's process.
     panel: true means candidates usually meet two or more interviewers at once;
     false means rounds are usually one-on-one. These are typical patterns, not rules. */
  const PANEL_BY_IND = {tech: false, semi: true, defense: true, auto: true, energy: true, robotics: false, consult: false, finance: false, industrial: false, build: true, medtech: false};
  /* Industries where candidate reports describe mostly behavioral (STAR) interviews for interns. */
  const BEH_BY_IND = {industrial: true, build: true, medtech: true};
  const PANEL_OVERRIDE = {"Apple": true, "Nvidia": false, "Qualcomm": false, "Palantir": false, "Anduril": false, "Rivian": false,
    "Boston Dynamics": true, "Intuitive": true, "Siemens": false, "Caterpillar": false, "Jacobs": true, "The Boring Company": false, "Kiewit": false, "Coupang": false, "Toss": false, "Naver": false, "Kakao": false, "Krafton": false, "Nexon": false};
  /* Practice call length in minutes, from public candidate reports where we found them (Dec 2026).
     Single internship rounds are usually 30 to 45 minutes. "beh" means mostly behavioral questions. */
  const DUR_BY_IND = {tech: 45, semi: 45, defense: 30, auto: 30, energy: 30, robotics: 40, consult: 40, finance: 30, industrial: 30, build: 30, medtech: 30};
  const INFO = {
    "SpaceX": {d: 35, src: "Candidate reports describe 30 to 45 minute calls, sometimes with two engineers, mostly technical with a project deep dive."},
    "Tesla": {d: 30, src: "Candidate reports describe about 30 minute calls with one engineer: resume, then core mechanics or circuits questions. It varies by team."},
    "Lockheed Martin": {d: 45, beh: true, src: "Candidate reports describe 30 to 60 minute panels of two or three people, mostly behavioral questions."},
    "Boeing": {d: 30, beh: true, src: "Candidate reports describe short phone or panel calls that are mostly behavioral, with little technical depth."},
    "Northrop Grumman": {d: 30, beh: true, src: "Estimated from similar defense companies: mostly behavioral panels."},
    "RTX (Raytheon)": {d: 30, beh: true, src: "Estimated from similar defense companies: mostly behavioral panels."},
    "General Dynamics": {d: 30, beh: true, src: "Estimated from similar defense companies: mostly behavioral."},
    "BAE Systems": {d: 30, beh: true, src: "Estimated from similar defense companies: mostly behavioral."},
    "L3Harris": {d: 30, beh: true, src: "Estimated from similar defense companies: mostly behavioral."},
    "Apple": {d: 30, src: "Candidate reports describe about 30 minute calls with the hiring manager, mostly technical, sometimes several team members."},
    "Google": {d: 45, src: "Public guides describe two 45 minute coding interviews in a shared document, then team matching calls."},
    "Meta": {d: 45, src: "Candidate reports describe two coding rounds, mostly easy to medium problems, with little behavioral."},
    "Amazon": {d: 45, src: "Commonly an online assessment, then a 45 minute coding interview with a few leadership questions. Partly estimated."},
    "Microsoft": {d: 45, src: "Estimated: coding interviews of about 45 minutes with some behavioral."},
    "Nvidia": {d: 45, src: "Candidate reports describe technical rounds with one or two engineers; call length wasn't given, so this is an estimate."},
    "Samsung Electronics": {d: 40, src: "Candidate reports describe a coding or aptitude test, then a technical interview of up to an hour on your major and projects."},
    "Samsung Semiconductor": {d: 40, src: "Candidate reports describe a technical interview of up to an hour on circuits, architecture and projects."},
    "Jane Street": {d: 30, src: "Candidate reports describe a first phone call of about 20 to 45 minutes with a trader, then 3 or 4 technical interviews: mental math, probability and estimates, with the focus on how you think out loud."},
    "Citadel": {d: 45, src: "Estimated: technical rounds of about 45 minutes."},
    "McKinsey": {d: 40, src: "Candidate reports describe an online problem-solving game, then 2 online interviews that each pair a case with a personal experience question, then 2 to 3 final interviews. Guides put each at 30 to 45 minutes."},
    "BCG": {d: 45, src: "Candidate reports describe about 15 minutes of fit questions and a 30 minute case per interview, sometimes after an online timed case test. Cases include market sizing and probability."},
    "Bain": {d: 40, src: "Public guides describe two or three back-to-back 30 to 45 minute interviews per round: a short fit section, then a case."},
    "Goldman Sachs": {d: 30, src: "Candidate reports describe a recorded video first round of about 5 questions, then a superday of 3 back-to-back interviews of 20 to 30 minutes, mostly behavioral with some valuation questions. Trading roles add market and math questions."},
    "JPMorgan": {d: 30, src: "Candidate reports describe a recorded video round of about 3 questions with 2 minute answers, then a superday of short back-to-back interviews: fit plus accounting and valuation."},
    "BlackRock": {d: 30, src: "Candidate reports describe a recorded video round of about 3 questions, then a superday of 3 interviews over about 4 hours, mostly behavioral and market questions with some technical."},
    "Siemens": {d: 40, src: "Candidate reports describe about three rounds. Software interns get coding and C++ questions; other roles are mostly behavioral and project questions, sometimes with a group panel."},
    "Jacobs": {d: 30, beh: true, src: "Candidate reports describe a short process of about two weeks: a team interview that mixes behavioral questions with a walk-through of your projects and career goals."},
    "The Boring Company": {d: 30, beh: false, src: "Candidate reports describe a recruiter screen, then about two rounds with a lead engineer that dig into your past projects, with few textbook questions and a frank talk about long, hands-on weeks."},
    "Caterpillar": {d: 30, beh: true, src: "Candidate reports describe two interviews of about 30 minutes, sometimes a panel, mostly behavioral STAR questions about teamwork and your projects."},
    "John Deere": {d: 45, beh: true, src: "Candidate reports describe a phone screen, then a behavioral interview of up to an hour with one or two engineers: STAR questions on teamwork, conflict and improving a process."},
    "Medtronic": {d: 30, beh: true, src: "Candidate reports describe a recruiter or recorded video screen, then two behavioral interviews and a meeting with the manager or team, with few technical questions for interns."},
    "GE Aerospace": {d: 30, beh: true, src: "Candidate reports describe a recorded video screen of about five questions, then mostly one-on-one interviews that are mostly behavioral for interns."},
    "Kiewit": {d: 30, beh: true, src: "Candidate reports describe a phone screen and a talk with a manager about teamwork, safety, practical problem solving and long days on site."},
    "Morgan Stanley": {d: 30, src: "Public guides describe a short first round, then a superday of back-to-back interviews: fit plus accounting and valuation."}
  };
  /* New grad (full-time) practice call: one technical round from the full loop. Public reports describe 30 to 45 minute
     phone screens, then a final round of 4 to 6 interviews, often with a project presentation at hardware companies. */
  const NG_BY_IND = {tech: 45, semi: 60, defense: 50, auto: 45, energy: 45, robotics: 60, consult: 45, finance: 45, industrial: 45, build: 40, medtech: 45};
  const NG = {
    "SpaceX": {d: 60, pres: true, src: "Candidate reports describe several 30 minute phone screens, then about 6 back-to-back onsite rounds and a presentation to the team. This practices one deep technical round with a short project presentation."},
    "Tesla": {d: 45, pres: true, src: "Candidate reports describe a recruiter call, a technical test or 2 to 3 technical interviews, then a half-day onsite panel, often with a presentation."},
    "Google": {d: 45, src: "Candidate reports describe a coding assessment, then a final round of 4 interviews: 3 coding and 1 behavioral, each about 45 minutes. This practices one harder coding round."},
    "Meta": {d: 45, src: "Estimated: coding rounds of about 45 minutes with medium problems, plus a behavioral round."},
    "Lockheed Martin": {d: 45, beh: true, src: "Estimated from intern reports: panels of two or three, mostly behavioral, a little deeper on technical work."},
    "Boeing": {d: 45, beh: true, src: "Estimated from intern reports: mostly behavioral with some technical depth."},
    "Jane Street": {d: 60, src: "Estimated from intern reports: harder probability and game problems, and a full-day final round."},
    "The Boring Company": {d: 45, src: "Estimated from candidate reports: the same project-focused rounds, with more technical depth for new grads."},
    "Siemens": {d: 45, src: "Estimated from intern reports: more rounds and more technical depth for full-time roles."},
    "McKinsey": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."},
    "BCG": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."},
    "Bain": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."}
  };
  /* Real interview format per company, from what candidates report on Glassdoor, Reddit and similar sites (Dec 2026).
     f: beh = behavioral only, tech = straight technical, proj = mostly a deep dive into your projects, mixed = some of each.
     d: minutes. p: panel. t: topics they ask about (matched against the question bank). n: note for the AI interviewer.
     src: what the reports say, in our words. q: questions candidates report, in our words, "question|who it was reported for". ng: the same for new grad (full-time) roles. Written in our own words. */
  const PROFILE = (typeof window !== "undefined" && window.SP_PROFILES) || {};
  const FMT_TEXT = {beh: "behavioral questions only", tech: "technical questions only, start to finish", proj: "mostly a deep dive into your own projects, then a few technical questions", code: "mostly coding"};
  const lenNote = (d, p, beh, src, i, fmt, rep) => `About ${d} minutes${p ? " with a panel" : ""}, ${FMT_TEXT[fmt] || (i === "consult" ? "mostly a case interview with a few fit questions" : i === "finance" ? "fit questions plus finance or math questions" : beh ? "mostly behavioral questions with a few technical ones" : "mostly technical questions with a little behavioral")}. ${src || ""}${rep ? "" : (src ? " " : "") + "Few public reports for this company, so this is estimated from similar companies."}`;
  const R = (c, r) => Object.assign(c, {r});
  const C = (n, i, w) => {
    const P = PROFILE[n] || {}, PG = P.ng || {};
    const f = Object.assign({}, INFO[n] || {}, P.src ? {src: P.src} : {}), g = Object.assign({}, NG[n] || {}, PG.src ? {src: PG.src} : {});
    const p = P.p != null ? P.p : n in PANEL_OVERRIDE ? PANEL_OVERRIDE[n] : PANEL_BY_IND[i];
    const d = P.d || f.d || DUR_BY_IND[i] || 30;
    const fmt = P.f || (f.beh ? "beh-lean" : null);
    const beh = fmt === "beh" || fmt === "beh-lean" || (fmt == null && (f.beh != null ? !!f.beh : !!BEH_BY_IND[i]));
    const rep = !!(P.src || (f.src && !/^Estimated/.test(f.src)));
    const ngd = PG.d || g.d || NG_BY_IND[i] || 45, ngfmt = PG.f || (g.beh ? "beh-lean" : fmt), ngbeh = ngfmt === "beh" || ngfmt === "beh-lean" || (ngfmt == null && (g.beh != null ? g.beh : beh));
    const ngrep = !!(PG.src || (g.src && !/^Estimated/.test(g.src)));
    const topics = P.t ? P.t.split("|") : [], qs = Array.isArray(P.q) ? P.q : [];
    return {n, i, w, p, d, beh, fmt: fmt || (beh ? "beh-lean" : "mixed"), topics, qs, note: P.n || "", rep, roles: P.roles || {}, len: lenNote(d, p, beh, f.src, i, fmt, rep),
      ng: {d: ngd, beh: ngbeh, fmt: ngfmt || (ngbeh ? "beh-lean" : "mixed"), pres: !!(PG.pres != null ? PG.pres : g.pres), rep: ngrep, len: lenNote(ngd, p, ngbeh, g.src, i, ngfmt, ngrep || (!g.src && rep))},
      style: p ? "Often a panel: two or more interviewers in the same room or call." : "Usually one-on-one rounds with a single interviewer."};
  };
  const companies = [
    C("Google", "tech", "Search, Android, cloud and AI"), C("Meta", "tech", "Facebook, Instagram, WhatsApp and VR"), C("Amazon", "tech", "Online shopping, logistics and AWS cloud"),
    C("Apple", "tech", "iPhone, Mac, chips and software"), C("Microsoft", "tech", "Windows, Office, Azure cloud and Xbox"), C("Netflix", "tech", "Video streaming"),
    C("Samsung Electronics", "tech", "Phones, TVs and chips, with US research labs"), C("Salesforce", "tech", "Business software"), C("Oracle", "tech", "Databases and cloud"),
    C("Adobe", "tech", "Creative and document software"), C("IBM", "tech", "Enterprise software, cloud and research"), C("Cisco", "tech", "Networking hardware and software"),
    C("LinkedIn", "tech", "Professional network"), C("Uber", "tech", "Rides and delivery"), C("Lyft", "tech", "Rides"), C("Airbnb", "tech", "Travel stays"),
    C("DoorDash", "tech", "Food and grocery delivery"), C("Instacart", "tech", "Grocery delivery"), C("Stripe", "tech", "Online payments"), C("PayPal", "tech", "Online payments and Venmo"),
    C("Visa", "tech", "Card payments network"), C("Robinhood", "tech", "Stock and crypto trading app"), C("Coinbase", "tech", "Crypto exchange"), C("Snowflake", "tech", "Cloud data platform"),
    C("Databricks", "tech", "Data and AI platform"), C("OpenAI", "tech", "AI research and ChatGPT"), C("Scale AI", "tech", "Data for training AI"), C("Pinterest", "tech", "Visual discovery app"),
    C("Snap", "tech", "Snapchat and camera glasses"), C("Spotify", "tech", "Music and podcast streaming"), C("Roblox", "tech", "Online game platform"),
    C("Intuit", "tech", "TurboTax, QuickBooks and Credit Karma"), C("ServiceNow", "tech", "Workflow software for companies"), C("Workday", "tech", "HR and finance software"),
    C("Atlassian", "tech", "Jira and team software"), C("Figma", "tech", "Design software"), C("Datadog", "tech", "Cloud monitoring"), C("Cloudflare", "tech", "Internet security and networking"),
    C("Palo Alto Networks", "tech", "Cybersecurity"), C("CrowdStrike", "tech", "Cybersecurity"), C("Dropbox", "tech", "File storage and sharing"),
    R(C("Bloomberg", "tech", "Financial data software and news"), "software"), C("Epic Systems", "tech", "Hospital software"),
    R(C("Capital One", "tech", "Banking with a large tech team"), "software"), C("Walmart Global Tech", "tech", "Software for the world's biggest retailer"),
    C("Nvidia", "semi", "GPUs and AI computing"), C("Intel", "semi", "CPUs and chip manufacturing"), C("AMD", "semi", "CPUs and GPUs"),
    C("TSMC", "semi", "Contract chip manufacturing, including Arizona fabs"), C("Samsung Semiconductor", "semi", "Memory, foundry and chips, with a Texas fab"),
    C("SK hynix", "semi", "Memory chips, including HBM, with a planned Indiana plant"), C("Qualcomm", "semi", "Mobile chips and wireless"), C("Micron", "semi", "Memory and storage chips"),
    C("Broadcom", "semi", "Networking chips and software"), C("Marvell", "semi", "Data center and networking chips"), C("Texas Instruments", "semi", "Analog and embedded chips"),
    C("Analog Devices", "semi", "Analog and mixed-signal chips"), C("Microchip", "semi", "Microcontrollers and analog chips"), C("NXP", "semi", "Car and industrial chips"),
    C("Infineon", "semi", "Power and car chips"), C("onsemi", "semi", "Power and image sensor chips"), C("GlobalFoundries", "semi", "Contract chip manufacturing in New York"),
    C("ASML", "semi", "Lithography machines for chipmaking"), C("Applied Materials", "semi", "Chipmaking equipment"), C("Lam Research", "semi", "Etch and deposition equipment"),
    C("KLA", "semi", "Inspection and measurement equipment"), R(C("Synopsys", "semi", "Chip design software"), "software"), R(C("Cadence", "semi", "Chip design software"), "software"),
    C("Arm", "semi", "Chip designs used in most phones"), C("Western Digital", "semi", "Hard drives and flash storage"), C("Seagate", "semi", "Hard drives"),
    C("Cerebras", "semi", "Wafer-scale AI chips"), C("SpaceX", "defense", "Rockets, spacecraft and Starlink"), C("Lockheed Martin", "defense", "Aircraft, missiles and space systems"),
    C("RTX (Raytheon)", "defense", "Missiles, radar and jet engines"), C("Northrop Grumman", "defense", "Aircraft, space and defense electronics"),
    C("Boeing", "defense", "Commercial jets, defense and space"), C("General Dynamics", "defense", "Submarines, combat vehicles and IT"),
    C("BAE Systems", "defense", "Defense electronics, ships and vehicles"), C("L3Harris", "defense", "Communications, sensors and space"), C("GE Aerospace", "defense", "Jet engines"),
    C("Pratt & Whitney", "defense", "Jet engines"), C("Collins Aerospace", "defense", "Avionics and aircraft systems"), C("Sikorsky", "defense", "Helicopters"),
    C("Bell Textron", "defense", "Helicopters and tiltrotors"), C("Gulfstream", "defense", "Business jets"), C("Textron", "defense", "Aircraft, defense and industrial products"),
    C("General Atomics", "defense", "Drones, fusion and defense systems"), R(C("Leidos", "defense", "Defense and government technology"), "software"),
    R(C("Booz Allen Hamilton", "defense", "Defense and government consulting"), "software"), C("Anduril", "defense", "Autonomous defense systems"),
    R(C("Palantir", "defense", "Data software for government and business"), "software"), C("Shield AI", "defense", "AI pilots for aircraft"), C("Saronic", "defense", "Autonomous ships"),
    C("Blue Origin", "defense", "Rockets and space vehicles"), C("Rocket Lab", "defense", "Small rockets and spacecraft"), C("Relativity Space", "defense", "3D-printed rockets"),
    C("Firefly Aerospace", "defense", "Rockets and lunar landers"), C("Sierra Space", "defense", "Spaceplanes and space stations"), C("Axiom Space", "defense", "Commercial space stations"),
    C("Varda Space", "defense", "Manufacturing in orbit"), C("Astranis", "defense", "Small communication satellites"), R(C("NASA JPL", "defense", "Robotic space missions"), "aero"),
    C("Joby Aviation", "defense", "Electric air taxis"), C("Archer Aviation", "defense", "Electric air taxis"), C("Boom Supersonic", "defense", "Supersonic airliners"),
    C("Airbus", "defense", "Commercial jets, helicopters and space"), C("Tesla", "auto", "Electric cars, batteries and energy storage"), C("General Motors", "auto", "Cars, trucks and EVs"),
    C("Ford", "auto", "Cars, trucks and EVs"), C("Stellantis", "auto", "Jeep, Ram, Chrysler and Dodge"), C("Toyota", "auto", "Cars, hybrids and EVs"),
    C("Honda", "auto", "Cars, motorcycles and engines"), C("BMW", "auto", "Cars and EVs"), C("Mercedes-Benz", "auto", "Cars and EVs"), C("Rivian", "auto", "Electric trucks and vans"),
    C("Lucid", "auto", "Electric luxury cars"), C("Bosch", "auto", "Car parts, tools and sensors"), C("Magna", "auto", "Car parts and contract vehicle building"),
    C("Aptiv", "auto", "Car electronics and wiring"), C("BorgWarner", "auto", "Drivetrain and EV parts"), C("PACCAR", "auto", "Kenworth and Peterbilt trucks"),
    C("Polaris", "auto", "Off-road vehicles and snowmobiles"), C("Harley-Davidson", "auto", "Motorcycles"), C("GE Vernova", "energy", "Gas turbines, wind and grid equipment"),
    C("Siemens Energy", "energy", "Power generation and grid technology"), C("NextEra Energy", "energy", "Wind, solar and utilities"), C("Duke Energy", "energy", "Electric and gas utility"),
    C("Southern Company", "energy", "Electric utility and nuclear"), C("ExxonMobil", "energy", "Oil, gas and chemicals"), C("Chevron", "energy", "Oil, gas and renewables"),
    C("ConocoPhillips", "energy", "Oil and gas production"), C("Shell", "energy", "Oil, gas and low-carbon energy"), C("SLB", "energy", "Oilfield technology and services"),
    C("Halliburton", "energy", "Oilfield services"), C("Baker Hughes", "energy", "Energy equipment and services"), R(C("Westinghouse", "energy", "Nuclear reactors and fuel"), "mech"),
    R(C("TerraPower", "energy", "Advanced nuclear reactors"), "mech"), R(C("Commonwealth Fusion Systems", "energy", "Fusion power"), "mech"), R(C("Helion", "energy", "Fusion power"), "elec"),
    R(C("Fervo Energy", "energy", "Geothermal power"), "mech"), C("First Solar", "energy", "Solar panels"), C("Enphase", "energy", "Solar inverters and batteries"),
    R(C("Form Energy", "energy", "Long-duration batteries"), "chem"), R(C("QuantumScape", "energy", "Solid-state batteries"), "chem"),
    R(C("Redwood Materials", "energy", "Battery recycling"), "chem"), R(C("Samsung SDI", "energy", "Batteries, with US battery plants"), "chem"),
    C("Boston Dynamics", "robotics", "Legged and warehouse robots"), C("Waymo", "robotics", "Self-driving cars"), C("Zoox", "robotics", "Self-driving robotaxis"),
    C("Aurora", "robotics", "Self-driving trucks"), C("Nuro", "robotics", "Self-driving delivery"), C("Figure", "robotics", "Humanoid robots"),
    C("Agility Robotics", "robotics", "Humanoid warehouse robots"), C("Apptronik", "robotics", "Humanoid robots"), C("1X", "robotics", "Humanoid robots"),
    C("Amazon Robotics", "robotics", "Warehouse robots"), C("Symbotic", "robotics", "Warehouse automation"), C("Skydio", "robotics", "Autonomous drones"), C("Zipline", "robotics", "Drone delivery"),
    R(C("Intuitive", "robotics", "Surgical robots"), "mech"), C("iRobot", "robotics", "Home robots"), C("Path Robotics", "robotics", "Welding robots"),
    C("Gecko Robotics", "robotics", "Inspection robots"), C("Siemens", "industrial", "Automation, factory software and trains"),
    R(C("Honeywell", "industrial", "Building, aerospace and industrial controls"), "mech"), C("Caterpillar", "industrial", "Construction and mining machines"),
    C("John Deere", "industrial", "Farm and construction machines"), R(C("3M", "industrial", "Materials and industrial products"), "chem"),
    C("Emerson", "industrial", "Valves, sensors and plant automation"), R(C("Rockwell Automation", "industrial", "Factory controls and automation"), "elec"),
    R(C("ABB", "industrial", "Robots, motors and electrical equipment"), "elec"), R(C("Eaton", "industrial", "Power management and electrical parts"), "elec"),
    R(C("Schneider Electric", "industrial", "Electrical and energy management"), "elec"), C("Cummins", "industrial", "Engines and power systems"),
    C("Parker Hannifin", "industrial", "Motion and control parts"), C("Johnson Controls", "industrial", "Building HVAC, fire and security"),
    C("Carrier", "industrial", "Heating, cooling and refrigeration"), C("Trane Technologies", "industrial", "Heating and cooling systems"), C("Otis", "industrial", "Elevators and escalators"),
    R(C("Corning", "industrial", "Glass, optical fiber and ceramics"), "chem"), C("Whirlpool", "industrial", "Home appliances"), C("Illinois Tool Works", "industrial", "Industrial tools and parts"),
    R(C("Procter & Gamble", "industrial", "Consumer products and manufacturing"), "chem"), R(C("Dow", "industrial", "Chemicals and plastics"), "chem"),
    R(C("DuPont", "industrial", "Specialty materials"), "chem"), C("Jacobs", "build", "Engineering for infrastructure, water and defense"),
    C("AECOM", "build", "Infrastructure design and engineering"), C("Bechtel", "build", "Large construction and engineering projects"),
    C("Fluor", "build", "Engineering and construction for energy and industry"), C("Kiewit", "build", "Heavy civil and industrial construction"),
    C("Burns & McDonnell", "build", "Engineering and construction for power and industry"), C("Black & Veatch", "build", "Engineering for power, water and telecom"),
    C("HDR", "build", "Engineering and architecture"), C("WSP", "build", "Infrastructure engineering"), C("Stantec", "build", "Engineering and design"),
    C("Kimley-Horn", "build", "Civil and transportation engineering"), C("Turner Construction", "build", "Building construction"), C("Skanska USA", "build", "Building and civil construction"),
    C("Clark Construction", "build", "Building and civil construction"), C("Mortenson", "build", "Construction, including wind and solar"), C("Whiting-Turner", "build", "Building construction"),
    C("Gilbane", "build", "Building construction"), C("Thornton Tomasetti", "build", "Structural engineering"), C("Walter P Moore", "build", "Structural and civil engineering"),
    R(C("The Boring Company", "build", "Tunnels and the Vegas Loop"), "mech"), C("Medtronic", "medtech", "Pacemakers, insulin pumps and surgical tools"),
    C("Stryker", "medtech", "Implants, surgical tools and robots"), C("Boston Scientific", "medtech", "Heart and vascular devices"),
    C("Abbott", "medtech", "Glucose monitors, heart devices and diagnostics"), C("Johnson & Johnson MedTech", "medtech", "Surgical, orthopedic and heart devices"),
    R(C("GE HealthCare", "medtech", "Imaging machines and monitors"), "elec"), R(C("Siemens Healthineers", "medtech", "Imaging and lab diagnostics"), "elec"),
    R(C("Philips", "medtech", "Imaging, monitors and sleep devices"), "elec"), C("Edwards Lifesciences", "medtech", "Heart valves"), C("BD", "medtech", "Needles, syringes and lab devices"),
    C("Zimmer Biomet", "medtech", "Joint implants"), C("Baxter", "medtech", "Hospital pumps and kidney care"), R(C("Dexcom", "medtech", "Glucose monitors"), "elec"),
    C("Insulet", "medtech", "Insulin pumps"), R(C("Danaher", "medtech", "Lab and diagnostic equipment"), "mech"), C("McKinsey", "consult", "Management consulting"),
    C("BCG", "consult", "Management consulting"), C("Bain", "consult", "Management consulting"), C("Deloitte", "consult", "Consulting and audit"), C("Accenture", "consult", "Technology consulting"),
    C("Oliver Wyman", "consult", "Management and financial services consulting"), C("Kearney", "consult", "Operations and strategy consulting"), C("EY-Parthenon", "consult", "Strategy consulting"),
    C("PwC Strategy&", "consult", "Strategy consulting"), C("L.E.K. Consulting", "consult", "Strategy consulting"), C("ZS Associates", "consult", "Consulting for healthcare and sales"),
    C("Alvarez & Marsal", "consult", "Turnaround and performance consulting"), C("Roland Berger", "consult", "Strategy consulting"),
    C("Guidehouse", "consult", "Consulting for government and health"), C("Simon-Kucher", "consult", "Pricing and growth consulting"), C("Slalom", "consult", "Technology and business consulting"),
    R(C("Goldman Sachs", "finance", "Investment banking, markets and asset management"), "ib"), R(C("JPMorgan", "finance", "Investment banking and markets"), "ib"),
    R(C("Morgan Stanley", "finance", "Investment banking and wealth management"), "ib"), R(C("Bank of America", "finance", "Investment banking and markets"), "ib"),
    R(C("Citi", "finance", "Banking and markets"), "markets"), R(C("Wells Fargo", "finance", "Banking and markets"), "ib"), R(C("Barclays", "finance", "Investment banking and markets"), "ib"),
    R(C("UBS", "finance", "Investment banking and wealth management"), "ib"), R(C("RBC Capital Markets", "finance", "Investment banking and markets"), "ib"),
    R(C("Jefferies", "finance", "Investment banking"), "ib"), R(C("Evercore", "finance", "Advisory investment banking"), "ib"), R(C("Lazard", "finance", "Advisory and asset management"), "ib"),
    R(C("Centerview Partners", "finance", "Advisory investment banking"), "ib"), R(C("PJT Partners", "finance", "Advisory investment banking"), "ib"),
    R(C("Moelis", "finance", "Advisory investment banking"), "ib"), R(C("Houlihan Lokey", "finance", "Advisory investment banking"), "ib"),
    R(C("Guggenheim", "finance", "Investment banking and asset management"), "ib"), R(C("Blackstone", "finance", "Private equity and real estate"), "am"),
    R(C("KKR", "finance", "Private equity and credit"), "am"), R(C("Apollo", "finance", "Private equity and credit"), "am"), R(C("Carlyle", "finance", "Private equity"), "am"),
    R(C("BlackRock", "finance", "Asset management"), "am"), R(C("Fidelity", "finance", "Asset management"), "am"), R(C("Vanguard", "finance", "Index funds and asset management"), "am"),
    R(C("Bridgewater", "finance", "Hedge fund"), "am"), R(C("Point72", "finance", "Hedge fund"), "am"), R(C("Millennium", "finance", "Hedge fund"), "quant"),
    R(C("Jane Street", "finance", "Trading"), "quant"), R(C("Citadel", "finance", "Trading and investing"), "quant"), R(C("Citadel Securities", "finance", "Market making"), "quant"),
    R(C("Two Sigma", "finance", "Quantitative investing"), "quant"), R(C("D. E. Shaw", "finance", "Quantitative investing"), "quant"),
    R(C("Hudson River Trading", "finance", "Algorithmic trading"), "quant"), R(C("Jump Trading", "finance", "Algorithmic trading"), "quant"), R(C("Optiver", "finance", "Market making"), "quant"),
    R(C("Susquehanna (SIG)", "finance", "Trading and market making"), "quant"), R(C("IMC Trading", "finance", "Market making"), "quant"), R(C("DRW", "finance", "Trading"), "quant"),
    R(C("Akuna Capital", "finance", "Options market making"), "quant")
  ];

  const roles = {
    software: {name: "Software / CS", t: "Software Engineering", qs: [
      {q: "What's the difference between a process and a thread?", k: ["memory", "shared", "scheduling", "independent", "context"], f: "When would you pick one over the other?"},
      {q: "How would you check two strings are anagrams of each other, and how fast is it?", k: ["count", "hash", "sort", "linear", "n"], f: "Can you do it without sorting?"},
      {q: "Explain what a hash map is and why lookups are fast.", k: ["key", "hash", "bucket", "collision", "constant"], f: "What happens when two keys collide?"}]},
    mech: {name: "Mechanical", t: "Mechanical Engineering", qs: [
      {q: "Explain the difference between stress and strain.", k: ["force", "area", "deformation", "length", "modulus"], f: "How are they related for a metal before it yields?"},
      {q: "How would you pick a material for a light but strong bracket?", k: ["strength", "weight", "density", "stiffness", "cost", "aluminum"], f: "How would that change if it gets hot?"},
      {q: "How does heat move through a wall, and how would you slow it down?", k: ["conduction", "convection", "radiation", "insulation", "resistance"], f: "Which of those matters most for a house wall?"}]},
    elec: {name: "Electrical / ECE", t: "Electrical Engineering", qs: [
      {q: "Explain how a voltage divider works and when it stops working well.", k: ["resistor", "ratio", "load", "current", "series"], f: "Why is it a bad way to power a circuit?"},
      {q: "What does a decoupling capacitor do on a circuit board?", k: ["noise", "supply", "current", "frequency", "close"], f: "Why put it close to the chip?"},
      {q: "Explain the Nyquist rate and what happens if you sample too slowly.", k: ["twice", "frequency", "aliasing", "sample", "filter"], f: "How would you prevent aliasing in practice?"}]},
    embedded: {name: "Embedded / firmware", t: "Embedded Software", qs: []},
    aero: {name: "Aerospace", t: "Aerospace Engineering", qs: [
      {q: "Explain how a wing makes lift.", k: ["pressure", "angle", "attack", "airflow", "faster", "down"], f: "What happens when the angle of attack gets too high?"},
      {q: "Explain the rocket equation in words.", k: ["exhaust", "velocity", "mass", "fuel", "ratio"], f: "Why do rockets use stages?"},
      {q: "Why are airplane windows rounded?", k: ["stress", "corner", "concentration", "pressure", "fatigue", "crack"], f: "Where else does that idea show up in design?"}]},
    civil: {name: "Civil / structural", t: "Civil Engineering", qs: [
      {q: "How would you design a beam to carry a heavy load?", k: ["moment", "depth", "material", "deflection", "support"], f: "Why does making it deeper help so much?"},
      {q: "Why does concrete need steel rebar?", k: ["tension", "compression", "crack", "steel", "bottom"], f: "Where would the rebar go in a simple beam?"}]},
    chem: {name: "Chemical / materials", t: "Chemical Engineering", qs: [
      {q: "What's the difference between yield strength and ultimate strength?", k: ["elastic", "plastic", "permanent", "break", "stress"], f: "Which one would you design to, and why?"},
      {q: "How would you scale up a process from the lab to a factory?", k: ["heat", "mixing", "safety", "cost", "pilot", "rate"], f: "What usually goes wrong first?"}]},
    data: {name: "Data / ML", t: "Data Science", qs: [
      {q: "How would you tell whether a model is overfitting?", k: ["training", "validation", "test", "gap", "regularization", "data"], f: "What would you do about it?"},
      {q: "Explain precision and recall with an example.", k: ["false", "positive", "negative", "trade", "threshold"], f: "When would you care more about recall?"}]},
    ib: {name: "Investment banking", t: "Investment Banking", biz: true, qs: []},
    markets: {name: "Sales & trading", t: "Sales & Trading", biz: true, qs: []},
    quant: {name: "Quant trading / research", t: "Quantitative Trading", biz: true, qs: []},
    am: {name: "Asset management", t: "Asset Management", biz: true, qs: []},
    corpfin: {name: "Corporate finance", t: "Corporate Finance", biz: true, qs: []},
    consulting: {name: "Management consulting", t: "Consulting", biz: true, qs: []},
    general: {name: "General / behavioral only", t: "", qs: []}
  };

  const behavioral = [
    {q: "Tell me about a time you owned a problem that wasn't officially yours.", star: true, f: "Why did you decide to step in?"},
    {q: "Describe a time you had to make a decision without all the information you wanted.", star: true, f: "How did it turn out, and would you decide the same way again?"},
    {q: "Tell me about a time you noticed a safety or quality risk. What did you do?", star: true, f: "Did anyone push back, and how did you handle it?"},
    {q: "Tell me about a time you worked with someone whose style was very different from yours.", star: true, f: "What did you change about how you worked with them?"},
    {q: "Describe a goal you set for yourself and how you went after it.", star: true, f: "What got in the way, and how did you deal with it?"},
    {q: "Tell me about a time you had to convince someone more senior than you.", star: true, f: "What would you have done if they'd said no?"},
    {q: "Tell me about a time you improved how your team or club did something.", star: true, f: "How did you know it was actually better?"},
    {q: "Describe a time you had to keep going on something hard for a long time.", star: true, f: "What kept you going?"},
    {q: "Tell me about a time you got something done with almost no resources.", star: true, f: "What did you have to give up to make it work?"},
    {q: "Tell me about a time you helped a teammate who was struggling.", star: true, f: "How did it change how you work together?"},
    {q: "Describe a time you had to juggle school, work and something else at once. How did you prioritize?", star: true, f: "What did you let slip, and why that?"},
    {q: "Tell me about a time a plan changed at the last minute.", star: true, f: "What did you do in the first hour after you found out?"},
    {q: "Tell me about something you taught yourself outside of class.", star: true, f: "How did you use it?"},
    {q: "Where do you see yourself in five years, and how does this role fit in?", f: "What would make you leave a job early?"},
    {q: "Tell me about a time you disagreed with a teammate. What happened?", star: true, f: "What was the result in the end?"},
    {q: "Tell me about a project that went wrong. What did you learn?", star: true, f: "What would you do differently now?"},
    {q: "Tell me about a time you had to learn something new very quickly.", star: true, f: "How did you know you'd learned it well enough?"},
    {q: "Describe a time you took the lead on something without being asked.", star: true, f: "What was your part specifically, not the team's?"}
  ];


  /* Original technical problems with worked answers. Asked only inside the interview; answers show only in the feedback. */
  const problems = [{"r":"mech","t":"Beam bending","q":"A 2 m steel cantilever has a 1 kN load at its tip. Its cross-section is 50 mm wide and 100 mm tall (E = 200 GPa). Find the maximum bending stress and the tip deflection.","a":["Moment at the wall: M = P·L = 1000 × 2 = 2000 N·m","I = b·h³/12 = 0.05 × 0.1³ / 12 = 4.17 × 10⁻⁶ m⁴","σ = M·c / I = 2000 × 0.05 / 4.17e-6 = 24 MPa","δ = P·L³ / (3·E·I) = 1000 × 8 / (3 × 200e9 × 4.17e-6) = 3.2 mm"],"k":["moment","stress","inertia","M y over I"]},
    {"r":"mech","t":"Statics","q":"A 10 kg lamp hangs from two cables, each at 30° above the horizontal. What is the tension in each cable?","a":["Vertical balance: 2·T·sin 30° = m·g","2 × T × 0.5 = 10 × 9.81, so T = 98.1 N","Each cable carries the full weight of the lamp. Flatter cables mean much higher tension."],"k":["tension","sine","98","balance"]},
    {"r":"mech","t":"Thermodynamics","q":"An engine runs between 600 K and 300 K. What is the best possible efficiency? If a real engine gets 35%, how much heat does it reject per 100 kJ of heat in?","a":["Carnot limit: η = 1 − T_cold / T_hot = 1 − 300/600 = 50%","Real engine: work = 0.35 × 100 = 35 kJ","Heat rejected = 100 − 35 = 65 kJ"],"k":["carnot","50 percent","65","efficiency"]},
    {"r":"mech","t":"Fluids","q":"Water flows at 2 m/s in a 10 cm pipe that narrows to 5 cm. What is the speed in the narrow part, and how much does the pressure drop? (Horizontal pipe, ρ = 1000 kg/m³.)","a":["Continuity: A₁v₁ = A₂v₂. The area drops by 4×, so v₂ = 8 m/s","Bernoulli: Δp = ½ρ(v₂² − v₁²) = 0.5 × 1000 × (64 − 4)","Δp = 30 kPa lower in the narrow section"],"k":["continuity","bernoulli","8 meters","30"]},
    {"r":"software","t":"Hash map","q":"Given a list of item prices and a budget, return the positions of two items whose prices add up exactly to the budget.","a":["Walk the list once, storing each price → index in a hash map.","For each price p, check whether budget − p is already in the map.","Time O(n), space O(n). Sorting with two pointers is O(n log n) but loses the original positions."],"k":["hash map","complement","O(n)","one pass"]},
    {"r":"software","t":"Two pointers","q":"Bars of heights [3, 0, 2, 0, 4] stand side by side. After rain, how many units of water stay trapped? Write a function for any list.","a":["Water above a bar = min(highest bar to its left, highest to its right) − its height.","Here: 3 + 1 + 3 = 7 units.","Two pointers from both ends, moving the side with the lower max: O(n) time, O(1) space."],"k":["left max","right max","two pointers","7"]},
    {"r":"software","t":"Sliding window","q":"A log is a list of sensor IDs. Find the length of the longest stretch with no repeated ID.","a":["Keep a window [left, right] and a map of each ID's last position.","When an ID repeats inside the window, move left to one past its last position.","Track the best window length. O(n) time."],"k":["window","last seen","left pointer","O(n)"]},
    {"r":"software","t":"Graphs","q":"A robot starts at the top-left of a grid with walls and must reach the bottom-right, moving up, down, left or right. Find the fewest moves, or −1 if it can't.","a":["Every move costs the same, so use breadth-first search from the start.","Mark cells visited when you add them to the queue, not when you pop them.","O(rows × cols) time and space."],"k":["breadth-first","queue","visited","shortest"]},
    {"r":"software","t":"Design","q":"Build a cache with a fixed size. get and put must both be O(1), and when it's full, it drops the least recently used item.","a":["Hash map from key → node in a doubly linked list.","Move a node to the front on every get or put; evict from the back.","Both operations are O(1)."],"k":["hash map","linked list","evict","least recently"]},
    {"r":"elec","t":"Circuits","q":"12 V feeds a 4 kΩ resistor in series with an 8 kΩ resistor. What is the voltage across the 8 kΩ? What happens if you connect an 8 kΩ load across it?","a":["No load: V = 12 × 8/(4 + 8) = 8 V","With load: 8 kΩ ∥ 8 kΩ = 4 kΩ, so V = 12 × 4/(4 + 4) = 6 V","The load pulls the output down. That's why dividers are bad power supplies."],"k":["8 volts","parallel","6 volts","load"]},
    {"r":"elec","t":"Filters","q":"A low-pass filter uses R = 1 kΩ and C = 1 µF. What is its cutoff frequency and time constant?","a":["τ = R·C = 1000 × 1e-6 = 1 ms","f_c = 1 / (2π·R·C) = 1 / (2π × 0.001) ≈ 159 Hz","After one τ, the capacitor reaches about 63% of the step."],"k":["RC","159","1 millisecond","2 pi"]},
    {"r":"elec","t":"Op-amps","q":"An inverting op-amp has R_in = 10 kΩ and R_f = 100 kΩ. What is the output for a 0.2 V input?","a":["Gain = −R_f / R_in = −100k / 10k = −10","V_out = −10 × 0.2 = −2 V","Assumes the op-amp isn't saturated by its supply rails."],"k":["gain","minus 10","minus 2","R f over R in"]},
    {"r":"elec","t":"Signals","q":"Human hearing goes up to about 20 kHz. What is the lowest sample rate that captures it, and why do CDs use 44.1 kHz?","a":["Nyquist: sample at more than 2 × 20 kHz = 40 kHz.","The extra margin leaves room for a real anti-aliasing filter to roll off.","Sampling too slowly folds high tones down into false lower ones (aliasing)."],"k":["Nyquist","40","aliasing","filter"]},
    {"r":"elec","t":"Circuits","q":"An LED drops 2 V and needs 20 mA from a 5 V supply. What resistor do you need, and how much power does it burn?","a":["R = (5 − 2) / 0.02 = 150 Ω","P = V × I = 3 × 0.02 = 0.06 W, so a 1/8 W resistor is fine."],"k":["150","ohms","0.06","watts"]},
    {"r":"aero","t":"Aerodynamics","q":"A wing has 16 m² of area and a lift coefficient of 0.5. How much lift does it make at 50 m/s at sea level (ρ = 1.225 kg/m³)?","a":["L = ½·ρ·v²·S·C_L","= 0.5 × 1.225 × 50² × 16 × 0.5","≈ 12,250 N, enough to hold up about 1,250 kg"],"k":["half rho v squared","12","lift","newtons"]},
    {"r":"aero","t":"Structures","q":"Why are airplane cabin windows rounded instead of square?","a":["The cabin is pressurized, so the skin is under stress every flight.","Sharp corners concentrate stress, which starts fatigue cracks.","Rounded corners spread the stress out. Early jets with square windows failed this way."],"k":["stress","corners","fatigue","pressure"]},
    {"r":"aero","t":"Propulsion","q":"A rocket stage has a specific impulse of 300 s and a mass ratio (full ÷ empty) of 3. How much velocity change can it give?","a":["Δv = I_sp × g₀ × ln(m₀/m_f)","= 300 × 9.81 × ln 3 = 300 × 9.81 × 1.10","≈ 3.2 km/s, which is why rockets use stages"],"k":["rocket equation","log","3.2","specific impulse"]},
    {"r":"civil","t":"Structures","q":"A simply supported 6 m beam carries 5 kN/m along its length. Find the support reactions and the maximum bending moment.","a":["Total load = 5 × 6 = 30 kN, so each support takes 15 kN.","M_max = w·L² / 8 = 5 × 36 / 8 = 22.5 kN·m at midspan"],"k":["15","22.5","w L squared over 8","reactions"]},
    {"r":"civil","t":"Materials","q":"In a simply supported concrete beam, where do you put the steel rebar, and why?","a":["Concrete is strong in compression but weak in tension.","Under load the bottom of the beam stretches, so the rebar goes near the bottom.","The steel carries the tension the concrete can't."],"k":["tension","bottom","compression","rebar"]}];

  const roleFor = (ind) => ({tech: "software", semi: "elec", defense: "aero", auto: "mech", energy: "elec", robotics: "mech", consult: "consulting", finance: "ib", industrial: "mech", build: "civil", medtech: "mech"}[ind] || "software");
  const roleForCo = c => (c && c.r) || roleFor(c && c.i);
  /* "SpaceX · Mechanical Engineering Internship interview" */
  /* Map a role title someone typed ("Propulsion Engineering Intern") to the nearest field key. More specific words are checked first. */
  const ROLE_WORDS = [
    ["embedded", /firmware|embedded|avionics|microcontroller|\bfpga\b/],
    ["data", /data scien|machine learning|\bml\b|\bai\b|artificial intel|analytics|data engineer|data analyst|computer vision|\bnlp\b/],
    ["quant", /quant|algorithmic trad/], ["markets", /sales ?(and|&) ?trading|\btrader|trading analyst|markets/],
    ["ib", /investment bank|\bib\b|m ?& ?a\b/], ["am", /asset manage|portfolio|wealth/], ["corpfin", /corporate finance|financial analyst|\bfp ?& ?a\b|treasury/],
    ["consulting", /consult|strategy analyst|business analyst/],
    ["software", /software|\bswe\b|\bsde\b|developer|programmer|back ?end|front ?end|full ?stack|\bweb\b|mobile|\bios\b|android|cloud|devops|\bsre\b|site reliab|security|cyber|infrastructure eng|platform eng/],
    ["aero", /aerospace|aeronaut|systems eng|propulsion|\bgnc\b|guidance|flight|aerodynam|rocket|launch|spacecraft|satellite|astronaut/],
    ["civil", /civil|structural eng|construction|geotech|transportation|surveying|water resources/],
    ["chem", /chemical|materials|metallurg|petroleum|reservoir|process eng|polymer|chemistry/],
    ["elec", /electrical|\bece\b|\bee\b|hardware|circuit|\bpcb\b|\brf\b|analog|asic|\bchip|semiconductor|silicon|verification|power electron|power systems|controls? eng|electronics/],
    ["mech", /mechanical|\bme\b|manufactur|design eng|thermal|robotic|mechatron|production|quality eng|industrial eng|test eng|structures|product design|automotive|vehicle/]
  ];
  const matchRole = text => { const t = String(text || "").toLowerCase(); if (!t.trim()) return null; for (const [k, re] of ROLE_WORDS) if (re.test(t)) return k; return null; };
  /* Role reports for a company and field, if we have them (internship level). */
  const roleInfo = (c, key) => {
    const R = c && c.roles && c.roles[key]; if (!R) return null;
    const fmt = R.f || c.fmt, beh = fmt === "beh" || fmt === "beh-lean";
    return {label: R.label || "", d: R.d || c.d, fmt, beh, topics: R.t ? R.t.split("|") : c.topics, note: R.n || "", src: R.src || "",
      len: `About ${R.d || c.d} minutes, ${FMT_TEXT[fmt] || (beh ? "mostly behavioral questions with a few technical ones" : "mostly technical questions with a little behavioral")}. ${R.src || ""}`};
  };
  const internTitle = (co, role, level) => { const t = (roles[role] && roles[role].t) || ""; return `${co || "General"} · ${t ? t + " " : ""}${level === "ng" ? "New Grad" : "Internship"} interview`; };
  return {industries, companies, roles, behavioral, problems, roleFor, roleForCo, internTitle, matchRole, roleInfo};
})();
