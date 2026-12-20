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
    consult: {name: "Consulting & finance",
      rounds: ["Case or estimation", "Technical or math", "Behavioral"],
      format: "Case interviews and estimation questions for consulting, and math, probability or coding for finance and trading roles.",
      qs: [
        {q: "Estimate how many electric cars are sold in Korea each year. Talk me through it.", k: ["population", "households", "percent", "assume", "cars", "year"], f: "Which of your assumptions is the shakiest?"},
        {q: "A client's profit fell 20 percent. How would you find out why?", k: ["revenue", "cost", "price", "volume", "customers", "market"], f: "What would you check first, and why?"},
        {q: "Explain what a stock option is in simple words.", k: ["right", "price", "buy", "sell", "expire", "strike"], f: "Why would someone buy one?"},
        {q: "How would you check whether a trading strategy really works?", k: ["backtest", "data", "risk", "overfit", "sample", "costs"], f: "How would you avoid fooling yourself?"}
      ]},
    korea: {name: "Korean majors",
      rounds: ["Coding or aptitude test", "Technical interview", "Personality and culture interview"],
      format: "Often an online coding or aptitude test first, then a technical interview on your field and a personality interview.",
      qs: [
        {q: "Explain a technical topic from your major that you know really well.", k: ["because", "example", "used", "how"], f: "Can you give a real example of where it's used?"},
        {q: "How would you work with a team spread across Korea and other countries?", k: ["communication", "time", "meeting", "document", "language"], f: "Tell me about a time you worked with people far away."}
      ]}
  };

  const C = (n, i, w) => ({n, i, w});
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
    C("Goldman Sachs", "consult", "Investment banking"), C("JPMorgan", "consult", "Banking"), C("Jane Street", "consult", "Trading"),
    C("Citadel", "consult", "Trading and investing"), C("Two Sigma", "consult", "Quantitative investing"),
    C("Samsung Electronics", "korea", "Phones, TVs, appliances and chips"), C("LG Electronics", "korea", "Appliances, TVs and car parts"),
    C("SK Telecom", "korea", "Mobile networks and AI"), C("Naver", "korea", "Search, webtoons and cloud"), C("Kakao", "korea", "KakaoTalk, payments and mobility"),
    C("Coupang", "korea", "Online shopping and delivery"), C("Krafton", "korea", "Video games"), C("Nexon", "korea", "Video games"),
    C("POSCO", "korea", "Steel and battery materials"), C("HD Hyundai Heavy Industries", "korea", "Shipbuilding"),
    C("Hanwha Ocean", "korea", "Shipbuilding and offshore"), C("Toss", "korea", "Fintech app")
  ];

  const roles = {
    software: {name: "Software / CS", qs: [
      {q: "What's the difference between a process and a thread?", k: ["memory", "shared", "scheduling", "independent", "context"], f: "When would you pick one over the other?"},
      {q: "How would you check two strings are anagrams of each other, and how fast is it?", k: ["count", "hash", "sort", "linear", "n"], f: "Can you do it without sorting?"},
      {q: "Explain what a hash map is and why lookups are fast.", k: ["key", "hash", "bucket", "collision", "constant"], f: "What happens when two keys collide?"}]},
    mech: {name: "Mechanical", qs: [
      {q: "Explain the difference between stress and strain.", k: ["force", "area", "deformation", "length", "modulus"], f: "How are they related for a metal before it yields?"},
      {q: "How would you pick a material for a light but strong bracket?", k: ["strength", "weight", "density", "stiffness", "cost", "aluminum"], f: "How would that change if it gets hot?"},
      {q: "How does heat move through a wall, and how would you slow it down?", k: ["conduction", "convection", "radiation", "insulation", "resistance"], f: "Which of those matters most for a house wall?"}]},
    elec: {name: "Electrical / ECE", qs: [
      {q: "Explain how a voltage divider works and when it stops working well.", k: ["resistor", "ratio", "load", "current", "series"], f: "Why is it a bad way to power a circuit?"},
      {q: "What does a decoupling capacitor do on a circuit board?", k: ["noise", "supply", "current", "frequency", "close"], f: "Why put it close to the chip?"},
      {q: "Explain the Nyquist rate and what happens if you sample too slowly.", k: ["twice", "frequency", "aliasing", "sample", "filter"], f: "How would you prevent aliasing in practice?"}]},
    aero: {name: "Aerospace", qs: [
      {q: "Explain how a wing makes lift.", k: ["pressure", "angle", "attack", "airflow", "faster", "down"], f: "What happens when the angle of attack gets too high?"},
      {q: "Explain the rocket equation in words.", k: ["exhaust", "velocity", "mass", "fuel", "ratio"], f: "Why do rockets use stages?"},
      {q: "Why are airplane windows rounded?", k: ["stress", "corner", "concentration", "pressure", "fatigue", "crack"], f: "Where else does that idea show up in design?"}]},
    civil: {name: "Civil / structural", qs: [
      {q: "How would you design a beam to carry a heavy load?", k: ["moment", "depth", "material", "deflection", "support"], f: "Why does making it deeper help so much?"},
      {q: "Why does concrete need steel rebar?", k: ["tension", "compression", "crack", "steel", "bottom"], f: "Where would the rebar go in a simple beam?"}]},
    chem: {name: "Chemical / materials", qs: [
      {q: "What's the difference between yield strength and ultimate strength?", k: ["elastic", "plastic", "permanent", "break", "stress"], f: "Which one would you design to, and why?"},
      {q: "How would you scale up a process from the lab to a factory?", k: ["heat", "mixing", "safety", "cost", "pilot", "rate"], f: "What usually goes wrong first?"}]},
    data: {name: "Data / ML", qs: [
      {q: "How would you tell whether a model is overfitting?", k: ["training", "validation", "test", "gap", "regularization", "data"], f: "What would you do about it?"},
      {q: "Explain precision and recall with an example.", k: ["false", "positive", "negative", "trade", "threshold"], f: "When would you care more about recall?"}]},
    general: {name: "General / behavioral only", qs: []}
  };

  const behavioral = [
    {q: "Tell me about a time you disagreed with a teammate. What happened?", star: true, f: "What was the result in the end?"},
    {q: "Tell me about a project that went wrong. What did you learn?", star: true, f: "What would you do differently now?"},
    {q: "Tell me about a time you had to learn something new very quickly.", star: true, f: "How did you know you'd learned it well enough?"},
    {q: "Describe a time you took the lead on something without being asked.", star: true, f: "What was your part specifically, not the team's?"}
  ];

  const roleFor = (ind) => ({tech: "software", semi: "elec", defense: "aero", auto: "mech", energy: "elec", robotics: "mech", consult: "general", korea: "software"}[ind] || "software");
  return {industries, companies, roles, behavioral, roleFor};
})();
