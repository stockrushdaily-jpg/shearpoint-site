/* Shearpoint interview engine: builds the question plan, picks follow-ups and
   scores answers. Runs entirely in the browser; nothing is sent anywhere. */
(function (root) {
  const FILLERS = ["um", "uh", "uhm", "erm", "er", "you know", "kind of", "sort of", "basically", "actually", "literally", "i mean"];
  const words = t => (t.toLowerCase().match(/[a-z0-9%'.-]+/g) || []);
  const countPhrase = (t, p) => {
    const re = new RegExp("(^|[^a-z])" + p.replace(/ /g, "\\s+") + "(?=[^a-z]|$)", "g");
    return (t.toLowerCase().match(re) || []).length;
  };
  const fillerCount = t => FILLERS.reduce((n, f) => n + countPhrase(t, f), 0);
  const hasNumber = t => /\d|percent|twice|half|double|thousand|million/i.test(t);

  const STAR = {
    situation: /\b(when|while|during|at my|in my|last (year|summer|semester)|we were|i was working|there was|our team)\b/i,
    action: /\b(i (built|made|wrote|led|decided|fixed|talked|asked|designed|tested|created|organized|started|changed|proposed|learned|worked|took|set up|planned))\b/i,
    result: /\b(result|so we|in the end|finally|which (meant|led)|ended up|saved|reduced|increased|improved|won|shipped|launched|learned|grade|percent|%)\b/i
  };
  const starParts = t => Object.fromEntries(Object.entries(STAR).map(([k, re]) => [k, re.test(t)]));
  const orderWords = t => (t.toLowerCase().match(/\b(first|second|then|next|because|so|after that|finally|for example|that means)\b/g) || []).length;

  function keywordHits(t, ks) {
    const low = t.toLowerCase();
    return (ks || []).filter(k => low.includes(k.toLowerCase()));
  }

  /* Pull a short thing the person said ("a drone controller") to echo back. */
  function topic(answer) {
    const m = answer.match(/\b(?:built|build|made|designed|design|worked on|work on|led|created|developed|wrote|launched|programmed|coded|tested|ran|started|founded|interned at|working at|work at|studying|study|majoring in)\s+(?:on )?(a |an |the |my |our |some )?([a-z0-9][a-z0-9\- ]{2,40}?)(?=[,.;!?]| and | for | with | because | to | that | which | where | at | in | last | this | next | when | while | during | so | but | or | from | as | over | of | it |$)/i);
    if (!m) return null;
    const t = m[2].trim().split(/\s+/).slice(0, 5).join(" ");
    if (t.length < 3) return null;
    return (m[1] ? "your " : "") + t;
  }

  /* Decide one follow-up for an answer, or null. */
  function followUp(item, answer) {
    const n = words(answer).length;
    const tp = topic(answer);
    if (n < 18) {
      const more = ["Can you say a bit more about that?", "Could you walk me through that a little more?", "Tell me a bit more. What did that look like?"];
      return tp ? `You mentioned ${tp}. Tell me a bit more about that.` : more[n % more.length];
    }
    if (item.kind === "behavioral" || item.kind === "resume" || item.kind === "about") {
      const s = starParts(answer);
      if (!s.result) return tp ? `How did ${tp} turn out in the end? Any numbers you can share?` : (item.f || "What was the result? Any numbers you can share?");
      if (!/\bi\b/i.test(answer) && /\bwe\b/i.test(answer)) return "What was your part specifically?";
      if (!s.action) return "What did you do yourself, step by step?";
      return null;
    }
    if (item.kind === "tech") {
      const hits = keywordHits(answer, item.k);
      if (hits.length < 2) return item.f || "Can you go one level deeper on how that works?";
      if (!/\b(because|so|since|that's why|which means)\b/i.test(answer)) return "Why does it work that way?";
      if (item.deep) return "Good. Let's go one level deeper: what are the trade-offs, and how would you check it in a real test?";
      return null;
    }
    if (item.kind === "why") {
      if (keywordHits(answer, [item.company.toLowerCase().split(" ")[0]]).length === 0 && n < 50)
        return item.f;
      return null;
    }
    return null;
  }

  /* A short, human reaction to what they just said, before the next question. n varies the wording. */
  function react(item, text, n) {
    const t = String(text || ""), low = t.toLowerCase(), w = words(t).length;
    const v = arr => arr[Math.abs(n || 0) % arr.length];
    const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
    if (/\b(not sure|i don'?t know|no idea|i guess|nervous|blanked|blanking|forgot)\b/.test(low) || (w < 8 && item.kind !== "small"))
      return v(["No worries, that one's tricky on the spot. ", "That's okay. Honestly, thinking out loud like that is what we want to hear. ", "All good, it's a hard one. "]);
    if (item.kind === "tech" || item.kind === "code") {
      const hits = keywordHits(t, item.k);
      if (hits.length >= 3) return v(["Ha, okay, you clearly know this one. ", `Nice, I like that you brought up ${hits[0]}. `, "That's a really clean answer. "]);
      if (hits.length === 2) return v(["Yeah, that's a solid way to think about it. ", `Good, ${hits[0]} is exactly the right place to start. `, "Nice, that's pretty much how I'd explain it too. "]);
      if (hits.length === 1) return v(["Okay, you're on the right track. ", "Good start, I see where you're going. ", "Okay, that's part of it. "]);
      return v(["Okay, thanks for walking me through your thinking. ", "Fair enough. We'll go over that one in your feedback. ", "Got it, thanks for giving it a shot. "]);
    }
    const tp = topic(t);
    if (item.kind === "resume" || item.kind === "about")
      return tp ? v([`${cap(tp)} sounds like a really fun project. `, `Oh nice, ${tp} sounds cool. `, `I'd love to hear more about ${tp} sometime. `]) : v(["Oh nice, that's a great background. ", "That's really cool. ", "Love that. "]);
    if (item.kind === "why" || item.kind === "goal") return v(["That's a great reason, and it sounds genuine. ", "I like that. ", "That makes a lot of sense. "]);
    if (item.kind === "behavioral")
      return starParts(t).result ? v(["That's a great outcome. ", "Nice, that sounds hard but worth it. ", "I like how that turned out. "]) : v(["Thanks for sharing that. Those aren't always easy to talk about. ", "Got it, that sounds like a tough spot. "]);
    return v(["Got it. ", "Okay, thanks. "]);
  }

  /* React to what the candidate said like a real interviewer: answer their question, or probe a weak answer.
     Returns {say, again} where again means "ask them to answer again" instead of a follow-up, or null. */
  function coach(item, text, phase) {
    const t = String(text || "").trim(), low = t.toLowerCase();
    if (!t || item.kind === "small" || item.kind === "closing") return null;
    const tech = item.kind === "tech" || item.kind === "code";
    if (/\b(can|could) you (repeat|say) (that|it|the question)|say (that|it) again|repeat the question|what do you mean|i don'?t (get|understand) the question|can you clarify/.test(low))
      return {again: true, say: "Sure, let me put it another way. " + (phase === "follow" && item.followUp ? item.followUp : item.q)};
    if (/\b(is|was) (that|it|this) (bad|ok|okay|wrong|good|fine|alright|a bad answer)\b|\bwas i wrong\b|\bdid i (mess|screw) (that|it) up\b/.test(low)) {
      if (tech) return {say: "It's not bad. You're on the right track, but I'd like the reasoning behind it. Can you explain why it works that way, step by step?"};
      if (/\b(fought|fight|yelled|argued|screamed|shouted|blamed|ignored|quit|gave up|walked away)\b/.test(low))
        return {say: "Honestly, on its own it can come across badly, because interviewers want to see how you handle tough moments with people. It's fixable though. What happened after that, and how would you handle it now?"};
      return {say: "It's a fair start, but it's a little thin. Interviewers want the situation, what you did yourself, and how it turned out. Can you walk me through it that way?"};
    }
    if (tech && /\b(i don'?t know|no idea|not sure|i'?m stuck|can i (get|have) a hint|any hints?|give me a hint)\b/.test(low)) {
      const k = (item.k || []).slice(0, 2).join(" and ");
      return {say: "That's okay, let's reason through it together. " + (k ? `Start from what you know about ${k}. ` : "Start from what you do know. ") + "How would that come into it?"};
    }
    if (!tech && /\b(fought|got into a fight|yelled|screamed|shouted at|blamed (him|her|them)|ignored (him|her|them|it)|i just quit|gave up|walked away|did it all myself)\b/.test(low))
      return {say: "Okay, thanks for being honest. What happened after that? And looking back, how would you handle it now?"};
    if (/\?\s*$/.test(t) && t.split(/\s+/).length <= 25)
      return {again: true, say: "Good question. What I'm really looking for is how you think, so there's no single right answer. Take a moment, then go ahead."};
    return null;
  }

  /* Score one answer (main answer plus its follow-up answer). */
  function scoreAnswer(item, text, seconds) {
    const w = words(text), n = w.length;
    const fill = fillerCount(text);
    const per100 = n ? fill / n * 100 : 0;
    const wpm = seconds > 3 && n ? Math.round(n / (seconds / 60)) : null;
    let clarity = 100 - per100 * 6;
    if (wpm && (wpm < 100 || wpm > 180)) clarity -= 12;
    if (n < 15) clarity -= 15;
    let structure, depth, missing = [];
    if (item.kind === "tech" || item.kind === "code") {
      const hits = keywordHits(text, item.k);
      structure = 45 + Math.min(orderWords(text), 5) * 11;
      depth = Math.min(100, 30 + Math.min(n, 120) / 120 * 35 + (item.k && item.k.length ? hits.length / Math.min(item.k.length, 4) * 35 : 20));
      if (item.k && hits.length < 2) missing.push("key ideas like " + item.k.slice(0, 3).join(", "));
    } else {
      const s = starParts(text);
      const parts = Object.values(s).filter(Boolean).length;
      structure = 35 + parts * 20 + Math.min(orderWords(text), 3) * 2;
      depth = Math.min(100, 30 + Math.min(n, 150) / 150 * 50 + (hasNumber(text) ? 20 : 0));
      if (item.kind !== "small" && item.kind !== "closing") {
        if (!s.situation) missing.push("the situation");
        if (!s.action) missing.push("what you did yourself");
        if (!s.result) missing.push("the result");
        if (!hasNumber(text)) missing.push("a number that shows impact");
      }
    }
    const clamp = x => Math.max(0, Math.min(100, Math.round(x)));
    return {words: n, fillers: fill, wpm, clarity: clamp(clarity), structure: clamp(structure), depth: clamp(depth), missing};
  }

  function summarize(results) {
    const scored = results.filter(r => r.item.kind !== "small" && r.item.kind !== "closing" && r.text.trim());
    if (!scored.length) return null;
    const avg = k => Math.round(scored.reduce((a, r) => a + r.score[k], 0) / scored.length);
    const clarity = avg("clarity"), structure = avg("structure"), depth = avg("depth");
    const overall = Math.round((clarity + structure + depth) / 3);
    const fillers = scored.reduce((a, r) => a + r.score.fillers, 0);
    const wpms = scored.map(r => r.score.wpm).filter(Boolean);
    const wpm = wpms.length ? Math.round(wpms.reduce((a, b) => a + b, 0) / wpms.length) : null;
    const low = [["clarity", clarity], ["structure", structure], ["depth", depth]].sort((a, b) => a[1] - b[1])[0][0];
    const tips = {
      clarity: fillers >= 2 ? "Cut the filler words. Pause silently instead of saying \"um\" or \"like\"." : "Slow down a little and finish each sentence before starting the next.",
      structure: "Give every story a shape: the situation, what you did, and the result, in that order.",
      depth: "Go one level deeper. Explain why it works and add a real number from your own work."
    };
    return {overall, clarity, structure, depth, fillers, wpm, fix: tips[low], weakest: low};
  }

  /* Pull projects, roles and skills out of resume text. */
  function parseResume(text) {
    const lines = text.split(/\r?\n/).map(l => l.replace(/^[\s•●▪◦\-*–]+/, "").trim()).filter(Boolean);
    const out = {projects: [], roles: [], upcoming: [], skills: [], raw: text.slice(0, 4000)};
    const now = new Date(), year = now.getFullYear();
    const DATE = /\s*[|,(–—-]*\s*((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?|spring|summer|fall|autumn|winter)?\s*\b(19|20)\d{2}\b(\s*[-–—to]+\s*(present|now|current|((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?|spring|summer|fall|autumn|winter)?\s*\b(19|20)\d{2}\b))?\s*\)?\s*$/i;
    const isUpcoming = l => /\b(incoming|upcoming|future|starting|start date|will join|accepted|offer)\b/i.test(l) || (l.match(/\b(20\d{2})\b/g) || []).some(y => +y > year) || (/\b(20\d{2})\b/.test(l) && (l.match(/\b(20\d{2})\b/g) || []).every(y => +y === year) && /\bsummer\b/i.test(l) && now.getMonth() < 5);
    let sec = "";
    for (const l of lines) {
      const h = l.toLowerCase().replace(/[:\s]+$/, "");
      if (/^(projects?|personal projects|academic projects)$/.test(h)) { sec = "projects"; continue; }
      if (/^(experience|work experience|professional experience|employment|internships?|research experience)$/.test(h)) { sec = "roles"; continue; }
      if (/^(skills|technical skills|skills & interests|tools)$/.test(h)) { sec = "skills"; continue; }
      if (/^(education|awards|honors|activities|leadership|certifications|interests|summary|objective)$/.test(h)) { sec = ""; continue; }
      if (sec === "projects" && l.length <= 90 && out.projects.length < 3 && !/^(built|designed|developed|created|used|wrote|led)\b/i.test(l)) out.projects.push(l.replace(/\s+[|–]\s+.*$/, "").replace(/\s+-\s+.*\d{4}.*$/, "").replace(/\s*\(?\b(19|20)\d{2}\b.*$/, "").trim());
      if (sec === "roles" && l.length <= 90 && out.roles.length < 3 && /(intern|engineer|assistant|researcher|developer|analyst|lead|manager|technician)/i.test(l)) { out.roles.push(l.replace(DATE, "").replace(/[\s,|–—-]+$/, "").trim()); out.upcoming.push(isUpcoming(l)); }
      if (sec === "skills") l.split(/[,;|]/).map(s => s.replace(/^[a-z ]+:\s*/i, "").trim()).filter(s => s && s.length < 30).forEach(s => out.skills.length < 8 && out.skills.push(s));
    }
    if (!out.projects.length) {
      lines.filter(l => /^(built|designed|developed|created|led)\b/i.test(l) && l.length < 140).slice(0, 2).forEach(l => out.projects.push(l.replace(/\.$/, "")));
    }
    return out;
  }

  function pick(arr, n, seed) {
    const a = arr.slice(); let s = seed || Date.now();
    for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n);
  }

  /* Who the AI interviewers play, picked from the company's industry and the candidate's field. */
  function personas(opts) {
    const ind = opts.industry || "", r = opts.role || "general";
    const co = opts.company && opts.company !== "the company" ? opts.company : "";
    const poss = n => /s$/i.test(n) ? n + "'" : n + "'s";
    const at = co ? poss(co) : "the firm's";
    const BIZ = {
      ib: [`a vice president in ${at} investment banking group`, "an analyst on the deal team", "investment banking analyst"],
      markets: [`a managing director on ${at} trading floor`, "a trader on the desk", "trader"],
      quant: [`a senior trader at ${co || "the firm"}`, "a quant researcher", "quant researcher"],
      am: [`a portfolio manager at ${co || "the firm"}`, "an investment analyst on the team", "investment analyst"],
      corpfin: [`the finance manager at ${co || "the company"}`, "a financial analyst on the team", "financial analyst"],
      consulting: [`an engagement manager at ${co || "the firm"}`, "a consultant on the team", "consultant"]
    };
    if (BIZ[r]) return {maya: BIZ[r][0], dev: BIZ[r][1], devShort: BIZ[r][2]};
    const teamName = {software: "software", embedded: "embedded software", mech: "mechanical", elec: "hardware", aero: "aerospace", civil: "structural engineering", chem: "process engineering", data: "data science", general: ""}[r] || "";
    const pick = (map, d) => map[ind] || d;
    const dev = {
      software: pick({semi: "embedded software engineer", auto: "embedded software engineer", robotics: "robotics software engineer", defense: "flight software engineer", tech: "senior backend engineer", consult: "quant developer", industrial: "automation software engineer", medtech: "software engineer for medical devices"}, "senior software engineer"),
      embedded: pick({semi: "firmware engineer", auto: "embedded software engineer", robotics: "robotics firmware engineer", defense: "flight software engineer", energy: "controls firmware engineer", tech: "firmware engineer"}, "embedded software engineer"),
      mech: pick({semi: "thermal-mechanical engineer", auto: "vehicle structures engineer", defense: "mechanical design engineer", energy: "thermal systems engineer", robotics: "mechatronics engineer", tech: "product design engineer", industrial: "manufacturing engineer", medtech: "R&D engineer", build: "mechanical engineer"}, "mechanical design engineer"),
      elec: pick({semi: "analog circuit design engineer", auto: "power electronics engineer", energy: "power electronics engineer", robotics: "embedded hardware engineer", defense: "RF and avionics engineer", tech: "hardware engineer", industrial: "controls engineer", medtech: "electrical design engineer"}, "electrical design engineer"),
      aero: pick({defense: "propulsion engineer"}, "structures and loads engineer"),
      civil: pick({build: "project engineer"}, "structural engineer"), chem: pick({semi: "process integration engineer", energy: "battery materials engineer"}, "process engineer"),
      data: pick({consult: "quantitative researcher"}, "data scientist"), general: ""
    }[r] || "senior engineer";
    const mgr = r === "general" ? "hiring manager" : (r === "data" ? "data science manager" : "engineering manager");
    const where = co ? `${poss(co)} ${teamName ? teamName + " " : ""}team` : (teamName ? `a ${teamName} team` : "the team");
    const an = /^(?:[aeiou]|R&D|RF\b|FPGA|HR\b)/i.test(dev) ? "an" : "a";
    return {maya: `the ${mgr} for ${where}`, dev: `${an} ${dev} on the team`, devShort: dev};
  }

  /* Build the interview plan. */
  function buildPlan(SP, opts) {
    const general = !opts.company || opts.company === "the company";
    const co = general ? "the company" : opts.company;
    const ind = SP.industries[opts.industry] || null;
    const role = SP.roles[opts.role] || SP.roles.general;
    const seed = opts.seed || Date.now();
    const plan = [];
    const lead = "Maya", tech = "Dev";
    const ps = personas({company: co, industry: opts.industry, role: opts.role});
    plan.push({kind: "small", who: lead, q: opts.panel
      ? `Hi! Thanks for joining. I'm Maya, an AI interviewer, and today I'm playing ${ps.maya}. This is Dev, also AI, playing ${ps.dev}. How's your day going?`
      : `Hi! Thanks for joining. I'm Maya, an AI interviewer, and today I'm playing ${ps.maya}. How's your day going?`});
    plan.push({kind: "about", who: lead, pre: "Great, thanks for sharing. ", q: "Let's start easy. Tell us a little about yourself.", f: "What's one project you're proud of, and what was your part?"});
    /* fmt is the company's real interview format from candidate reports:
       beh = behavioral only, tech = straight technical, proj = deep dive into your projects, mixed = some of each. */
    const fmt = opts.fmt || (opts.behHeavy ? "beh-lean" : "mixed");
    const mins = opts.minutes || 45;
    if (general) plan.push({kind: "goal", who: lead, q: "What kind of role are you hoping to land next, and why that one?"});
    else if (fmt !== "tech" && fmt !== "code") plan.push({kind: "why", who: lead, company: co, q: `Why do you want to work at ${co}?`, f: `What specifically about ${co} stands out to you compared with other companies?`});
    if (fmt === "proj" && opts.role !== "general") {
      plan.push({kind: "resume", who: tech, q: "Pick the most technical project you've worked on. Walk me through it from the problem to the result, and tell me exactly which parts you did yourself.", f: "Why did you choose that design over the other options you had?"});
      plan.push({kind: "resume", who: tech, q: "In that project, what number or measurement told you it was working? How did you get it?", f: "What broke along the way, and how did you find the cause?"});
      plan.push({kind: "resume", who: tech, q: "If you had to build it again with half the budget and half the time, what would you change?", f: "What would you refuse to cut, and why?"});
    }
    const ng = opts.level === "ng";
    if (ng && opts.present && opts.role !== "general")
      plan.push({kind: "resume", who: lead, q: "We'd like a short presentation on the project you're proudest of, about five minutes: the problem, your design and why, how you tested it, and what you'd change. Take it away whenever you're ready.", f: "What was the biggest trade-off you made, and what data backed it up?"});
    const r = opts.resume;
    if (r) {
      if (r.projects[0]) plan.push({kind: "resume", who: tech, q: `I see "${r.projects[0]}" on your resume. Walk me through what you built and what your part was.`, f: "What was the hardest problem in it, and how did you solve it?"});
      if (r.roles[0] && r.upcoming && r.upcoming[0]) plan.push({kind: "goal", who: lead, q: `I see you're starting as ${r.roles[0].replace(/^(incoming|upcoming)\s+/i, "").replace(/,\s*/, " at ")}. What are you hoping to work on there, and why did you pick it?`});
      else if (r.roles[0]) plan.push({kind: "resume", who: lead, q: `Tell me about your work as ${r.roles[0].replace(/,\s*/, " at ")}. What did you work on?`, f: "What was the result of your work there?"});
      else if (r.skills[0]) plan.push({kind: "resume", who: tech, q: `You list ${r.skills[0]} on your resume. Tell me about a time you actually used it.`, f: "What would you do differently if you did it again?"});
    }
    if (opts.role !== "general" && fmt !== "beh") {
      const coding = (opts.role === "software" || opts.role === "data") && root.SPCode && root.SPCode.problems.length;
      const bankAll = (SP.bank && SP.bank[opts.role]) || [];
      /* concept questions: different topics, with one that fits the company's industry when there is one */
      let shuffled = pick(bankAll.filter(q => !q.ind || !opts.industry || q.ind.includes(opts.industry)), bankAll.length, seed + 11);
      /* topics the company is known to ask about come first */
      const tre = opts.topics && opts.topics.length ? new RegExp(opts.topics.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i") : null;
      if (tre) shuffled = shuffled.filter(q => tre.test(q.t) || tre.test(q.q)).concat(shuffled.filter(q => !(tre.test(q.t) || tre.test(q.q))));
      const fit = shuffled.filter(q => q.ind && opts.industry && q.ind.includes(opts.industry));
      /* how many technical questions fit the call: about 5 minutes each, about 20 for a coding problem */
      const overhead = fmt === "tech" ? 7 : fmt === "proj" ? 27 : 15;
      let nTech = coding ? Math.max(1, Math.round((mins - overhead - 20) / 6)) : Math.max(fmt === "proj" ? 1 : 3, Math.round((mins - overhead - (ng && opts.present ? 8 : 0)) / 5));
      if (fmt === "beh-lean") nTech = Math.max(2, Math.round(nTech / 2));
      const nWorked = coding ? 0 : (nTech >= 5 ? 2 : 1);
      const nConcepts = Math.max(1, nTech - nWorked - 1);
      const concepts = [];
      if (fit[0]) concepts.push(fit[0]);
      for (const q of shuffled) { if (concepts.length >= nConcepts) break; if (!concepts.includes(q) && !concepts.some(c => c.t === q.t)) concepts.push(q); }
      for (const q of shuffled) { if (concepts.length >= nConcepts) break; if (!concepts.includes(q)) concepts.push(q); }
      const asTech = q => ({kind: "tech", who: tech, q: q.q, k: q.k, a: q.a, f: q.f, topic: q.t, deep: ng});
      let worked = null, worked2 = null;
      if (coding) {
        const pool = ng ? root.SPCode.problems.filter(p => p.level !== "Easy") : root.SPCode.problems;
        const cp = pick(pool.length ? pool : root.SPCode.problems, 1, seed + 5)[0];
        worked = {kind: "code", who: tech, prob: cp, k: cp.k, q: `Let's do a coding problem. I've put it in the code pad on your screen. ${cp.say} Talk me through your idea first, then code it in any language you like.`, f: "What's the time and space complexity of your solution?"};
      } else {
        const probs = (SP.problems || []).filter(p => p.r === opts.role);
        const two = pick(probs, nWorked, seed + 3);
        const asWorked = prob => prob ? {kind: "tech", who: tech, q: prob.q, k: prob.k, a: prob.a, f: "How would you sanity-check that answer?", topic: prob.t, deep: ng} : null;
        worked = asWorked(two[0]); worked2 = asWorked(two[1]);
      }
      const indQ = ind ? pick(ind.qs, 1, seed)[0] : null;
      const techItems = [];
      if (concepts[0]) techItems.push(asTech(concepts[0]));
      if (worked) techItems.push(worked);
      if (concepts[1]) techItems.push(asTech(concepts[1]));
      if (indQ) techItems.push(Object.assign({kind: "tech", who: tech}, indQ));
      if (worked2) techItems.push(worked2);
      concepts.slice(2).forEach(q => techItems.push(asTech(q)));
      if (!techItems.length) pick(role.qs || [], 2, seed).forEach(t => techItems.push(Object.assign({kind: "tech", who: tech}, t)));
      /* a straight technical call keeps going with field questions until the time is used */
      if (fmt === "tech" && !coding && techItems.length < nTech) {
        const extra = concepts.length < bankAll.length ? shuffled.filter(q => !concepts.includes(q)).slice(0, nTech - techItems.length) : [];
        extra.forEach(q => techItems.push(asTech(q)));
      }
      techItems.slice(0, fmt === "tech" ? Math.max(nTech, techItems.length) : techItems.length).forEach(t => plan.push(t));
    }
    if (fmt === "beh" && opts.role !== "general")
      plan.push({kind: "resume", who: lead, q: "Tell me about the project on your resume you're proudest of. What was your part, and what did you learn?", f: "What would your teammates say you did best on it?"});
    const nBeh = fmt === "tech" || fmt === "code" ? 0 : fmt === "beh" ? Math.min(8, Math.max(3, Math.round((mins - 14) / 5))) :
      (opts.role === "general" || fmt === "beh-lean") ? 3 : fmt === "proj" ? 1 : (mins >= 55 ? 2 : 1);
    pick(SP.behavioral, nBeh, seed + 7).forEach(b => plan.push(Object.assign({kind: "behavioral", who: lead}, b)));
    plan.push({kind: "closing", who: lead, q: "That's all our questions. Do you have any questions for us?"});
    return plan;
  }

  const api = {buildPlan, personas, followUp, coach, react, topic, scoreAnswer, summarize, parseResume, fillerCount, starParts, words};
  if (typeof module !== "undefined") module.exports = api; else root.SPEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
