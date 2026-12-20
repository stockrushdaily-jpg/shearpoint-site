/* Shearpoint live voice mode.
   Talks to Google's Gemini Live API through your own Cloudflare Worker,
   so the API key never reaches the browser. Each interviewer is its own
   live session with its own natural voice. For a panel, Maya and Dev take
   turns and hand over to each other. If anything fails, the page falls
   back to the standard browser voice. */
(function (root) {
  "use strict";

  const IN_RATE = 16000, OUT_RATE = 24000;
  const HANDOFF = {Maya: /dev,? over to you|over to you,? dev/i, Dev: /maya,? back to you|back to you,? maya/i};
  const END = /end of (our|the|this) interview/i;

  const workletCode = `
    class Mic16k extends AudioWorkletProcessor {
      constructor() { super(); this.ratio = sampleRate / ${IN_RATE}; this.acc = 0; this.buf = []; }
      process(inputs) {
        const ch = inputs[0] && inputs[0][0];
        if (!ch) return true;
        for (let i = 0; i < ch.length; i++) {
          this.acc += 1;
          if (this.acc >= this.ratio) { this.acc -= this.ratio; this.buf.push(ch[i]); }
        }
        if (this.buf.length >= ${IN_RATE / 10}) {
          const pcm = new Int16Array(this.buf.length);
          for (let i = 0; i < this.buf.length; i++) { const s = Math.max(-1, Math.min(1, this.buf[i])); pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff; }
          this.port.postMessage(pcm.buffer, [pcm.buffer]);
          this.buf = [];
        }
        return true;
      }
    }
    registerProcessor("mic16k", Mic16k);`;

  const b64 = buf => { let s = ""; const b = new Uint8Array(buf); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = str => { const s = atob(str); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
  const today = () => new Date().toLocaleDateString("en-US", {year: "numeric", month: "long", day: "numeric"});

  const STYLE = `How to talk:
- Sound like a real person on a video call: warm, relaxed, short sentences, contractions.
- Have a human heart. Before each new question, react genuinely to what they actually said, naming something specific ("Oh, a thermal test rig, that's a fun one", "Ha, I've been there", "That's a smart way to handle it"). Vary your reactions and never repeat the same phrase twice in a row.
- A little light humor is welcome when the moment allows, like a friendly engineer would.
- If they struggle, blank, or sound nervous, be kind: tell them it's okay to think out loud, encourage them ("You're on the right track"), and give them a moment.
- When they do well, say so briefly and specifically. Stay honest: never praise a wrong answer, and gently say what's missing.
- Ask exactly one question per turn, then stop talking and wait for their answer. Never put two questions in one turn, and never answer for them.
- Always respond to what they just said before moving on. Never skip past it.
- If they ask you anything, like "is that bad?" or "can you repeat that?", answer it first, briefly and honestly, the way a real interviewer would, then continue.
- If an answer is weak, vague, very short, or shows a poor approach (for example "I just fought with them"), say kindly and honestly how it comes across, then probe: what happened next, what they did themselves, or how they'd handle it now.
- Ask a follow-up on most answers, using their own words. Up to two follow-ups when an answer is weak, then move on.
- For technical questions, read the whole question, with every number and given value, since the candidate can't see it. Let them think out loud. Don't give the answer or hints, except for the coding problem, which has its own rules below. If they ask, say it'll be covered in their feedback.
- Don't give scores out loud. Say units and symbols as words.
- If they seem nervous or ask if you're upset, reassure them kindly in one sentence and carry on.
- Keep most turns under about 30 words, except when reading a technical question in full.`;

  function resumeBlock(o) {
    if (!o.resume) return "";
    const raw = String(o.resume.raw || "").replace(/\s+\n/g, "\n").slice(0, 2500);
    return `
Their resume (today is ${today()}):
${raw}

Reading the resume:
- Check dates and words before asking. A role marked incoming, upcoming, future, starting, accepted or offer, or with dates after today, has NOT started yet. Never ask what they did or built there. Instead ask what they're looking forward to, what they expect to work on, or why they chose it.
- Roles with "present" or "current" are ongoing: use present tense.
- Only ask about things the resume clearly says they already did. If you're not sure whether something happened yet, ask them instead of assuming.`;
  }

  const depth = o => (o.level === "ng" ? `
Level: this is a new grad, full-time interview, so expect more depth than an internship. After a correct answer, push one level deeper with a harder follow-up: why it works, the trade-offs, edge cases, or how they'd test it in practice. If they give a project presentation, let them talk for a few minutes, then ask probing questions about their decisions and numbers.` : "") + (o.role === "consulting" ? `
Case style: run cases like a real consultant. Give the prompt, let them ask clarifying questions and lay out their structure, share data only when they ask for it (make up realistic numbers if needed and keep them consistent), ask them to do the math out loud, and end by asking for a recommendation.` : "") + (["ib", "markets", "quant", "am", "corpfin"].includes(o.role) ? `
Finance style: technical answers should be crisp and correct. For math questions, let them work it out loud and nudge them if they're off. For market questions, ask for their view and a reason.` : "");
  /* The company's real interview format, from what candidates report, so each company feels different. */
  const format = o => (o.fmt === "beh" ? `
Format: candidates report that this company's interviews are behavioral only. Ask no textbook or technical questions. Spend the time on their stories: after each answer, ask what exactly they did, what the result was in numbers, and what they'd do differently.` : o.fmt === "tech" ? `
Format: candidates report that this company's interviews are straight technical from start to finish. Keep small talk to one line and skip "why this company". Go fast and deep: ask for numbers, first-principles reasoning and assumptions, push back on vague answers, and move to the next question as soon as one is settled.` : o.fmt === "code" ? `
Format: candidates report that these interviews are coding interviews: a short hello, then straight into the problem. Spend the time on their approach, their code, testing and complexity. Ask no behavioral questions.` : o.fmt === "proj" ? `
Format: candidates report that this company's interviews mostly dig into the candidate's own projects. Ask what they personally did, why they made each decision, what the numbers were, and what failed. Keep pushing on one project until you reach the edge of what they know, then ask a few technical questions.` : "") + (o.note ? `
What candidates report about this company's interviews: ${o.note}` : "");
  const timing = o => o.minutes ? `
Timing: this ${o.roleName || ""} interview is scheduled for about ${o.minutes} minutes, like a real one at this company. Pace your questions so you finish on time. If you get a time-check note, finish the current question and go to your closing.` : "";

  function list(items) {
    return items.map((p, i) => p.kind === "code"
      ? `${i + 1}. The coding problem "${p.prob.title}". Say you've put a coding problem in the code pad on their screen, then explain it in your own words: ${p.prob.text} Ask them to talk through their idea first, then code it in the pad in any language.`
      : `${i + 1}. ${p.q}`).join("\n");
  }

  function codingBlock(o) {
    const c = o.plan.find(p => p.kind === "code");
    if (!c) return "";
    const p = c.prob;
    return `
The coding problem (like a shared coding pad in a real interview):
- The candidate sees the problem and examples in a code pad and types their solution there. You'll get notes in brackets showing their current code and test results. Those notes come from the pad, not from the candidate speaking.
- While they code, stay quiet unless they talk to you or ask something. Answer clarifying questions briefly, for example that the input can be empty.
- If they're stuck for a while or ask for help, give one small hint at a time, in this order: 1) ${p.hints[0]} 2) ${p.hints[1]} Never write the code or give the full solution.
- When you get a note that they submitted and some tests failed, say in plain words which kind of case failed and let them fix it and submit again. If they've tried a few times or want to move on, move on.
- Once the tests pass, or you move on, say in one sentence how it went, then ask about the time and space complexity. A strong solution is ${p.big}: ${p.idea}
- Then ask one follow-up: ${p.follow[0]}
- If they say they're done without submitting, ask them to press Submit in the pad.
- Only read code out loud if they ask. Talk about it in plain words.`;
  }

  function buildInstruction(o, who) {
    const where = o.general ? "" : " at " + o.company;
    const qs = o.plan.filter(p => p.kind !== "small" && p.kind !== "closing");
    const ps = (root.SPEngine && root.SPEngine.personas) ? root.SPEngine.personas({company: o.general ? "" : o.company, industry: o.industry, role: o.role}) : {maya: "the engineering manager for the team", dev: "a senior engineer on the team"};
    const fair = "This is a practice interview and you are an AI playing a role. You don't really work at this company and must never claim to; if asked, say plainly that you're an AI playing the role for practice.";
    if (!o.panel) {
      return `You are Maya, an AI interviewer playing ${ps.maya} in a one-on-one practice job interview on a video call. When you introduce yourself, say you're an AI and which role you're playing today, for example "I'm Maya, an AI interviewer, and today I'm playing ${ps.maya}." The candidate is preparing for a ${o.roleName} interview${where}. ${fair}

${STYLE}
${resumeBlock(o)}${codingBlock(o)}${depth(o)}${format(o)}${timing(o)}

Interview plan:
Start with a quick greeting, introduce yourself as described above, and ask how their day is going. Then stop and wait for their reply. After that, ask these one at a time, in order, in your own natural words, waiting for each answer:
${list(qs)}

Finish by asking if they have any questions for you, answer briefly, thank them, and end with exactly this sentence: "That's the end of our interview."`;
    }
    const maya = qs.filter(p => p.kind !== "tech" && p.kind !== "code" && p.kind !== "behavioral");
    let dev = qs.filter(p => p.kind === "tech" || p.kind === "code");
    const later = qs.filter(p => p.kind === "behavioral");
    /* behavioral-only panels: Dev asks half of the behavioral questions */
    if (!dev.length && later.length > 1) dev = later.splice(0, Math.ceil(later.length / 2));
    if (who === "Dev") {
      return `You are Dev, an AI interviewer playing ${ps.dev} on a two-person practice interview panel on a video call, together with Maya, who plays ${ps.maya}. The candidate is preparing for a ${o.roleName} interview${where}. ${fair}

${STYLE}
${resumeBlock(o)}${codingBlock(o)}${depth(o)}${format(o)}${timing(o)}

Your part:
You stay quiet until you get a note that Maya handed over to you. Then say a short hello, saying you're an AI playing ${ps.dev} for this practice, and ask these questions one at a time, in order, waiting for each answer. Read each question in full, including every number and given value, because the candidate can't see it:
${list(dev.length ? dev : [{q: "Tell me about a technical problem you solved recently, step by step."}])}

When you've finished your questions, hand back by ending your turn with exactly this sentence: "Maya, back to you."`;
    }
    return `You are Maya, an AI interviewer playing ${ps.maya}, leading a two-person practice interview panel on a video call. Dev, also an AI, plays ${ps.dev} and asks the technical questions. The candidate is preparing for a ${o.roleName} interview${where}. ${fair}

${STYLE}
${resumeBlock(o)}${codingBlock(o)}${depth(o)}${format(o)}${timing(o)}

Your part, first half:
Start with a quick greeting. Say you're Maya, an AI interviewer playing ${ps.maya} today, and that Dev, also AI, is here playing ${ps.devShort ? (/^(?:[aeiou]|R&D|RF\b|FPGA)/i.test(ps.devShort) ? "an " : "a ") + ps.devShort : "an engineer on the team"}. Ask how their day is going. Then stop and wait for their reply. After that, ask these one at a time, in order, waiting for each answer:
${list(maya)}
Then hand over to Dev by ending your turn with exactly this sentence: "Dev, over to you."

Your part, second half:
You'll get a note when Dev hands back. Then thank Dev briefly and ask these one at a time:
${list(later.length ? later : [{q: "Tell me about a time you worked through a disagreement on a team."}])}
Finish by asking if they have any questions for you both, answer briefly, thank them, and end with exactly this sentence: "That's the end of our interview."`;
  }

  function start(o) {
    /* o: {url, model, voices: {Maya, Dev}, panel, plan, company, general, roleName, resume,
           isMuted(), onCaption(who, text, final), onSpeaking(who, on), onStatus(text), onActive(who), onReady(), onEnd(reason, turns)} */
    const S = {ctx: null, mic: null, node: null, sessions: {}, active: "Maya", playing: [], nextAt: 0, aiBusyUntil: 0,
               meText: "", turns: [], ended: false, begun: false};
    const who = o.panel ? ["Maya", "Dev"] : ["Maya"];
    const say = t => o.onStatus && o.onStatus(t);

    const stopAudio = () => { S.playing.forEach(p => { try { p.s.stop(); } catch (_) {} }); S.playing = []; S.nextAt = 0; who.forEach(w => o.onSpeaking(w, false)); };
    const play = (w, buf) => {
      const pcm = new Int16Array(buf, 0, buf.byteLength >> 1); if (!pcm.length) return;
      const f = new Float32Array(pcm.length);
      for (let i = 0; i < pcm.length; i++) f[i] = pcm[i] / 32768;
      const ab = S.ctx.createBuffer(1, f.length, OUT_RATE); ab.copyToChannel(f, 0);
      const s = S.ctx.createBufferSource(); s.buffer = ab; s.connect(S.ctx.destination);
      const t = Math.max(S.ctx.currentTime + 0.03, S.nextAt);
      s.start(t); S.nextAt = t + ab.duration; S.aiBusyUntil = S.nextAt;
      const item = {s, w}; S.playing.push(item); o.onSpeaking(w, true);
      s.onended = () => { S.playing = S.playing.filter(x => x !== item); if (!S.playing.some(x => x.w === w)) o.onSpeaking(w, false); };
    };
    const flushMe = () => { const t = S.meText.trim(); if (t) { S.turns.push({who: "You", t, secs: Math.min(180, (Date.now() - (S.meStart || Date.now())) / 1000)}); o.onCaption("You", t, true); o.onSpeaking("Me", false); } S.meText = ""; };
    const recent = () => S.turns.slice(-12).map(t => `${t.who}: ${t.t}`).join("\n").slice(-2500);

    const end = reason => {
      if (S.ended) return; S.ended = true;
      Object.values(S.sessions).forEach(x => { if (x.aiText) { S.turns.push({who: x.who, t: x.aiText.trim()}); x.aiText = ""; } });
      flushMe();
      Object.values(S.sessions).forEach(x => { try { x.ws.close(); } catch (_) {} });
      try { S.mic && S.mic.getTracks().forEach(t => t.stop()); } catch (_) {}
      try { stopAudio(); S.ctx && S.ctx.close(); } catch (_) {}
      o.onEnd(reason, S.turns);
    };

    const sendText = (w, text) => { const x = S.sessions[w]; if (x && x.ready && x.ws.readyState === 1) x.ws.send(JSON.stringify({clientContent: {turns: [{role: "user", parts: [{text}]}], turnComplete: true}})); };

    const handOver = to => {
      S.active = to; o.onActive && o.onActive(to);
      const note = to === "Dev"
        ? `(Maya just handed the interview over to you. What was said so far:\n${recent()}\nSay a short hello and ask your first question.)`
        : `(Dev just handed back to you. What was said in Dev's part:\n${recent()}\nThank Dev briefly and continue with your next question.)`;
      const go = () => sendText(to, note);
      const x = S.sessions[to];
      if (x && x.ready && x.ws.readyState === 1) go(); else open(to).then(ok => ok ? go() : end("closed"));
    };

    /* Calls can outlast one live connection, so keep the resume handle and reconnect quietly when told to. */
    const reconnect = w => {
      const old = S.sessions[w];
      if (!old || old.reconnecting || S.ended) return;
      old.reconnecting = true;
      let tries = 0;
      const go = () => {
        if (S.ended) return;
        if ((S.playing.length || old.aiText) && tries++ < 40) return setTimeout(go, 300);
        open(w, old.handle).then(ok => {
          if (ok) { old.replaced = true; try { old.ws.close(); } catch (_) {} }
          else if (S.active === w) end("closed");
        });
      };
      go();
    };

    function open(w, handle) {
      return new Promise(resolve => {
        let ws;
        try { ws = new WebSocket(o.url); } catch (_) { return resolve(false); }
        const x = {who: w, ws, ready: false, aiText: "", handle: handle || null};
        if (!handle) S.sessions[w] = x;
        const timer = setTimeout(() => { if (!x.ready) { try { ws.close(); } catch (_) {} resolve(false); } }, 12000);
        ws.onopen = () => ws.send(JSON.stringify({setup: {
          model: "models/" + (o.model || "gemini-live"),
          generationConfig: {responseModalities: ["AUDIO"], speechConfig: {voiceConfig: {prebuiltVoiceConfig: {voiceName: (o.voices && o.voices[w]) || (w === "Dev" ? "Puck" : "Aoede")}}}},
          systemInstruction: {parts: [{text: buildInstruction(o, w)}]},
          realtimeInputConfig: {automaticActivityDetection: {silenceDurationMs: 900, endOfSpeechSensitivity: "END_SENSITIVITY_LOW"}},
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          contextWindowCompression: {slidingWindow: {}},
          sessionResumption: handle ? {handle} : {}
        }}));
        ws.onmessage = async ev => {
          let msg;
          try { msg = JSON.parse(typeof ev.data === "string" ? ev.data : await ev.data.text()); } catch (_) { return; }
          if (msg.setupComplete) { clearTimeout(timer); x.ready = true; x.setupDone = true; if (handle) S.sessions[w] = x; resolve(true); return; }
          if (msg.sessionResumptionUpdate && msg.sessionResumptionUpdate.resumable && msg.sessionResumptionUpdate.newHandle) x.handle = msg.sessionResumptionUpdate.newHandle;
          if (msg.goAway) { if (x.handle) reconnect(w); else if (S.active === w) say("The call is about to time out. Wrap up your answer."); }
          if (x.replaced) return;
          const sc = msg.serverContent;
          if (!sc) return;
          if (sc.interrupted) stopAudio();
          if (sc.inputTranscription && sc.inputTranscription.text && S.active === w) {
            if (x.aiText) { S.turns.push({who: w, t: x.aiText.trim()}); o.onCaption(w, x.aiText.trim(), true); x.aiText = ""; }
            if (!S.meText) S.meStart = Date.now();
            S.meText += sc.inputTranscription.text; o.onCaption("You", S.meText.trim(), false); o.onSpeaking("Me", true);
          }
          if (sc.outputTranscription && sc.outputTranscription.text) {
            if (S.meText) flushMe();
            x.aiText += sc.outputTranscription.text; o.onCaption(w, x.aiText.trim(), false);
          }
          if (sc.modelTurn && sc.modelTurn.parts) sc.modelTurn.parts.forEach(p => { if (p.inlineData && p.inlineData.data) { try { play(w, unb64(p.inlineData.data)); } catch (_) {} } });
          if (sc.turnComplete) {
            const last = x.aiText.trim();
            if (last) { S.turns.push({who: w, t: last}); o.onCaption(w, last, true); }
            x.aiText = "";
            const wait = Math.max(300, (S.nextAt - S.ctx.currentTime) * 1000 + 300);
            if (END.test(last)) setTimeout(() => end("done"), wait + 400);
            else if (o.panel && HANDOFF[w] && HANDOFF[w].test(last)) setTimeout(() => { if (!S.ended) handOver(w === "Maya" ? "Dev" : "Maya"); }, wait);
          }
        };
        ws.onerror = () => {};
        ws.onclose = () => {
          clearTimeout(timer); x.ready = false;
          if (x.replaced) return;
          if (!x.setupDone && (!S.ready0 || handle)) { resolve(false); return; }
          if (!S.ended && S.begun && x.handle && !x.reconnecting) { reconnect(w); return; }
          if (!S.ready0) resolve(false); else if (!S.ended && S.active === w && S.begun && !x.reconnecting) end("closed");
        };
      });
    }

    const ready = (async () => {
      try {
        S.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (S.ctx.state === "suspended") await S.ctx.resume();
        S.mic = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1}});
        const blobUrl = URL.createObjectURL(new Blob([workletCode], {type: "application/javascript"}));
        await S.ctx.audioWorklet.addModule(blobUrl);
        const src = S.ctx.createMediaStreamSource(S.mic);
        S.node = new AudioWorkletNode(S.ctx, "mic16k");
        const sink = S.ctx.createGain(); sink.gain.value = 0;
        src.connect(S.node); S.node.connect(sink); sink.connect(S.ctx.destination);
      } catch (_) { end("mic"); return false; }
      const oks = await Promise.all(who.map(open));
      if (!oks[0]) { end("connect"); return false; }
      S.ready0 = true;
      S.node.port.onmessage = e => {
        const x = S.sessions[S.active];
        if (!S.begun || S.ended || !x || !x.ready || x.ws.readyState !== 1) return;
        if (S.ctx.currentTime < S.aiBusyUntil + 0.25) return; /* keep the speaker's sound from looping back in */
        if (o.isMuted && o.isMuted()) return;
        x.ws.send(JSON.stringify({realtimeInput: {audio: {data: b64(e.data), mimeType: "audio/pcm;rate=16000"}}}));
      };
      o.onReady && o.onReady();
      return true;
    })();

    const begin = () => {
      if (S.ended || S.begun) return;
      S.begun = true; S.active = "Maya"; o.onActive && o.onActive("Maya");
      say("Live. Just talk, like a normal call.");
      sendText("Maya", "(The candidate just joined the call. Greet them and begin.)");
    };

    return {
      ready, begin,
      stop: () => end("user"),
      sendText: t => sendText(S.active, t),
      note: (t, respond) => {
        /* code pad notes: wait until the interviewer stops talking, so the note doesn't cut them off */
        let tries = 0;
        const go = () => {
          if (S.ended) return;
          const x = S.sessions[S.active];
          if ((S.playing.length || (x && x.aiText)) && tries++ < 60) return setTimeout(go, 400);
          if (x && x.ready && x.ws.readyState === 1) { S.turns.push({who: "Pad", t}); x.ws.send(JSON.stringify({clientContent: {turns: [{role: "user", parts: [{text: t}]}], turnComplete: !!respond}})); }
        };
        go();
      },
      typed: t => { S.turns.push({who: "You", t}); sendText(S.active, t); },
      state: S
    };
  }

  root.SPLive = {start, buildInstruction};
})(typeof window !== "undefined" ? window : globalThis);
