/* Shearpoint auto-apply page. Your details, resume and job list are saved in your own
   Shearpoint account (Supabase, row-level security: only you can read them). The free
   Shearpoint add-on does the filling in your browser; this page never touches job sites. */
(function () {
  "use strict";
  const C = window.SP_CONFIG || {};
  const A = window.SPAuth;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const FIELDS = ["firstName", "lastName", "email", "phone", "location", "country", "linkedin", "github", "portfolio", "school", "degree", "major",
    "gradMonth", "gradYear", "gpa", "startDate", "currentCompany", "currentTitle", "workAuth", "sponsorship", "relocate", "coverLetter",
    "preferredName", "zip", "citizenship", "over18", "yearInSchool", "enrolled", "internSeason", "hearAbout", "fullTime", "onsite", "backgroundCheck",
    "priorInternship", "relatives", "govWorked", "govOfficial", "clearance", "workedAt", "background", "address1", "state",
    "schoolStart", "mastersGrad", "gender", "hispanic", "race", "veteran", "disability",
    "mastersGpa", "internEndDate", "internWeeks", "projectMonths", "meetsQualifications", "returningToSchool", "driversLicense", "canLift",
    "preferredLocations", "appliedAt", "referredBy", "essentialFunctions", "satScore", "actScore", "greScore", "languages",
    "resumeText", "resumeNotes", "tailorResume"];
  const LONG = {coverLetter: 5000, background: 3000, resumeText: 12000, resumeNotes: 3000};
  const QUEUE_HOSTS = /(^|\.)greenhouse\.io$|(^|\.)lever\.co$|^jobs\.ashbyhq\.com$|^jobs\.smartrecruiters\.com$|\.myworkdayjobs\.com$|\.myworkdaysite\.com$/i;
  const STATUS = {
    saved: ["Fill by hand", ""], queued: ["Waiting", ""], filling: ["Filling…", "go"], ready: ["Ready to submit", "go"],
    applied: ["Applied", "ok"], assessment: ["Assessment", "ok"], interview: ["Interview", "ok"], offer: ["Offer", "ok"],
    rejected: ["Rejected", "bad"], withdrawn: ["Withdrawn", ""], failed: ["Needs you", "bad"], limit: ["Free limit reached", "bad"],
  };
  const MANUAL = ["ready", "applied", "assessment", "interview", "offer", "rejected", "withdrawn"];
  const MAX_RESUME = 2 * 1024 * 1024;
  let db = null, uid = null, myEmail = "", waitingFor = 0, jobs = [], profileRow = null, addon = null, filter = "all", poll = null, usage = null, found = [];
  const PRO_PICK_MAX = 200;

  // Same key as the add-on, so the posting, the form and the "thank you" page match.
  function jobKey(url) {
    try {
      const u = new URL(url);
      let path = u.pathname.replace(/\/+$/, "").replace(/\/(apply|application|thanks|thank-you|confirmation|submitted)$/i, "");
      const gh = u.searchParams.get("token") || u.searchParams.get("gh_jid");
      if (gh && /^\d+$/.test(gh)) return "greenhouse:" + gh;
      const m = path.match(/\/jobs\/(\d+)/);
      if (u.hostname.endsWith("greenhouse.io") && m) return "greenhouse:" + m[1];
      return (u.hostname + path).toLowerCase();
    } catch (_) { return String(url).toLowerCase().slice(0, 400); }
  }
  function companyFromUrl(url) {
    try {
      const u = new URL(url);
      const seg = u.pathname.split("/").filter(Boolean);
      let c = "";
      if (u.hostname.endsWith("greenhouse.io")) c = u.searchParams.get("for") || (seg[0] !== "embed" ? seg[0] : "");
      else if (u.hostname.endsWith("lever.co") || u.hostname === "jobs.ashbyhq.com") c = seg[0] || "";
      else c = u.hostname.replace(/^(www|jobs|careers|boards)\./, "").split(".")[0];
      return decodeURIComponent(c || "").replace(/[-_]+/g, " ").replace(/\b\w/g, (x) => x.toUpperCase()).slice(0, 200);
    } catch (_) { return ""; }
  }
  const say = (id, text, warn) => { const el = $(id); el.textContent = text; el.classList.toggle("warn", !!warn); };

  /* ---------- plan ---------- */
  async function showPlan() {
    const u = await A.usage();
    usage = u;
    if (!u || !u.ok) { $("planText").textContent = "Couldn't load your plan right now."; return; }
    const pro = u.plan === "pro";
    $("planTitle").textContent = pro ? "Pro plan" : "Free plan";
    if (u.appLimit == null) { $("planText").textContent = "Unlimited auto-applications."; $("meter").hidden = true; $("upgrade").hidden = true; $("proPitch").hidden = true; return; }
    const used = u.apps || 0;
    $("planText").textContent = `${used} of ${u.appLimit} free auto-applications used.` + (used >= u.appLimit ? " Pro gives you unlimited ones." : "");
    $("meter").hidden = false;
    $("meterFill").style.width = Math.min(100, (used / u.appLimit) * 100) + "%";
    $("upgrade").hidden = false;
    $("proPitch").hidden = pro;
  }

  /* ---------- add-on ---------- */
  function showAddon() {
    const st = addon;
    $("addonOk").hidden = !(st && st.ok && st.signedIn);
    $("addonSignin").hidden = !(st && st.ok && !st.signedIn);
    $("notSignedIn").hidden = false;
    $("addonMissing").hidden = !!(st && st.ok);
    if (st && st.ok && st.signedIn) {
      const q = st.queue || {};
      if (otherAccount()) {
        $("addonText").textContent = `The add-on is signed in as ${st.email}, but your details and list are on ${myEmail}. Connect it to this account below.`;
        $("addonSignin").hidden = false;
        $("notSignedIn").hidden = true;
      } else {
        $("addonText").textContent = q.running ? `Filling in the background: ${q.ready || 0} of ${q.total || 0} ready.` : `Signed in as ${st.email || "you"}.`;
      }
    }
    const url = C.applyAddonUrl || "";
    if (url && /^https:\/\//.test(url)) { $("addonGet").href = url; $("addonGet").hidden = false; $("addonSoon").hidden = true; }
    $("betaBox").hidden = !/[?&]beta=1/.test(location.search);
    // An older add-on is still installed: say so, with the download, since it can't fill the newer questions.
    const old = st && st.ok && st.version && newer(LATEST_ADDON, st.version);
    $("addonOld").hidden = !old;
    if (old) $("addonOldText").textContent = `Your add-on is version ${st.version}. Version ${LATEST_ADDON} writes Pro cover letters on your computer, so your resume isn't sent to an AI service for them, and keeps the review list and three-at-a-time filling. It also handles Workday sign-in pages that start with "Sign in with email", like NVIDIA and Intel. Download it, unzip it, then on chrome://extensions remove the old one and load the new folder.`;
    updateStart();
  }
  const LATEST_ADDON = "0.9.4";
  function newer(a, b) {
    const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number);
    for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); }
    return false;
  }
  function otherAccount() {
    const st = addon;
    return !!(st && st.ok && st.signedIn && st.email && myEmail && st.email.toLowerCase() !== myEmail.toLowerCase());
  }
  const QUEUE_MSG = {
    profile: "The add-on couldn't find your saved details. Save your details, then press this again.",
    signin: "Sign the add-on in again, then press this again.",
    limit: "You've used your free auto-applications. Pro gives you unlimited ones.",
    network: "The add-on couldn't reach Shearpoint. Check your connection and try again.",
    error: "Something went wrong in the add-on. Reload this page and try again.",
  };
  window.addEventListener("message", (e) => {
    if (e.source !== window || e.origin !== location.origin || !e.data) return;
    if (e.data.type === "shearpoint-apply-status") {
      const was = addon && addon.queue && addon.queue.running;
      addon = e.data.status || null;
      showAddon();
      const q = (addon && addon.queue) || {};
      if (waitingFor && !q.running && q.at >= waitingFor) {
        waitingFor = 0;
        if (q.message && q.message !== "limit" && !q.total) say("startMsg", QUEUE_MSG[q.message] || QUEUE_MSG.error, true);
        else if (q.message === "limit") say("startMsg", QUEUE_MSG.limit, true);
      }
      if (was && !q.running) { loadJobs(); showPlan(); }
    }
    if (e.data.type === "shearpoint-apply-opened") {
      say("startMsg", e.data.opened ? `Opened ${e.data.opened} filled application${e.data.opened === 1 ? "" : "s"}. Check each one and press Submit yourself.` : "The filled tabs were closed. Open them from your list below.", !e.data.opened);
    }
    if (e.data.type === "shearpoint-apply-started") {
      if (e.data.ok) { waitingFor = Date.now() - 2000; say("startMsg", "Started. Keep this browser open. Filled applications appear in an orange Shearpoint tab group."); startPolling(); }
      else say("startMsg", e.data.error === "signin" ? "Sign the add-on in first." : "The add-on didn't respond. Reload this page and try again.", true);
    }
  });
  // One click: give the add-on its own sign-in for the account signed in here.
  async function connectAddon() {
    const btn = $("connectAddon");
    btn.disabled = true;
    say("connectMsg", "Connecting…");
    try {
      const c = await A.client();
      const {data, error} = await c.auth.refreshSession();
      const s = data && data.session;
      if (error || !s) throw new Error("signin");
      const r = await fetch(C.apiUrl + "/addon-session", {method: "POST", headers: {Authorization: "Bearer " + s.access_token}});
      const j = await r.json().catch(() => ({}));
      if (!j.ok || !j.access_token) throw new Error(j.error || "server");
      const h = new URLSearchParams({access_token: j.access_token, refresh_token: j.refresh_token, expires_at: String(j.expires_at || "")});
      location.href = "../account.html?apply=1#" + h.toString();
    } catch (e) {
      say("connectMsg", "That didn't work. Use the email or password link instead.", true);
      btn.disabled = false;
    }
  }
  $("connectAddon").addEventListener("click", connectAddon);
  $("openReady").addEventListener("click", () => window.postMessage({type: "shearpoint-apply-open"}, location.origin));
  const askAddon = () => window.postMessage({type: "shearpoint-apply-hello"}, location.origin);

  /* ---------- profile ---------- */
  async function loadProfile() {
    const {data, error} = await db.from("sp_apply_profiles").select("*").maybeSingle();
    if (error) { say("profileMsg", "Couldn't load your details: " + error.message, true); return; }
    profileRow = data || null;
    const d = (data && data.data) || {};
    FIELDS.forEach((f) => { if ($(f)) $(f).value = d[f] || ""; });
    $("resumeName").textContent = data && data.resume_name ? "Saved: " + data.resume_name : "No resume saved yet.";
    if (d.targetField) $("fField").value = d.targetField;
    if (d.targetLocation) $("fLoc").value = d.targetLocation;
    if (d.interests) $("fInterests").value = d.interests;
  }
  function profileComplete() {
    const d = (profileRow && profileRow.data) || {};
    return !!(d.firstName && d.lastName && d.email);
  }
  async function saveProfile() {
    const data = {};
    FIELDS.forEach((f) => { data[f] = ($(f).value || "").trim().slice(0, LONG[f] || 300); });
    if (!data.firstName || !data.lastName || !data.email) { say("profileMsg", "Add at least your name and email.", true); return; }
    $("saveProfile").disabled = true;
    say("profileMsg", "Saving…");
    const prev = (profileRow && profileRow.data) || {};
    ["targetField", "targetLocation", "interests", "tailoredJobs"].forEach((k) => { if (prev[k]) data[k] = prev[k]; });
    const row = {user_id: uid, data, updated_at: new Date().toISOString()};
    const file = $("resume").files[0];
    try {
      if (file) {
        if (file.size > MAX_RESUME) throw new Error("Your resume is over 2 MB. Try a smaller PDF.");
        const ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z]/g, "").slice(0, 4) || "pdf";
        const path = `${uid}/resume-${Date.now()}.${ext}`;
        const up = await db.storage.from("resumes").upload(path, file, {contentType: file.type || "application/pdf", upsert: false});
        if (up.error) throw new Error("Resume upload failed: " + up.error.message);
        row.resume_path = path;
        row.resume_name = file.name.slice(0, 200);
      }
      const {error} = await db.from("sp_apply_profiles").upsert(row, {onConflict: "user_id"});
      if (error) throw new Error(error.message);
      const old = profileRow && profileRow.resume_path;
      if (file && old && old !== row.resume_path) await db.storage.from("resumes").remove([old]);
      $("resume").value = "";
      await loadProfile();
      say("profileMsg", "Saved.");
      updateStart();
    } catch (e) {
      say("profileMsg", e.message, true);
    } finally {
      $("saveProfile").disabled = false;
    }
  }

  /* ---------- tailored resumes ---------- */
  const FREE_TAILORED = 5;
  let lastTailor = null;
  function tailoredDone() { const d = (profileRow && profileRow.data) || {}; return Array.isArray(d.tailoredJobs) ? d.tailoredJobs : []; }
  function isPro() { return !!(usage && usage.ok && usage.plan === "pro"); }
  function showTailorCount() {
    const el = $("tailorCount"); if (!el) return;
    if (!usage || !usage.ok) { el.textContent = ""; return; }
    el.textContent = isPro() ? "Pro: unlimited tailored resumes." : `${Math.min(FREE_TAILORED, tailoredDone().length)} of ${FREE_TAILORED} free tailored resumes used.`;
  }
  function hashKey(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return "posting:" + (h >>> 0).toString(36); }

  // Read the text of the saved resume PDF, in this browser, with Mozilla's PDF.js.
  async function pullResumeText() {
    if (!(profileRow && profileRow.resume_path)) { say("pullMsg", "Save a resume file first.", true); return; }
    if (!/\.pdf$/i.test(profileRow.resume_name || profileRow.resume_path)) { say("pullMsg", "This works with PDF resumes. For Word, copy the text from Word and paste it above.", true); return; }
    say("pullMsg", "Reading your resume…");
    try {
      const {data, error} = await db.storage.from("resumes").download(profileRow.resume_path);
      if (error) throw new Error(error.message);
      const pdfjs = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
      const doc = await pdfjs.getDocument({data: new Uint8Array(await data.arrayBuffer())}).promise;
      const out = [];
      for (let n = 1; n <= Math.min(doc.numPages, 3); n++) {
        const page = await doc.getPage(n);
        const tc = await page.getTextContent();
        const rows = [];
        for (const it of tc.items) {
          if (!it.str || !it.str.trim()) continue;
          const y = Math.round(it.transform[5]), x = it.transform[4];
          let row = rows.find((r) => Math.abs(r.y - y) <= 2);
          if (!row) { row = {y, parts: []}; rows.push(row); }
          row.parts.push({x, s: it.str, w: it.width || 0});
        }
        rows.sort((a, b) => b.y - a.y);
        for (const r of rows) {
          r.parts.sort((a, b) => a.x - b.x);
          let line = "", end = null;
          for (const p of r.parts) { if (end != null && p.x - end > 2) line += p.x - end > 40 ? "    " : " "; line += p.s; end = p.x + p.w; }
          out.push(line.replace(/\s+$/, ""));
        }
      }
      const text = out.join("\n").replace(/^[\u2022\u25cf\u25aa\u2013\-]\s*/gm, "• ").replace(/[ ]{5,}/g, "    ");
      $("resumeText").value = text;
      say("pullMsg", "Copied. Check it, fix anything that came out wrong, then press Save my details.");
    } catch (e) {
      say("pullMsg", "Couldn't read it here. Copy the text from your resume and paste it above.", true);
    }
  }

  async function runTailor() {
    const text = ($("resumeText").value || "").trim();
    const posting = ($("posting").value || "").trim();
    if (text.length < 300) { say("tailorMsg", "Add your resume as text above first (and save).", true); return; }
    if (posting.length < 300) { say("tailorMsg", "Paste the whole posting, with its requirements.", true); return; }
    const key = hashKey(posting.replace(/\s+/g, " ").toLowerCase());
    const done = tailoredDone();
    if (!isPro() && !done.includes(key) && done.length >= FREE_TAILORED) { say("tailorMsg", `You've used your ${FREE_TAILORED} free tailored resumes. Pro tailors every one.`, true); return; }
    const r = window.SPTailor.tailor(text, posting, {notes: $("resumeNotes").value || ""});
    lastTailor = r;
    if (!r.report.items.length) { say("tailorMsg", "This posting names no specific skills or tools, so there's nothing to tailor it to. Your saved resume is the right one to send.", true); $("tailorOut").hidden = true; return; }
    if (!isPro() && !done.includes(key) && profileRow) {
      const data = Object.assign({}, profileRow.data || {}, {tailoredJobs: done.concat(key).slice(-500)});
      const {error} = await db.from("sp_apply_profiles").update({data}).eq("user_id", uid);
      if (!error) profileRow.data = data;
    }
    showTailorCount();
    const rep = r.report;
    $("tMatch").textContent = `Matches ${rep.matchAfter}% of the skills the posting names`;
    const req = rep.required.after, pref = rep.preferred.after;
    $("tMatchSub").textContent = `Your saved resume: ${rep.matchBefore}%.` + (req.of ? ` Required: ${req.have} of ${req.of}.` : "") + (pref.of ? ` Preferred: ${pref.have} of ${pref.of}.` : "") + (rep.matchAfter < 40 ? " This job is a weak match for what's on your resume." : "");
    $("tGaps").textContent = rep.gaps.length ? rep.gaps.map((g) => g.name + (g.section === "req" ? " (required)" : g.section === "pref" ? " (preferred)" : "")).join(", ") : "Nothing. Every skill it names is on your resume.";
    const ch = rep.changes.map((c) => `<li>${esc(c.to)}</li>`).join("");
    const via = rep.items.filter((i) => i.via).map((i) => `${esc(i.form)} (from ${esc(i.via)})`).join(", ");
    $("tChanges").innerHTML = (ch ? `<b>Reworded with the posting's terms</b><ul class="left">${ch}</ul>` : "<b>No wording changes.</b> Your bullets already use the posting's terms, or don't mention them.") +
      (via ? `<div style="margin-top:6px">Counted as skills you have: ${via}.</div>` : "") +
      (rep.dropped.length ? `<div style="margin-top:6px">Left out to keep one page: ${rep.dropped.map(esc).join("; ")}</div>` : "") + "<div style=\"margin-top:6px\">Bullets and projects that match the posting are now first.</div>";
    $("tText").value = r.text;
    $("tailorOut").hidden = false;
    say("tailorMsg", "");
    offerAi(r).catch(() => {});
  }

  // Chrome's built-in AI, on this computer only: suggestions you accept one by one.
  async function offerAi(r) {
    const box = $("tAi");
    const a = await window.SPTailor.aiAvailable();
    if (a !== "available" && a !== "downloadable" && a !== "downloading") { box.hidden = true; return; }
    const top = [];
    for (const s of r.resume.sections) for (const e of s.entries) for (const b of e.bullets.slice(0, 2)) if (b.hits && b.hits.length) top.push(b);
    if (!top.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<b>Smoother wording, on your computer</b> <button class="btn ghost" id="aiGo" type="button">Suggest rewordings</button><div id="aiList"></div>`;
    $("aiGo").onclick = async () => {
      $("aiGo").disabled = true;
      const list = $("aiList"); list.innerHTML = "Working…";
      const rows = [];
      for (const b of top.slice(0, 5)) {
        try {
          const s = await window.SPTailor.aiSuggest(b.text, b.hits, (p) => { list.textContent = `Getting Chrome's built-in AI ready: ${Math.round(p * 100)}%`; });
          if (s && s.ok && s.text !== b.text) rows.push({b, s});
        } catch (_) {}
      }
      list.innerHTML = rows.length ? rows.map((x, i) => `<div style="margin-top:8px">${esc(x.s.text)} <button class="btn ghost" data-ai="${i}" type="button">Use this</button></div>`).join("") : "No safe rewordings. Every suggestion changed a fact, so your wording stays.";
      list.querySelectorAll("button[data-ai]").forEach((btn) => btn.onclick = () => {
        const x = rows[Number(btn.dataset.ai)];
        x.b.text = x.s.text;
        $("tText").value = window.SPTailor.toText(r.resume);
        btn.textContent = "Used"; btn.disabled = true;
      });
    };
  }

  function downloadTailored() {
    if (!lastTailor) return;
    const p = window.SPTailor.pdfDataUrl(lastTailor.resume);
    const d = (profileRow && profileRow.data) || {};
    const a = document.createElement("a");
    a.href = p.dataUrl;
    a.download = ([d.firstName, d.lastName].filter(Boolean).join("_").replace(/[^A-Za-z0-9_-]+/g, "") || "Resume") + "_Resume.pdf";
    document.body.appendChild(a); a.click(); a.remove();
    if (!p.fits) say("tailorMsg", "It runs past one page. Cut a bullet or two from your resume text.", true);
  }

  /* ---------- jobs ---------- */
  async function loadJobs() {
    const {data, error} = await db.from("sp_apply_jobs").select("*").order("created_at", {ascending: false}).limit(500);
    if (error) { $("counts").textContent = "Couldn't load your list: " + error.message; return; }
    jobs = data || [];
    render();
  }
  async function addLinks() {
    const urls = ($("links").value.match(/https:\/\/[^\s<>"']+/g) || []).map((u) => u.replace(/[),.;]+$/, ""));
    if (!urls.length) { say("addMsg", "Paste at least one link that starts with https://", true); return; }
    const have = new Set(jobs.map((j) => j.job_key));
    const rows = [];
    let other = 0;
    for (const url of urls) {
      const key = jobKey(url);
      if (have.has(key)) continue;
      have.add(key);
      let host = "";
      try { host = new URL(url).hostname; } catch (_) { continue; }
      const bg = QUEUE_HOSTS.test(host);
      if (!bg) other++;
      rows.push({user_id: uid, url: url.slice(0, 2000), job_key: key, company: companyFromUrl(url), status: bg ? "queued" : "saved"});
    }
    if (!rows.length) { say("addMsg", "Those jobs are already on your list."); return; }
    $("addLinks").disabled = true;
    const {error} = await db.from("sp_apply_jobs").insert(rows);
    $("addLinks").disabled = false;
    if (error) { say("addMsg", "Couldn't add them: " + error.message, true); return; }
    $("links").value = "";
    say("addMsg", `Added ${rows.length}.` + (other ? ` ${other} ${other === 1 ? "isn't" : "aren't"} on Greenhouse, Lever, Ashby or Workday, so open ${other === 1 ? "it" : "them"} and use the add-on's Fill this page button.` : ""));
    loadJobs();
  }
  async function updateJob(id, fields) {
    const {error} = await db.from("sp_apply_jobs").update(fields).eq("id", id);
    if (error) alert("Couldn't save: " + error.message);
    const j = jobs.find((x) => x.id === id);
    if (j) Object.assign(j, fields);
    render();
  }
  async function removeJob(id) {
    if (!confirm("Remove this job from your list?")) return;
    const {error} = await db.from("sp_apply_jobs").delete().eq("id", id);
    if (error) { alert("Couldn't remove it: " + error.message); return; }
    jobs = jobs.filter((j) => j.id !== id);
    render();
  }

  function updateStart() {
    const waiting = jobs.filter((j) => j.status === "queued").length;
    const running = !!(addon && addon.queue && addon.queue.running);
    const btn = $("start");
    const noAddon = !(addon && addon.ok), wrong = otherAccount();
    btn.textContent = running ? "Filling…" : noAddon ? "Needs the add-on (coming soon)" : wrong ? "Add-on is on another account" : waiting ? `Apply to ${waiting} in the background` : "Apply in the background";
    btn.disabled = running || !waiting || noAddon || wrong;
  }
  function start() {
    if (!profileComplete()) { say("startMsg", "Save your details first.", true); return; }
    if (!(addon && addon.ok)) { say("startMsg", "Get the free add-on first, then press this again.", true); $("addonCard").scrollIntoView({behavior: "smooth"}); return; }
    if (!addon.signedIn) { say("startMsg", "Sign the add-on in first.", true); return; }
    if (!(profileRow && profileRow.resume_path) && !confirm("You haven't saved a resume. Fill applications without it?")) return;
    say("startMsg", "Starting…");
    window.postMessage({type: "shearpoint-apply-start"}, location.origin);
  }
  function startPolling() {
    clearInterval(poll);
    let n = 0;
    poll = setInterval(() => { askAddon(); loadJobs(); if (++n > 120) clearInterval(poll); }, 5000);
  }

  function matches(j) {
    if (filter === "todo") return ["saved", "queued", "filling", "failed", "limit"].includes(j.status);
    if (filter === "ready") return j.status === "ready";
    if (filter === "sent") return ["applied", "assessment", "interview", "offer", "rejected", "withdrawn"].includes(j.status);
    return true;
  }
  function render() {
    const by = (s) => jobs.filter((j) => j.status === s).length;
    const sent = jobs.filter((j) => ["applied", "assessment", "interview", "offer"].includes(j.status)).length;
    $("counts").textContent = jobs.length ? `${sent} sent · ${by("ready")} ready to submit · ${by("queued")} waiting` : "";
    const nReady = by("ready");
    $("openReady").hidden = !(nReady && addon && addon.ok && addon.signedIn && !otherAccount());
    $("openReady").textContent = `Open the ${nReady} ready to submit`;
    const list = jobs.filter(matches);
    $("empty").hidden = jobs.length > 0;
    $("rows").innerHTML = list.map((j) => {
      const st = STATUS[j.status] || [j.status, ""];
      const safe = /^https:\/\//i.test(j.url) ? j.url : "";
      const left = Array.isArray(j.left_for_you) && j.left_for_you.length && j.status === "ready"
        ? `<details><summary class="small">${j.filled} filled · ${j.left_for_you.length} left for you</summary><ul class="left">${j.left_for_you.slice(0, 12).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>` : "";
      const pick = MANUAL.includes(j.status)
        ? `<select data-id="${j.id}" data-k="status" aria-label="Status">${MANUAL.map((s) => `<option value="${s}" ${s === j.status ? "selected" : ""}>${STATUS[s][0]}</option>`).join("")}</select>`
        : `<span class="pill ${st[1]}">${esc(st[0])}</span>` + (j.status === "saved" || j.status === "failed" ? ` <button class="btn ghost" data-id="${j.id}" data-act="sent" type="button">I applied</button>` : "");
      return `<tr>
        <td><div class="co">${esc(j.company || "Company")}</div><div class="small">${esc(j.role || "")}</div>
          ${safe ? `<a class="small" href="${esc(safe)}" target="_blank" rel="noopener noreferrer">Open job</a>` : ""}
          ${j.info ? `<div class="small warn">${esc(j.info)}</div>` : ""}${left}</td>
        <td>${pick}${j.applied_at ? `<div class="small">${new Date(j.applied_at).toLocaleDateString()}</div>` : ""}</td>
        <td class="hide-sm"><input data-id="${j.id}" data-k="notes" value="${esc(j.notes)}" placeholder="Notes" maxlength="2000"></td>
        <td><button class="btn ghost" data-id="${j.id}" data-act="del" type="button" aria-label="Remove">×</button></td></tr>`;
    }).join("");
    updateStart();
  }
  function csv() {
    const cols = ["company", "role", "status", "applied_at", "url", "notes"];
    const cell = (v) => { let t = String(v == null ? "" : v); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
    const text = [cols.join(","), ...jobs.map((j) => cols.map((c) => cell(c === "status" ? (STATUS[j[c]] || [j[c]])[0] : c === "applied_at" && j[c] ? new Date(j[c]).toLocaleDateString() : j[c])).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], {type: "text/csv"}));
    a.download = "shearpoint-applications.csv";
    a.click();
  }

  /* ---------- find internships ---------- */
  const FIELD_WORDS = {
    software: /software|\bswe\b|developer|backend|back-end|frontend|front-end|full.?stack|platform|infrastructure|security|mobile|\bios\b|android|systems engineer|devops|reliability/i,
    mech: /mechanical|manufacturing|design engineer|structures|structural|thermal|propulsion|production|materials|\btest\b|integration|mechatronics/i,
    elec: /electrical|electronics|hardware|firmware|embedded|\brf\b|power|avionics|circuit|asic|fpga|silicon|pcb/i,
    aero: /aerospace|propulsion|\bgnc\b|guidance|flight|avionics|structures|launch|spacecraft|mission|aero/i,
    robotics: /robot|autonomy|autonomous|perception|controls|motion|manipulation|mechatronics|planning/i,
    data: /data|machine learning|\bml\b|\bai\b|research|analytics|scientist|model/i,
    chem: /chemical|chemistry|materials|battery|process|cell|electrochem/i,
    bio: /\bbio|biolog|laborator|life science|scientist/i,
  };
  const INTERN = /\bintern(ship)?s?\b|co-?op\b|\bstudent\b|summer 20\d\d/i;
  const words = (t) => String(t || "").toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w.length > 2);

  let wdPromise = null;
  function wdBatch() {
    if (wdPromise) return wdPromise;
    const list = (window.SP_COMPANIES || []).filter((c) => c.ats === "wd").map((c) => c.slug.split("|"));
    if (!(addon && addon.ok) || !list.length) return Promise.resolve({});
    wdPromise = new Promise((resolve) => {
      const id = Math.random().toString(36).slice(2);
      const done = (jobs) => { window.removeEventListener("message", h); clearTimeout(t); resolve(jobs || {}); };
      const h = (e) => { if (e.source === window && e.origin === location.origin && e.data && e.data.type === "shearpoint-apply-wd-jobs" && e.data.id === id) done(e.data.jobs); };
      window.addEventListener("message", h);
      const t = setTimeout(() => done({}), 40000);
      window.postMessage({type: "shearpoint-apply-wd", id, list}, location.origin);
    });
    wdPromise.then(() => setTimeout(() => { wdPromise = null; }, 60000));
    return wdPromise;
  }
  async function boardJobs(c) {
    const urls = {
      gh: `https://boards-api.greenhouse.io/v1/boards/${c.slug}/jobs`,
      lever: `https://api.lever.co/v0/postings/${c.slug}?mode=json`,
      ashby: `https://api.ashbyhq.com/posting-api/job-board/${c.slug}`,
    };
    if (c.ats === "wd") {
      // Workday boards don't let websites read them, so the add-on reads them from this browser.
      const [host, , site] = c.slug.split("|");
      const all = (await wdBatch())[c.slug] || [];
      return all.map((x) => ({title: x.title, loc: x.loc || "", url: `https://${host}/en-US/${site}${x.path}`}));
    }
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(urls[c.ats], {signal: ctl.signal});
      if (!r.ok) return [];
      const j = await r.json();
      if (c.ats === "gh") return (j.jobs || []).map((x) => ({title: x.title, loc: (x.location && x.location.name) || "", url: `https://job-boards.greenhouse.io/${c.slug}/jobs/${x.id}`}));
      if (c.ats === "lever") return (Array.isArray(j) ? j : []).map((x) => ({title: x.text, loc: [(x.categories && x.categories.location) || "", x.workplaceType === "remote" ? "Remote" : ""].join(" "), url: x.hostedUrl}));
      return (j.jobs || []).map((x) => ({title: x.title, loc: [x.location || "", x.isRemote ? "Remote" : ""].join(" "), url: x.jobUrl}));
    } catch (_) { return []; } finally { clearTimeout(t); }
  }

  function pickLimit() {
    if (!usage || !usage.ok) return 0;
    if (usage.appLimit == null) return PRO_PICK_MAX;
    const queued = jobs.filter((j) => ["queued", "filling"].includes(j.status)).length;
    return Math.max(0, usage.appLimit - (usage.apps || 0) - queued);
  }

  async function findInternships() {
    const field = $("fField").value;
    const locRaw = ($("fLoc").value || "").trim();
    const anyLoc = !locRaw || /^any(where)?$/i.test(locRaw);
    const locs = anyLoc ? [] : locRaw.toLowerCase().split(/[,/]| or /).map((x) => x.trim()).filter(Boolean);
    const want = words($("fInterests").value);
    const list = (window.SP_COMPANIES || []).filter((c) => field === "any" || c.f.includes(field) || (field === "data" && c.f.includes("software")));
    $("findBtn").disabled = true;
    say("findMsg", `Checking ${list.length} companies…`);
    const res = [];
    let done = 0;
    for (let i = 0; i < list.length; i += 8) {
      await Promise.all(list.slice(i, i + 8).map(async (c) => {
        const all = await boardJobs(c);
        for (const x of all) {
          if (!x.title || !x.url || !/^https:\/\//.test(x.url) || !INTERN.test(x.title)) continue;
          const loc = String(x.loc || "").toLowerCase();
          if (!anyLoc && !locs.some((l) => loc.includes(l) || (l === "remote" && /remote/.test(loc)))) continue;
          const fieldHit = field === "any" ? 0 : (FIELD_WORDS[field] && FIELD_WORDS[field].test(x.title) ? 3 : 0);
          // A plain "Engineering Intern" counts for any field; another field's intern doesn't.
          const otherField = Object.keys(FIELD_WORDS).some((k) => k !== field && FIELD_WORDS[k].test(x.title));
          if (field !== "any" && !fieldHit && (otherField || !/engineer/i.test(x.title))) continue;
          const text = (c.tags + " " + c.name + " " + x.title).toLowerCase();
          const interestHit = want.filter((w) => text.includes(w)).length * 2;
          res.push({company: c.name, title: x.title.trim(), loc: String(x.loc || "").trim(), url: x.url, score: fieldHit + interestHit});
        }
      }));
      done = Math.min(list.length, i + 8);
      say("findMsg", `Checking companies… ${done} of ${list.length}`);
    }
    $("findBtn").disabled = false;
    const have = new Set(jobs.map((j) => j.job_key));
    // Best matches first, mixed across companies so the top picks aren't all one company.
    const sorted = res.filter((r) => !have.has(jobKey(r.url))).sort((a, b) => b.score - a.score || a.company.localeCompare(b.company));
    const seenCo = {};
    sorted.forEach((r) => { r.rank = (seenCo[r.company] = (seenCo[r.company] || 0) + 1); });
    found = sorted.sort((a, b) => (a.rank - b.rank) || (b.score - a.score)).slice(0, 400);
    const wdSkipped = !(addon && addon.ok) && list.some((c) => c.ats === "wd");
    say("findMsg", (found.length ? "" : "No open internships match right now. Try Any field or Any location. ") + (wdSkipped ? "Workday companies like Boeing and Nvidia show up once the Shearpoint add-on is installed." : ""));
    renderFound();
    saveFinderPrefs(field, locRaw, $("fInterests").value);
  }

  function renderFound() {
    $("results").hidden = !found.length;
    if (!found.length) return;
    $("resCount").textContent = `${found.length} internship${found.length === 1 ? "" : "s"} found`;
    $("resList").innerHTML = found.map((r, i) => `<label class="res"><input type="checkbox" data-i="${i}"><div><div class="t">${esc(r.title)}</div><div class="m">${esc(r.company)}${r.loc ? " · " + esc(r.loc) : ""} · <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">View</a></div></div></label>`).join("");
    updatePicked();
  }
  function picked() { return [...$("resList").querySelectorAll("input:checked")].map((x) => found[+x.dataset.i]); }
  function updatePicked() {
    const n = picked().length, max = pickLimit();
    const pro = usage && usage.ok && usage.appLimit == null;
    $("pickCount").textContent = max ? `${n} picked · you can pick up to ${max}` + (pro ? "" : " on Free") : "You've used your free auto-applications. Pro lets you pick up to 200.";
    $("addPicked").disabled = !n || n > max;
    [...$("resList").querySelectorAll("input")].forEach((x) => { x.disabled = !x.checked && n >= max; });
  }
  async function addPicked() {
    const rows = picked().slice(0, pickLimit()).map((r) => ({user_id: uid, url: r.url.slice(0, 2000), job_key: jobKey(r.url), company: r.company.slice(0, 200), role: r.title.slice(0, 300), status: "queued"}));
    if (!rows.length) return;
    $("addPicked").disabled = true;
    const {error} = await db.from("sp_apply_jobs").insert(rows);
    if (error) { say("findMsg", "Couldn't add them: " + error.message, true); $("addPicked").disabled = false; return; }
    say("findMsg", `Added ${rows.length} to your list.`);
    await loadJobs();
    const have = new Set(jobs.map((j) => j.job_key));
    found = found.filter((r) => !have.has(jobKey(r.url)));
    renderFound();
  }
  function pickTop() {
    const max = pickLimit();
    [...$("resList").querySelectorAll("input")].forEach((x, i) => { x.checked = i < max; });
    updatePicked();
  }
  async function saveFinderPrefs(field, loc, interests) {
    if (!profileRow) return;
    const data = Object.assign({}, profileRow.data || {}, {targetField: field, targetLocation: loc.slice(0, 200), interests: String(interests || "").slice(0, 300)});
    const {error} = await db.from("sp_apply_profiles").update({data}).eq("user_id", uid);
    if (!error) profileRow.data = data;
  }

  /* ---------- start ---------- */
  async function boot() {
    if (!A || !A.enabled) { $("off").hidden = false; return; }
    const s = await A.session();
    if (!s) { $("signedOut").hidden = false; $("app").hidden = true; return; }
    $("signedOut").hidden = true;
    $("app").hidden = false;
    uid = s.user.id;
    myEmail = s.user.email || "";
    db = await A.client();
    showAddon();
    askAddon();
    await Promise.all([loadProfile(), loadJobs(), showPlan()]);
    showTailorCount();
  }

  $("saveProfile").onclick = saveProfile;
  $("pullText").onclick = pullResumeText;
  $("tailorBtn").onclick = runTailor;
  $("tPdf").onclick = downloadTailored;
  $("findBtn").onclick = findInternships;
  $("addPicked").onclick = addPicked;
  $("pickTop").onclick = pickTop;
  $("resList").addEventListener("change", updatePicked);
  $("addLinks").onclick = addLinks;
  $("start").onclick = start;
  $("csv").onclick = csv;
  $("filters").onclick = (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f;
    [...$("filters").children].forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  };
  $("rows").addEventListener("change", (e) => {
    const id = e.target.dataset.id, k = e.target.dataset.k;
    if (!id || !k) return;
    updateJob(id, {[k]: k === "notes" ? e.target.value.slice(0, 2000) : e.target.value});
  });
  $("rows").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    if (b.dataset.act === "del") removeJob(b.dataset.id);
    if (b.dataset.act === "sent") updateJob(b.dataset.id, {status: "applied", info: ""});
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && db) { askAddon(); loadJobs(); } });
  A && A.onChange && A.onChange(() => boot());
  boot();
})();
