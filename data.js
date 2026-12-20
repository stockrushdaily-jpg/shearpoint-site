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
      ]},
    korea: {name: "Korean majors",
      rounds: ["Coding or aptitude test", "Technical interview", "Personality and culture interview"],
      format: "Often an online coding or aptitude test first, then a technical interview on your field and a personality interview.",
      qs: [
        {q: "Explain a technical topic from your major that you know really well.", k: ["because", "example", "used", "how"], f: "Can you give a real example of where it's used?"},
        {q: "How would you work with a team spread across Korea and other countries?", k: ["communication", "time", "meeting", "document", "language"], f: "Tell me about a time you worked with people far away."}
      ]}
  };

  /* Interview style, written from general public descriptions of each company's process.
     panel: true means candidates usually meet two or more interviewers at once;
     false means rounds are usually one-on-one. These are typical patterns, not rules. */
  const PANEL_BY_IND = {tech: false, semi: true, defense: true, auto: true, energy: true, robotics: false, consult: false, finance: false, korea: true};
  const PANEL_OVERRIDE = {"Apple": true, "Nvidia": false, "Qualcomm": false, "Palantir": false, "Anduril": false, "Rivian": false,
    "Boston Dynamics": true, "Intuitive": true, "Coupang": false, "Toss": false, "Naver": false, "Kakao": false, "Krafton": false, "Nexon": false};
  /* Practice call length in minutes, from public candidate reports where we found them (Dec 2026).
     Single internship rounds are usually 30 to 45 minutes. "beh" means mostly behavioral questions. */
  const DUR_BY_IND = {tech: 45, semi: 45, defense: 30, auto: 30, energy: 30, robotics: 40, consult: 40, finance: 30, korea: 30};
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
    "Morgan Stanley": {d: 30, src: "Public guides describe a short first round, then a superday of back-to-back interviews: fit plus accounting and valuation."}
  };
  /* New grad (full-time) practice call: one technical round from the full loop. Public reports describe 30 to 45 minute
     phone screens, then a final round of 4 to 6 interviews, often with a project presentation at hardware companies. */
  const NG_BY_IND = {tech: 45, semi: 60, defense: 50, auto: 45, energy: 45, robotics: 60, consult: 45, finance: 45, korea: 40};
  const NG = {
    "SpaceX": {d: 60, pres: true, src: "Candidate reports describe several 30 minute phone screens, then about 6 back-to-back onsite rounds and a presentation to the team. This practices one deep technical round with a short project presentation."},
    "Tesla": {d: 45, pres: true, src: "Candidate reports describe a recruiter call, a technical test or 2 to 3 technical interviews, then a half-day onsite panel, often with a presentation."},
    "Google": {d: 45, src: "Candidate reports describe a coding assessment, then a final round of 4 interviews: 3 coding and 1 behavioral, each about 45 minutes. This practices one harder coding round."},
    "Meta": {d: 45, src: "Estimated: coding rounds of about 45 minutes with medium problems, plus a behavioral round."},
    "Lockheed Martin": {d: 45, beh: true, src: "Estimated from intern reports: panels of two or three, mostly behavioral, a little deeper on technical work."},
    "Boeing": {d: 45, beh: true, src: "Estimated from intern reports: mostly behavioral with some technical depth."},
    "Jane Street": {d: 60, src: "Estimated from intern reports: harder probability and game problems, and a full-day final round."},
    "McKinsey": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."},
    "BCG": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."},
    "Bain": {d: 45, src: "Public guides say final rounds weigh fit more heavily and the cases are less structured."}
  };
  const lenNote = (d, p, beh, src, i) => `About ${d} minutes${p ? " with a panel" : ""}, ${i === "consult" ? "mostly a case interview with a few fit questions" : i === "finance" ? "fit questions plus finance or math questions" : beh ? "mostly behavioral questions with a few technical ones" : "mostly technical questions with a little behavioral"}. ${src || "Estimated from similar companies."}`;
  const R = (c, r) => Object.assign(c, {r});
  const C = (n, i, w) => {
    const p = n in PANEL_OVERRIDE ? PANEL_OVERRIDE[n] : PANEL_BY_IND[i];
    const f = INFO[n] || {};
    const d = f.d || DUR_BY_IND[i] || 30;
    const g = NG[n] || {};
    const ngd = g.d || NG_BY_IND[i] || 45, ngbeh = g.beh != null ? g.beh : !!f.beh;
    return {n, i, w, p, d, beh: !!f.beh, len: lenNote(d, p, f.beh, f.src, i),
      ng: {d: ngd, beh: ngbeh, pres: !!g.pres, len: lenNote(ngd, p, ngbeh, g.src, i)}, style: p ? "Often a panel: two or more interviewers in the same room or call." : "Usually one-on-one rounds with a single interviewer."};
  };
  const companies = [
    C("Google", "tech", "Search, Android, cloud and AI"), C("Meta", "tech", "Facebook, Instagram, WhatsApp and VR"),
    C("Amazon", "tech", "Online shopping, logistics and AWS cloud"), C("Apple", "tech", "iPhone, Mac, chips and software"),
    C("Microsoft", "tech", "Windows, Office, Azure cloud and Xbox"), C("Netflix", "tech", "Video streaming"),
    C("Salesforce", "tech", "Business software"), C("Oracle", "tech", "Databases and cloud"), C("Adobe", "tech", "Creative and document software"),
    C("Uber", "tech", "Rides and delivery"), C("Airbnb", "tech", "Travel stays"), C("Stripe", "tech", "Online payments"),
    C("IBM", "tech", "Enterprise software, cloud and research"), C("Cisco", "tech", "Networking hardware and software"),
    C("Nvidia", "semi", "GPUs and AI computing"), C("Intel", "semi", "CPUs and chip manufacturing"), C("AMD", "semi", "CPUs and GPUs"),
    C("TSMC", "semi", "Contract chip manufacturing"), C("Samsung Semiconductor", "semi", "Memory, foundry and chips"),
    C("SK hynix", "semi", "Memory chips, including HBM"), C("Qualcomm", "semi", "Mobile chips and wireless"),
    C("Micron", "semi", "Memory and storage chips"), C("ASML", "semi", "Lithography machines for chipmaking"),
    C("Applied Materials", "semi", "Chipmaking equipment"), C("Lam Research", "semi", "Etch and deposition equipment"),
    C("KLA", "semi", "Inspection and measurement equipment"), C("Texas Instruments", "semi", "Analog and embedded chips"),
    C("Broadcom", "semi", "Networking chips and software"), C("Analog Devices", "semi", "Analog and mixed-signal chips"),
    C("Lockheed Martin", "defense", "Aircraft, missiles and space systems"), C("RTX (Raytheon)", "defense", "Missiles, radar and jet engines"),
    C("Northrop Grumman", "defense", "Aircraft, space and defense electronics"), C("Boeing", "defense", "Commercial jets, defense and space"),
    C("General Dynamics", "defense", "Submarines, combat vehicles and IT"), C("BAE Systems", "defense", "Defense electronics, ships and vehicles"),
    C("L3Harris", "defense", "Communications, sensors and space"), C("Anduril", "defense", "Autonomous defense systems"),
    C("Palantir", "defense", "Data software for government and business"), C("SpaceX", "defense", "Rockets, spacecraft and Starlink"),
    C("Blue Origin", "defense", "Rockets and space vehicles"), C("Rocket Lab", "defense", "Small rockets and spacecraft"),
    C("Airbus", "defense", "Commercial jets, helicopters and space"), C("Hanwha Aerospace", "defense", "Aircraft engines, defense and space"),
    C("LIG Nex1", "defense", "Guided weapons and defense electronics"), C("Korea Aerospace Industries (KAI)", "defense", "Aircraft and satellites"),
    C("Tesla", "auto", "Electric cars, batteries and energy storage"), C("Hyundai Motor", "auto", "Cars, EVs and hydrogen vehicles"),
    C("Kia", "auto", "Cars and EVs"), C("Rivian", "auto", "Electric trucks and vans"), C("General Motors", "auto", "Cars, trucks and EVs"),
    C("Ford", "auto", "Cars, trucks and EVs"), C("Toyota", "auto", "Cars, hybrids and EVs"), C("BMW", "auto", "Cars and EVs"),
    C("Bosch", "auto", "Car parts, tools and sensors"), C("Hyundai Mobis", "auto", "Car parts and electronics"),
    C("GE Vernova", "energy", "Gas turbines, wind and grid equipment"), C("Siemens Energy", "energy", "Power generation and grid technology"),
    C("NextEra Energy", "energy", "Wind, solar and utilities"), C("ExxonMobil", "energy", "Oil, gas and chemicals"), C("Shell", "energy", "Oil, gas and low-carbon energy"),
    C("LG Energy Solution", "energy", "EV and storage batteries"), C("Samsung SDI", "energy", "Batteries"), C("SK On", "energy", "EV batteries"),
    C("Doosan Enerbility", "energy", "Power plant equipment and nuclear parts"), C("KEPCO", "energy", "Korea's power utility"),
    C("Boston Dynamics", "robotics", "Legged and warehouse robots"), C("Waymo", "robotics", "Self-driving cars"),
    C("Figure", "robotics", "Humanoid robots"), C("Rainbow Robotics", "robotics", "Humanoid and collaborative robots"),
    C("Doosan Robotics", "robotics", "Collaborative robot arms"), C("Intuitive", "robotics", "Surgical robots"),
    C("McKinsey", "consult", "Management consulting"), C("BCG", "consult", "Management consulting"), C("Bain", "consult", "Management consulting"),
    C("Deloitte", "consult", "Consulting and audit"), C("Accenture", "consult", "Technology consulting"),
    C("Oliver Wyman", "consult", "Management and financial services consulting"), C("Kearney", "consult", "Operations and strategy consulting"),
    C("EY-Parthenon", "consult", "Strategy consulting"), C("PwC Strategy&", "consult", "Strategy consulting"),
    R(C("Goldman Sachs", "finance", "Investment banking, markets and asset management"), "ib"), R(C("JPMorgan", "finance", "Investment banking and markets"), "ib"),
    R(C("Morgan Stanley", "finance", "Investment banking and wealth management"), "ib"), R(C("Bank of America", "finance", "Investment banking and markets"), "ib"),
    R(C("Citi", "finance", "Banking and markets"), "markets"), R(C("Evercore", "finance", "Advisory investment banking"), "ib"),
    R(C("Lazard", "finance", "Advisory and asset management"), "ib"), R(C("Blackstone", "finance", "Private equity and real estate"), "am"),
    R(C("BlackRock", "finance", "Asset management"), "am"), R(C("Fidelity", "finance", "Asset management"), "am"),
    R(C("Jane Street", "finance", "Trading"), "quant"), R(C("Citadel", "finance", "Trading and investing"), "quant"),
    R(C("Two Sigma", "finance", "Quantitative investing"), "quant"), R(C("Optiver", "finance", "Market making"), "quant"),
    R(C("Hudson River Trading", "finance", "Algorithmic trading"), "quant"), R(C("Samsung Securities", "finance", "Brokerage and investment banking"), "ib"),
    C("Samsung Electronics", "korea", "Phones, TVs, appliances and chips"), C("LG Electronics", "korea", "Appliances, TVs and car parts"),
    C("SK Telecom", "korea", "Mobile networks and AI"), C("Naver", "korea", "Search, webtoons and cloud"), C("Kakao", "korea", "KakaoTalk, payments and mobility"),
    C("Coupang", "korea", "Online shopping and delivery"), C("Krafton", "korea", "Video games"), C("Nexon", "korea", "Video games"),
    C("POSCO", "korea", "Steel and battery materials"), C("HD Hyundai Heavy Industries", "korea", "Shipbuilding"),
    C("Hanwha Ocean", "korea", "Shipbuilding and offshore"), C("Toss", "korea", "Fintech app")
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

  const roleFor = (ind) => ({tech: "software", semi: "elec", defense: "aero", auto: "mech", energy: "elec", robotics: "mech", consult: "consulting", finance: "ib", korea: "software"}[ind] || "software");
  const roleForCo = c => (c && c.r) || roleFor(c && c.i);
  /* "SpaceX · Mechanical Engineering Internship interview" */
  const internTitle = (co, role, level) => { const t = (roles[role] && roles[role].t) || ""; return `${co || "General"} · ${t ? t + " " : ""}${level === "ng" ? "New Grad" : "Internship"} interview`; };
  return {industries, companies, roles, behavioral, problems, roleFor, roleForCo, internTitle};
})();
