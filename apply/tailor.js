/* Shearpoint resume tailoring. Free: it runs in the person's own browser, with no AI service.
   It only uses what is already in the person's resume and their own notes. It never adds a
   job, a project, a number or a skill they didn't write. What it does for each job posting:
   1. reads the posting into a checklist (required, preferred, duties), with exact terms;
   2. finds which of the person's bullets prove each item, and lists the gaps;
   3. puts the bullets and projects that match first, adds the posting's own spelling of a
      term next to the person's (finite element analysis -> finite element analysis (FEA)),
      puts matching skills first, and keeps the resume to one page;
   4. checks every changed bullet against the original (same numbers, no new tools or skills)
      and puts it back as written if anything differs;
   5. draws a plain one-column PDF with a real text layer, which applicant tracking systems read.
   The same file runs on the Auto-apply page and inside the Shearpoint add-on. */
(function (root) {
  "use strict";

  // Skill and tool names. The first spelling is the usual one; the rest mean exactly the same
  // thing, so swapping between them never changes what the person claims.
  // loose: true = used for matching only, never added to a bullet or the skills list.
  const TERMS = [
    ["SolidWorks", "solid works"], ["CAD", "computer-aided design", "computer aided design"], ["Creo", "pro/engineer", "pro engineer"],
    ["Siemens NX", "unigraphics", "nx cad"], ["CATIA"], ["Fusion 360", "fusion360"], ["AutoCAD"], ["Autodesk Inventor", "inventor"], ["Onshape"],
    ["FEA", "finite element analysis", "finite-element analysis", "finite element"], ["CFD", "computational fluid dynamics"],
    ["GD&T", "geometric dimensioning and tolerancing", "geometric dimensioning & tolerancing"], ["ANSYS", "ansys mechanical", "ansys fluent", "ansys workbench"],
    ["Abaqus"], ["COMSOL"], ["Star-CCM+", "starccm+", "star ccm+"], ["Nastran"], ["MATLAB"], ["Simulink"], ["LabVIEW"], ["Python"], ["C++", "cpp"], ["C#"],
    ["Java"], ["JavaScript", "js"], ["TypeScript"], ["SQL"], ["R"], ["Rust"], ["Go", "golang"], ["Verilog"], ["VHDL"], ["Git", "github"], ["Linux"], ["ROS", "robot operating system"],
    ["Excel", "microsoft excel", "ms excel"], ["PLM"], ["ERP"], ["SAP"], ["Arduino"], ["Raspberry Pi"], ["PCB", "printed circuit board", "printed circuit boards"], ["Altium"], ["KiCad"],
    ["oscilloscope", "oscilloscopes"], ["soldering"], ["DAQ", "data acquisition"], ["PLC", "programmable logic controller", "programmable logic controllers"],
    ["3D printing", "additive manufacturing", "3d-printing", "3d printed", "3d-printed"], ["CNC", "cnc machining", "computer numerical control"], ["machining", "machined", "mill", "lathe"],
    ["welding", "tig welding", "mig welding"], ["sheet metal"], ["injection molding", "injection moulding"], ["DFM", "design for manufacturing", "design for manufacturability"],
    ["DFMEA", "design fmea", "design failure mode and effects analysis"], ["FMEA", "failure mode and effects analysis", "failure modes and effects analysis"],
    ["root cause analysis", "rca"], ["SPC", "statistical process control"], ["Six Sigma", "lean six sigma"], ["lean manufacturing"], ["Kaizen"],
    ["tolerance analysis", "tolerance stack-up", "tolerance stackup", "tolerance stack up", "stack-up analysis"], ["BOM", "bill of materials", "bills of materials"],
    ["engineering drawings", "technical drawings", "2d drawings", "mechanical drawings"], ["heat transfer"], ["thermal analysis", "thermal simulation"], ["thermal management"],
    ["thermodynamics"], ["fluid mechanics", "fluid dynamics"], ["statics"], ["dynamics", "loose"], ["vibration", "vibrations", "modal analysis"],
    ["structural analysis", "stress analysis"], ["mechatronics"], ["control systems", "controls engineering", "feedback control"], ["PID", "pid control", "pid controller"],
    ["machine learning", "ml"], ["computer vision"], ["deep learning"], ["data analysis", "data analytics"], ["semiconductor", "semiconductors"], ["metrology"],
    ["vacuum systems", "vacuum system", "ultra-high vacuum", "uhv"], ["optics", "optical"], ["robotics", "robotic"], ["automation", "automated"], ["composites", "composite materials", "carbon fiber"],
    ["materials selection", "material selection"], ["battery", "batteries", "battery cells", "battery pack"], ["propulsion"], ["avionics"], ["hydraulics", "hydraulic"], ["pneumatics", "pneumatic"],
    ["prototyping", "prototype", "prototypes", "prototyped"], ["testing", "test", "tests", "tested", "loose"], ["validation", "verification and validation", "v&v", "loose"],
    ["test fixtures", "test fixture", "fixtures", "fixture"], ["assembly", "assemblies", "loose"], ["manufacturing", "loose"], ["design reviews", "design review"],
    ["project management"], ["technical writing", "technical documentation"], ["cross-functional", "cross functional", "loose"],
    ["CAM", "computer-aided manufacturing", "computer aided manufacturing"], ["schematics", "schematic"], ["wiring diagrams", "wiring diagram"], ["block diagrams", "block diagram"],
    ["wire harnesses", "wire harness", "harnessing", "cable harness", "cable harnesses"], ["connectors", "connector"], ["Zuken"], ["AI"], ["data structures"], ["algorithms"],
    ["cleanroom", "clean room"], ["HVAC"], ["piping", "p&id", "p&ids"], ["Revit"], ["MES"], ["SolidWorks Simulation"], ["Minitab"], ["JMP"],
  ].map((a) => {
    const loose = a.includes("loose");
    const forms = a.filter((x) => x !== "loose");
    return { name: forms[0], forms, loose };
  });

  const ACRONYM = /^[A-Z0-9&+#.\-/]{2,8}$/;
  // Using one of these tools is proof of the broader skill (SolidWorks means CAD).
  const IMPLIES = {
    CAD: ["SolidWorks", "Creo", "Siemens NX", "CATIA", "Fusion 360", "AutoCAD", "Autodesk Inventor", "Onshape"],
    machining: ["CNC"],
    PCB: ["Altium", "KiCad"],
  };
  const byName = (n) => TERMS.find((t) => t.name === n);

  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // Whole-word match that also works for C++, GD&T and the like.
  const reCache = new Map();
  function formRe(f, flags = "i") {
    const k = f + "/" + flags;
    if (!reCache.has(k)) reCache.set(k, new RegExp("(^|[^A-Za-z0-9+#&])(" + esc(f).replace(/\\ /g, "[\\s-]+") + ")(?![A-Za-z0-9+#&])", flags));
    return reCache.get(k);
  }
  // Short all-caps names (R, Go, NX, ML) only count when written that way, so "go" and "r" in
  // a sentence don't match.
  function hasForm(text, f) {
    if (f.length <= 3 && /^[a-z]+$/i.test(f) && f !== f.toLowerCase()) return formRe(f, "").test(text);
    if (f.length <= 2) return formRe(f, "").test(text);
    return formRe(f).test(text);
  }
  function findTerms(text) {
    const out = [];
    for (const t of TERMS) {
      const f = t.forms.find((x) => hasForm(text, x));
      if (f) out.push({ term: t, form: f });
    }
    return out;
  }

  /* ---------- the job posting ---------- */
  const H_REQ = /\b(basic|minimum|required|requirements?|must[- ]haves?|what you('|’)?ll need|you('|’)?ll need|what we('|’)?re looking for|who you are|about you|you have|qualifications)\b/i;
  const H_PREF = /\b(preferred|nice[- ]to[- ]haves?|bonus|desired|pluses|a plus|extra credit|stand out|ideal(ly)?)\b/i;
  const H_DUTY = /^(role|the job|duties)\s*:?$|\b(responsibilit|what you('|’)?ll do|you('|’)?ll do|the role|you will|day[- ]to[- ]day|your impact|what you will be doing|job duties)\b/i;
  const H_SKIP = /\b(benefits|perks|compensation|salary|pay range|equal opportunity|eeo|about us|about the company|who we are|our mission|itar|export control|accommodation|privacy)\b/i;

  function readPosting(text) {
    const lines = String(text || "").replace(/\r/g, "").split(/\n|(?<=[.;:])\s{2,}|\s[•·▪●]\s/).map((l) => l.trim()).filter(Boolean);
    let mode = "other";
    const weights = { req: 3, pref: 2, duty: 1.5, other: 1, skip: 0 };
    const found = new Map();
    for (const line of lines) {
      const short = line.length < 70 && !/[.!?]$/.test(line);
      if (short && H_SKIP.test(line)) { mode = "skip"; continue; }
      if (short && H_PREF.test(line)) { mode = "pref"; continue; }
      if (short && H_REQ.test(line)) { mode = "req"; continue; }
      if (short && H_DUTY.test(line)) { mode = "duty"; continue; }
      let m = mode;
      // A line inside any section can still say "preferred" or "required" itself.
      if (m !== "skip" && /\b(preferred|a plus|nice to have|bonus)\b/i.test(line)) m = "pref";
      else if (m !== "skip" && /\b(required|must have|must be|minimum)\b/i.test(line)) m = "req";
      const w = weights[m];
      if (!w) continue;
      for (const { term, form } of findTerms(line)) {
        const cur = found.get(term.name) || { name: term.name, term, weight: 0, count: 0, section: m, form };
        cur.count++;
        if (w > cur.weight) { cur.weight = w; cur.section = m; cur.form = form; }
        found.set(term.name, cur);
      }
    }
    const items = [...found.values()].map((x) => ({ ...x, score: x.weight * (1 + Math.min(3, x.count - 1) * 0.25) }));
    items.sort((a, b) => b.score - a.score);
    const title = (lines.find((l) => /\b(intern|internship|co-?op|engineer|scientist|analyst|technician|developer)\b/i.test(l) && l.length < 90) || "").replace(/\s+/g, " ");
    return { items, title };
  }

  /* ---------- the resume ---------- */
  const SECTION = /^(education|academics?|(relevant |work |professional |engineering |technical |industry |research )?experience|employment|internships?|(technical |engineering |academic |personal |selected |relevant )?projects?|leadership( (and|&) (activities|involvement|experience))?|leadership experience|activities|involvement|extracurriculars?|(technical )?skills( (and|&) (interests|certifications|tools))?|skills\s*&\s*interests|tools|awards( (and|&) honors)?|honors( (and|&) awards)?|certifications?|publications|research|relevant coursework|coursework|volunteer(ing)?( experience)?|languages|interests|summary|profile|objective)\s*:?$/i;
  const BULLET = /^\s*[•·▪●◦‣\-–*➢►■□✓]\s*/;
  const DATE = /((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d\d\s*(-|–|—|to)\s*(((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d\d|present|current|now)|(expected|anticipated|exp\.?)\s+((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)?(19|20)\d\d|(spring|summer|fall|winter)\s+(19|20)\d\d(\s*(-|–|—)\s*((spring|summer|fall|winter)\s+)?(19|20)\d\d)?|((jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+)(19|20)\d\d$/i;

  const DATE_END = new RegExp("[\\s,|]+(" + DATE.source.replace(/\$/g, "") + ")\\s*$", "i");

  function kindOf(name) {
    const n = name.toLowerCase();
    if (/skill|tools|languages|interests|coursework|certif/.test(n)) return "list";
    if (/project/.test(n)) return "projects";
    if (/education|academic/.test(n)) return "education";
    if (/summary|profile|objective/.test(n)) return "summary";
    return "entries";
  }

  function readResume(text) {
    const raw = String(text || "").replace(/\r/g, "").replace(/\t/g, " ").replace(/\u00a0/g, " ");
    const lines = raw.split("\n").map((l) => l.replace(/\s+$/, "")).filter((l) => l.trim());
    const header = [], sections = [];
    let sec = null, entry = null, lastBullet = null, id = 0;
    for (const line0 of lines) {
      const line = line0.trim();
      const bare = line.replace(/[:\s]+$/, "");
      const isHead = bare.length <= 48 && (SECTION.test(bare) || (/^[A-Z][A-Z &/,]{3,}$/.test(bare) && !DATE.test(bare) && bare.split(" ").length <= 5));
      if (isHead) {
        sec = { name: bare, kind: kindOf(bare), entries: [], lines: [] };
        sections.push(sec); entry = null; lastBullet = null; continue;
      }
      if (!sec) { header.push(line); continue; }
      if (sec.kind === "list" || sec.kind === "summary") {
        if (!BULLET.test(line) && sec.lines.length && /^[a-z(&,]/.test(line)) sec.lines[sec.lines.length - 1] += " " + line;
        else sec.lines.push(line.replace(BULLET, ""));
        continue;
      }
      if (BULLET.test(line)) {
        if (!entry) { entry = { head: [], bullets: [] }; sec.entries.push(entry); }
        lastBullet = { id: "b" + (++id), text: line.replace(BULLET, "").trim() };
        entry.bullets.push(lastBullet);
        continue;
      }
      // A wrapped line from a PDF: it carries on the bullet above.
      if (lastBullet && (/^[a-z0-9(%$&,;]/.test(line) || (!DATE.test(line) && !/[.]$/.test(lastBullet.text) && lastBullet.text.length > 60 && line.length < 90 && !/^[A-Z][a-zA-Z&.,' ]+(,|\s[|–-]\s)/.test(line)))) {
        lastBullet.text += " " + line; continue;
      }
      if (!entry || entry.bullets.length) { entry = { head: [], bullets: [] }; sec.entries.push(entry); }
      entry.head.push(line);
      lastBullet = null;
    }
    return { header, sections };
  }

  /* ---------- tailoring ---------- */
  function bulletScore(text, wanted) {
    let s = 0; const hits = [];
    for (const w of wanted) if (w.term.forms.some((f) => hasForm(text, f))) { s += w.score; hits.push(w.name); }
    return { s, hits };
  }

  // Put the posting's own spelling next to the person's, only for exact synonyms.
  function addPostingForm(text, w, used) {
    if (w.term.loose || used.has(w.name)) return text;
    const want = w.form;
    if (hasForm(text, want)) return text;
    const have = w.term.forms.find((f) => f !== want && hasForm(text, f));
    if (!have) return text;
    const re = formRe(have, have.length <= 3 ? "" : "i");
    const m = text.match(re);
    if (!m) return text;
    const said = m[2];
    const wantShort = ACRONYM.test(want), haveShort = ACRONYM.test(said);
    let rep;
    if (wantShort && !haveShort) rep = `${said} (${want})`;
    else if (!wantShort && haveShort) rep = `${want} (${said})`;
    else return text; // two spellings of the same length: leave the person's words alone
    used.add(w.name);
    return text.replace(re, (all, pre) => pre + rep);
  }

  const numbersOf = (t) => (String(t).match(/\d+(?:[.,]\d+)*/g) || []).join("|");
  const termSet = (t) => new Set(findTerms(t).map((x) => x.term.name));

  // Every changed line must keep the same numbers and claim no tool or skill the original
  // (or the person's own notes, for the skills list) didn't already have.
  // Verbs that claim more ownership than the person may have had.
  const OWN = ["led", "lead", "managed", "owned", "directed", "spearheaded", "headed", "founded", "architected", "designed", "developed", "built", "created", "invented", "launched", "supervised", "oversaw", "drove"];
  const FLUFF = /\b(utiliz\w*|leverag\w*|spearhead\w*|synerg\w*|passionate|robust|cutting[- ]edge|state[- ]of[- ]the[- ]art|seamless\w*|dynamic|results[- ]driven|innovative)\b/i;
  const words = (t) => new Set(String(t).toLowerCase().match(/[a-z]+/g) || []);
  function check(original, changed, allowed) {
    if (numbersOf(original) !== numbersOf(changed)) return "a number changed";
    const before = termSet(original + " " + (allowed || ""));
    for (const n of termSet(changed)) if (!before.has(n)) return "added " + n;
    const after = termSet(changed);
    for (const n of termSet(original)) if (!after.has(n)) return "dropped " + n;
    const w0 = words(original), w1 = words(changed);
    for (const v of OWN) if (w1.has(v) && !w0.has(v)) return "claims more (" + v + ")";
    if (FLUFF.test(changed) && !FLUFF.test(original)) return "added a buzzword";
    if (/[\u2014\u2013]/.test(changed) && !/[\u2014\u2013]/.test(original)) return "added a dash";
    if (changed.length > original.length * 1.6 + 40) return "grew too much";
    return "";
  }

  function splitList(line) {
    const m = line.match(/^([^:]{2,40}):\s*(.*)$/);
    const label = m ? m[1] : "";
    const body = m ? m[2] : line;
    const items = body.split(/\s*[,;|]\s*|\s+•\s+/).map((x) => x.trim()).filter(Boolean);
    return { label, items };
  }
  function joinList(l) { return (l.label ? l.label + ": " : "") + l.items.join(", "); }

  const LINES_PER_PAGE = 58; // at 10 pt with the layout below
  function estimateLines(r) {
    let n = r.header.length ? 2 : 0;
    for (const s of r.sections) {
      n += 1.6;
      for (const l of s.lines || []) n += Math.ceil(l.length / 110);
      for (const e of s.entries || []) {
        n += e.head.length;
        for (const b of e.bullets) n += Math.ceil((b.text.length + 4) / 104);
        n += 0.3;
      }
    }
    return n;
  }

  function tailor(resumeText, postingText, opts) {
    opts = opts || {};
    const notes = String(opts.notes || "");
    const posting = readPosting(postingText);
    const resume = readResume(resumeText);
    const wanted = posting.items;
    const fullText = String(resumeText || "");
    const proof = fullText + "\n" + notes;
    const report = { title: posting.title, items: [], gaps: [], changes: [], reverted: [], dropped: [] };

    // Broader skills proven by a tool the person names (SolidWorks proves CAD).
    const implied = [];
    for (const [name, tools] of Object.entries(IMPLIES)) {
      const via = tools.find((n) => { const t = byName(n); return t && t.forms.some((f) => hasForm(proof, f)); });
      if (via) implied.push({ name, via });
    }
    const impliedText = implied.map((x) => x.name).join(", ");
    for (const w of wanted) {
      const inResume = w.term.forms.some((f) => hasForm(fullText, f));
      const inNotes = !inResume && w.term.forms.some((f) => hasForm(notes, f));
      const via = !inResume && !inNotes ? (implied.find((x) => x.name === w.name) || {}).via || "" : "";
      report.items.push({ name: w.name, form: w.form, section: w.section, inResume, inNotes, via });
      if (!inResume && !inNotes && !via) report.gaps.push({ name: w.form, section: w.section });
    }

    const used = new Set();
    const out = { header: resume.header.slice(), sections: [] };
    for (const s of resume.sections) {
      const ns = { name: s.name, kind: s.kind, lines: (s.lines || []).slice(), entries: [] };
      if (s.kind === "list") {
        ns.lines = s.lines.map((line) => {
          const l = splitList(line);
          if (l.items.length < 2) return line;
          const rank = (it) => { const h = bulletScore(it, wanted); return h.s; };
          const order = l.items.map((it, i) => ({ it, i, s: rank(it) })).sort((a, b) => b.s - a.s || a.i - b.i);
          l.items = order.map((o) => o.it);
          return joinList(l);
        });
      }
      for (const e of s.entries || []) {
        const bullets = e.bullets.map((b, i) => {
          const sc = bulletScore(b.text, wanted);
          let text = b.text;
          for (const w of wanted) text = addPostingForm(text, w, used);
          const why = text !== b.text ? check(b.text, text) : "";
          if (why) { report.reverted.push({ id: b.id, why }); text = b.text; }
          else if (text !== b.text) report.changes.push({ id: b.id, from: b.text, to: text });
          return { id: b.id, text, orig: b.text, i, s: sc.s, hits: sc.hits };
        });
        bullets.sort((a, b) => b.s - a.s || a.i - b.i);
        ns.entries.push({ head: e.head.slice(), bullets, s: bullets.reduce((n, b) => n + b.s, 0), i: ns.entries.length });
      }
      // Projects are picked for the job, best match first. Jobs stay newest first.
      if (s.kind === "projects") ns.entries.sort((a, b) => b.s - a.s || a.i - b.i);
      out.sections.push(ns);
    }

    // Skills the person has (in a bullet or their notes) that the posting asks for, but that
    // the skills list doesn't name yet: add them to the skills list, nothing else.
    const listSec = out.sections.find((s) => s.kind === "list" && /skill|tools/i.test(s.name));
    if (listSec && listSec.lines.length) {
      const listText = listSec.lines.join(" ");
      const add = wanted.filter((w) => !w.term.loose && w.weight >= 1.5 && !w.term.forms.some((f) => hasForm(listText, f)) && (w.term.forms.some((f) => hasForm(proof, f)) || implied.some((x) => x.name === w.name))).slice(0, 6);
      if (add.length) {
        const first = splitList(listSec.lines[0]);
        const before = listSec.lines[0];
        first.items = add.map((w) => w.form).concat(first.items);
        const after = joinList(first);
        const why = check(before, after, proof + "\n" + impliedText);
        if (!why) { listSec.lines[0] = after; report.changes.push({ id: "skills", from: before, to: after }); }
      }
    }

    // One page: drop the weakest bullets (never an entry's first two) until it fits.
    const fit = () => estimateLines(out) <= LINES_PER_PAGE;
    while (!fit()) {
      let worst = null;
      for (const s of out.sections) for (const e of s.entries) if (e.bullets.length > 2) {
        const b = e.bullets[e.bullets.length - 1];
        if (!worst || b.s < worst.b.s || (b.s === worst.b.s && b.text.length > worst.b.text.length)) worst = { e, b };
      }
      if (!worst) break;
      worst.e.bullets.pop();
      report.dropped.push(worst.b.orig);
    }

    const visible = (r) => [r.header.join(" "), ...r.sections.map((s) => s.lines.join(" ") + " " + s.entries.map((e) => e.head.join(" ") + " " + e.bullets.map((b) => b.text).join(" ")).join(" "))].join(" ");
    const after = visible(out);
    const cover = (txt, which) => {
      const set = wanted.filter((w) => which(w));
      return { have: set.filter((w) => w.term.forms.some((f) => hasForm(txt, f))).length, of: set.length };
    };
    report.required = { before: cover(fullText, (w) => w.section === "req"), after: cover(after, (w) => w.section === "req") };
    report.preferred = { before: cover(fullText, (w) => w.section === "pref"), after: cover(after, (w) => w.section === "pref") };
    report.all = { before: cover(fullText, () => true), after: cover(after, () => true) };
    report.matchBefore = pct(report.all.before);
    report.matchAfter = pct(report.all.after);
    report.lines = Math.round(estimateLines(out));
    return { resume: out, report, text: toText(out) };
  }
  function pct(c) { return c.of ? Math.round((c.have / c.of) * 100) : 0; }

  function toText(r) {
    const out = r.header.slice();
    for (const s of r.sections) {
      out.push("", s.name.toUpperCase());
      for (const l of s.lines) out.push(l);
      for (const e of s.entries) { out.push(...e.head); for (const b of e.bullets) out.push("• " + b.text); }
    }
    return out.join("\n");
  }

  /* ---------- the PDF ---------- */
  // Helvetica character widths (per 1000), from Adobe's standard font metrics.
  const HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const HBW = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
  function width(s, size, bold) {
    const t = bold ? HBW : HW;
    let w = 0;
    for (const ch of s) { const c = ch.charCodeAt(0); w += c >= 32 && c <= 126 ? t[c - 32] : c === 0x95 ? 350 : c === 0x96 ? 556 : c === 0xa0 ? 278 : c === 0xb0 ? 400 : 556; }
    return (w * size) / 1000;
  }
  function ansi(s) {
    return String(s).replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'").replace(/\u2026/g, "...")
      .replace(/[\u2013\u2014]/g, "\x96").replace(/[•·▪●◦‣]/g, "\x95").replace(/[^\x0a\x20-\x7e\x95\x96\xa0-\xff]/g, "");
  }
  function wrap(text, size, bold, maxW) {
    const lines = []; let line = "";
    // Keep a number with its unit (8 °C, 22 %, 10,000 ft) on one line.
    text = text.replace(/(\d) (°|%|in\b|mm\b|cm\b|ft\b|lb|kg|psi|hours?\b|weeks?\b|people|students)/g, "$1\xa0$2");
    for (const word of text.split(/[ \t\n]+/).filter(Boolean)) {
      const t = line ? line + " " + word : word;
      if (width(t, size, bold) > maxW && line) { lines.push(line); line = word; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  }

  function layout(r, size) {
    const L = 50, R = 562, W = R - L, ops = [];
    let y = 752;
    const lh = size * 1.22;
    const put = (x, s, f, sz) => ops.push(`BT /${f} ${sz.toFixed(2)} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td (${s.replace(/[\\()]/g, (c) => "\\" + c)}) Tj ET`);
    const center = (s, f, sz) => put(L + (W - width(s, sz, f === "F2")) / 2, s, f, sz);
    const head = r.header.map(ansi);
    if (head.length) {
      center(head[0], "F2", size + 6); y -= size + 8;
      const rest = head.slice(1).join("  |  ");
      for (const l of wrap(rest, size - 0.5, false, W)) { center(l, "F1", size - 0.5); y -= lh; }
      y -= 2;
    }
    for (const s of r.sections) {
      y -= 4;
      put(L, ansi(s.name.toUpperCase()), "F2", size + 0.5);
      y -= 3; ops.push(`${L} ${y.toFixed(2)} m ${R} ${y.toFixed(2)} l 0.6 w S`); y -= lh;
      for (const l0 of s.lines) {
        const l = ansi(l0);
        const m = l.match(/^([^:]{2,40}:)(.*)$/);
        const lines = wrap(l, size, false, W);
        lines.forEach((ln, i) => {
          if (i === 0 && m) { put(L, m[1], "F2", size); const x = L + width(m[1], size, true); put(x, ln.slice(m[1].length), "F1", size); }
          else put(L, ln, "F1", size);
          y -= lh;
        });
      }
      for (const e of s.entries) {
        e.head.forEach((h0, hi) => {
          const dm = h0.match(DATE_END);
          const left = ansi(dm ? h0.slice(0, dm.index).replace(/[\s,|\u2013\u2014-]+$/, "") : h0);
          const right = dm ? ansi(dm[0].replace(/^[\s,|]+/, "")) : "";
          const f = hi === 0 ? "F2" : "F1";
          const maxL = right ? W - width(right, size, false) - 12 : W;
          const ll = wrap(left, size, f === "F2", maxL);
          ll.forEach((ln, i) => {
            put(L, ln, f, size);
            if (i === 0 && right) put(R - width(right, size, false), right, "F1", size);
            y -= lh;
          });
        });
        for (const b of e.bullets) {
          const lines = wrap(ansi(b.text), size, false, W - 14);
          lines.forEach((ln, i) => { if (i === 0) put(L + 3, "\x95", "F1", size); put(L + 14, ln, "F1", size); y -= lh; });
        }
        y -= 2;
      }
    }
    return { ops, end: y };
  }

  function pdfBytes(r) {
    let size = 10, lay = layout(r, size);
    while (lay.end < 40 && size > 8.6) { size -= 0.35; lay = layout(r, size); }
    const body = lay.ops.join("\n");
    const objs = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [5 0 R] /Count 1 >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 6 0 R >>",
      `<< /Length ${body.length} >>\nstream\n${body}\nendstream`,
    ];
    let pdf = "%PDF-1.4\n";
    const offs = [];
    objs.forEach((o, i) => { offs.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    return { binary: pdf, fits: lay.end >= 36, size };
  }
  function pdfDataUrl(r) {
    const p = pdfBytes(r);
    return { dataUrl: "data:application/pdf;base64," + btoa(p.binary), fits: p.fits, size: p.size };
  }

  /* ---------- optional on-device rewording (Chrome's built-in AI) ---------- */
  // Only offered as a suggestion the person accepts. Every suggestion goes through check().
  async function aiAvailable() {
    try { const LM = root.LanguageModel; if (!LM) return "no"; return await LM.availability(); } catch (_) { return "no"; }
  }
  async function aiSuggest(bullet, terms, onProgress) {
    const LM = root.LanguageModel;
    if (!LM) return null;
    const session = await LM.create({
      initialPrompts: [{ role: "system", content: "You reword one resume bullet so it reads naturally for a job posting. Keep every fact, number, tool and claim exactly as given. Never add a tool, skill, number, result or responsibility. Never make the person sound more senior. Never change who did the work: keep the same main verb unless a plainer word means exactly the same. Keep acronyms in parentheses as given. Plain past-tense resume style, one sentence, no dashes, no buzzwords like utilize or leverage, under 30 words. Reply with the bullet only." }],
      monitor(m) { if (onProgress) m.addEventListener("downloadprogress", (e) => onProgress(e.loaded)); },
    });
    try {
      const t = await session.prompt(`Bullet: ${bullet}\nPosting words it already supports: ${terms.join(", ") || "none"}\nReworded bullet:`);
      let s = String(t || "").replace(/^[-•*\s"]+|["\s]+$/g, "").split("\n")[0];
      if (!/[.]$/.test(bullet)) s = s.replace(/[.]+$/, "");
      const why = check(bullet, s);
      return why ? { ok: false, why, text: s } : { ok: true, text: s };
    } finally { try { session.destroy(); } catch (_) {} }
  }

  const SPTailor = { tailor, readResume, readPosting, findTerms, check, toText, pdfBytes, pdfDataUrl, aiAvailable, aiSuggest, FREE_LIMIT: 5 };
  root.SPTailor = SPTailor;
})(typeof window !== "undefined" ? window : globalThis);
