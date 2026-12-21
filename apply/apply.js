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
    "gradMonth", "gradYear", "gpa", "startDate", "currentCompany", "currentTitle", "workAuth", "sponsorship", "relocate", "coverLetter"];
  const QUEUE_HOSTS = /(^|\.)greenhouse\.io$|(^|\.)lever\.co$|^jobs\.ashbyhq\.com$/i;
  const STATUS = {
    saved: ["Fill by hand", ""], queued: ["Waiting", ""], filling: ["Filling…", "go"], ready: ["Ready to submit", "go"],
    applied: ["Applied", "ok"], assessment: ["Assessment", "ok"], interview: ["Interview", "ok"], offer: ["Offer", "ok"],
    rejected: ["Rejected", "bad"], withdrawn: ["Withdrawn", ""], failed: ["Needs you", "bad"], limit: ["Free limit reached", "bad"],
  };
  const MANUAL = ["ready", "applied", "assessment", "interview", "offer", "rejected", "withdrawn"];
  const MAX_RESUME = 2 * 1024 * 1024;
  let db = null, uid = null, jobs = [], profileRow = null, addon = null, filter = "all", poll = null;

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
    if (!u || !u.ok) { $("planText").textContent = "Couldn't load your plan right now."; return; }
    const pro = u.plan === "pro";
    $("planTitle").textContent = pro ? "Pro plan" : "Free plan";
    if (u.appLimit == null) { $("planText").textContent = "Unlimited auto-applications."; $("meter").hidden = true; $("upgrade").hidden = true; return; }
    const used = u.apps || 0;
    $("planText").textContent = `${used} of ${u.appLimit} free auto-applications used.` + (used >= u.appLimit ? " Pro gives you unlimited ones." : "");
    $("meter").hidden = false;
    $("meterFill").style.width = Math.min(100, (used / u.appLimit) * 100) + "%";
    $("upgrade").hidden = false;
  }

  /* ---------- add-on ---------- */
  function showAddon() {
    const st = addon;
    $("addonOk").hidden = !(st && st.ok && st.signedIn);
    $("addonSignin").hidden = !(st && st.ok && !st.signedIn);
    $("addonMissing").hidden = !!(st && st.ok);
    if (st && st.ok && st.signedIn) {
      const q = st.queue || {};
      $("addonText").textContent = q.running ? `Filling in the background: ${q.ready || 0} of ${q.total || 0} ready.` : `Signed in as ${st.email || "you"}.`;
    }
    const url = C.applyAddonUrl || "";
    if (url && /^https:\/\//.test(url)) { $("addonGet").href = url; $("addonGet").hidden = false; $("addonSoon").hidden = true; }
    $("betaBox").hidden = !/[?&]beta=1/.test(location.search);
    updateStart();
  }
  window.addEventListener("message", (e) => {
    if (e.source !== window || e.origin !== location.origin || !e.data) return;
    if (e.data.type === "shearpoint-apply-status") {
      const was = addon && addon.queue && addon.queue.running;
      addon = e.data.status || null;
      showAddon();
      if (was && !(addon && addon.queue && addon.queue.running)) { loadJobs(); showPlan(); }
    }
    if (e.data.type === "shearpoint-apply-started") {
      if (e.data.ok) { say("startMsg", "Started. Keep this browser open. Filled applications appear in an orange Shearpoint tab group."); startPolling(); }
      else say("startMsg", e.data.error === "signin" ? "Sign the add-on in first." : "The add-on didn't respond. Reload this page and try again.", true);
    }
  });
  const askAddon = () => window.postMessage({type: "shearpoint-apply-hello"}, location.origin);

  /* ---------- profile ---------- */
  async function loadProfile() {
    const {data, error} = await db.from("sp_apply_profiles").select("*").maybeSingle();
    if (error) { say("profileMsg", "Couldn't load your details: " + error.message, true); return; }
    profileRow = data || null;
    const d = (data && data.data) || {};
    FIELDS.forEach((f) => { if ($(f)) $(f).value = d[f] || ""; });
    $("resumeName").textContent = data && data.resume_name ? "Saved: " + data.resume_name : "No resume saved yet.";
  }
  function profileComplete() {
    const d = (profileRow && profileRow.data) || {};
    return !!(d.firstName && d.lastName && d.email);
  }
  async function saveProfile() {
    const data = {};
    FIELDS.forEach((f) => { data[f] = ($(f).value || "").trim().slice(0, f === "coverLetter" ? 5000 : 300); });
    if (!data.firstName || !data.lastName || !data.email) { say("profileMsg", "Add at least your name and email.", true); return; }
    $("saveProfile").disabled = true;
    say("profileMsg", "Saving…");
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
    say("addMsg", `Added ${rows.length}.` + (other ? ` ${other} ${other === 1 ? "isn't" : "aren't"} on Greenhouse, Lever or Ashby, so open ${other === 1 ? "it" : "them"} and use the add-on's Fill this page button.` : ""));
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
    btn.textContent = running ? "Filling…" : waiting ? `Apply to ${waiting} in the background` : "Apply in the background";
    btn.disabled = running || !waiting;
    if (!running && waiting && !(addon && addon.ok)) btn.title = "Get the add-on first";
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

  /* ---------- start ---------- */
  async function boot() {
    if (!A || !A.enabled) { $("off").hidden = false; return; }
    const s = await A.session();
    if (!s) { $("signedOut").hidden = false; $("app").hidden = true; return; }
    $("signedOut").hidden = true;
    $("app").hidden = false;
    uid = s.user.id;
    db = await A.client();
    showAddon();
    askAddon();
    await Promise.all([loadProfile(), loadJobs(), showPlan()]);
  }

  $("saveProfile").onclick = saveProfile;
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
