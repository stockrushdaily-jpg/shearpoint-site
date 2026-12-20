/* Shearpoint live voice mode.
   Talks to Google's Gemini Live API through your own Cloudflare Worker
   (see /live-worker in the project files), so the API key never reaches
   the browser. The model listens and speaks directly: natural voice,
   real turn-taking and interruptions. If anything fails, the page falls
   back to the free browser voice mode. */
(function (root) {
  "use strict";

  const IN_RATE = 16000, OUT_RATE = 24000;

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

  function buildInstruction(o) {
    const qs = o.plan.filter(p => p.kind !== "small" && p.kind !== "closing").map((p, i) => `${i + 1}. ${p.q}`).join("\n");
    const cv = o.resume ? [
      o.resume.projects.length ? "Projects: " + o.resume.projects.join("; ") : "",
      o.resume.roles.length ? "Experience: " + o.resume.roles.join("; ") : "",
      o.resume.skills.length ? "Skills: " + o.resume.skills.slice(0, 8).join(", ") : ""
    ].filter(Boolean).join("\n") : "";
    return `You are Maya, a friendly senior engineer running a practice job interview on a video call. The candidate is preparing for a ${o.roleName} interview${o.general ? "" : " at " + o.company}. This is practice, and you are an AI interviewer; say so honestly if asked.

How to talk:
- Sound like a real person on a call: warm, relaxed, short sentences, contractions, small natural reactions like "Okay", "Got it", "Oh nice".
- Ask exactly one question per turn, then stop talking and wait for their answer. Never put two questions in one turn, and never answer for them.
- After each answer, react briefly to something specific they said, then move on smoothly.
- If an answer is vague or very short, ask one short follow-up that uses their own words. At most one follow-up per question.
- For technical questions, let them think out loud. Don't give the answer or hints. If they ask, say you'll go over it in the feedback.
- Don't grade them out loud and don't read numbers like a robot. Say units as words.
- Keep each of your turns under about 25 words.

Interview plan:
Start with a quick greeting, introduce yourself as Maya, and ask how their day is going. Then stop and wait for their reply. After that, ask these one at a time, in order, in your own natural words, waiting for each answer:
${qs}
${cv ? "\nTheir resume says:\n" + cv + "\nIt's fine to ask about one of these.\n" : ""}
Finish by asking if they have any questions for you, answer briefly, thank them, and end with exactly this sentence: "That's the end of our interview."`;
  }

  function start(o) {
    /* o: {url, plan, company, general, roleName, resume, voice, onCaption(who, text, final), onSpeaking(who, on), onStatus(text), onEnd(reason), onReady()} */
    const S = {ws: null, ctx: null, mic: null, node: null, src: null, playing: [], nextAt: 0, aiText: "", meText: "", turns: [], ended: false, ready: false, aiBusyUntil: 0};
    const say = t => o.onStatus && o.onStatus(t);

    const stopAudio = () => { S.playing.forEach(s => { try { s.stop(); } catch (_) {} }); S.playing = []; S.nextAt = 0; o.onSpeaking("Maya", false); };
    const play = buf => {
      const pcm = new Int16Array(buf, 0, buf.byteLength >> 1), f = new Float32Array(pcm.length);
      if (!pcm.length) return;
      for (let i = 0; i < pcm.length; i++) f[i] = pcm[i] / 32768;
      const ab = S.ctx.createBuffer(1, f.length, OUT_RATE); ab.copyToChannel(f, 0);
      const s = S.ctx.createBufferSource(); s.buffer = ab; s.connect(S.ctx.destination);
      const t = Math.max(S.ctx.currentTime + 0.03, S.nextAt);
      s.start(t); S.nextAt = t + ab.duration; S.aiBusyUntil = S.nextAt;
      S.playing.push(s); o.onSpeaking("Maya", true);
      s.onended = () => { S.playing = S.playing.filter(x => x !== s); if (!S.playing.length) o.onSpeaking("Maya", false); };
    };
    const flushMe = () => { if (S.meText.trim()) { S.turns.push({who: "You", t: S.meText.trim()}); o.onCaption("You", S.meText.trim(), true); } S.meText = ""; };
    const flushAi = () => { if (S.aiText.trim()) { S.turns.push({who: "Maya", t: S.aiText.trim()}); o.onCaption("Maya", S.aiText.trim(), true); } S.aiText = ""; };

    const end = reason => {
      if (S.ended) return; S.ended = true;
      flushAi(); flushMe();
      try { S.ws && S.ws.close(); } catch (_) {}
      try { S.mic && S.mic.getTracks().forEach(t => t.stop()); } catch (_) {}
      try { stopAudio(); S.ctx && S.ctx.close(); } catch (_) {}
      o.onEnd(reason, S.turns);
    };

    (async () => {
      try {
        S.ctx = new (window.AudioContext || window.webkitAudioContext)();
        if (S.ctx.state === "suspended") await S.ctx.resume();
        say("Connecting…");
        S.mic = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1}});
        const blobUrl = URL.createObjectURL(new Blob([workletCode], {type: "application/javascript"}));
        await S.ctx.audioWorklet.addModule(blobUrl);
        S.src = S.ctx.createMediaStreamSource(S.mic);
        S.node = new AudioWorkletNode(S.ctx, "mic16k");
        const sink = S.ctx.createGain(); sink.gain.value = 0;
        S.src.connect(S.node); S.node.connect(sink); sink.connect(S.ctx.destination);
      } catch (err) { return end("mic"); }

      let ws;
      try { ws = S.ws = new WebSocket(o.url); } catch (_) { return end("connect"); }
      const opened = setTimeout(() => { if (!S.ready) { try { ws.close(); } catch (_) {} end("connect"); } }, 12000);
      ws.onopen = () => {
        ws.send(JSON.stringify({setup: {
          model: "models/" + (o.model || "gemini-live"),
          generationConfig: {responseModalities: ["AUDIO"], speechConfig: {voiceConfig: {prebuiltVoiceConfig: {voiceName: o.voice || "Aoede"}}}},
          systemInstruction: {parts: [{text: buildInstruction(o)}]},
          realtimeInputConfig: {automaticActivityDetection: {silenceDurationMs: 900, endOfSpeechSensitivity: "END_SENSITIVITY_LOW"}},
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        }}));
      };
      ws.onmessage = async ev => {
        let msg;
        try { msg = JSON.parse(typeof ev.data === "string" ? ev.data : await ev.data.text()); } catch (_) { return; }
        if (msg.setupComplete) {
          clearTimeout(opened); S.ready = true; o.onReady && o.onReady();
          say("Live. Just talk, like a normal call.");
          ws.send(JSON.stringify({clientContent: {turns: [{role: "user", parts: [{text: "(The candidate just joined the call. Greet them and begin.)"}]}], turnComplete: true}}));
          S.node.port.onmessage = e => {
            if (!S.ready || S.ended || ws.readyState !== 1) return;
            if (S.ctx.currentTime < S.aiBusyUntil + 0.25) return; /* don't let the speaker's sound loop back in */
            if (o.isMuted && o.isMuted()) return;
            ws.send(JSON.stringify({realtimeInput: {audio: {data: b64(e.data), mimeType: "audio/pcm;rate=16000"}}}));
          };
          return;
        }
        if (msg.goAway) say("The call is about to time out. Wrap up your answer.");
        const sc = msg.serverContent;
        if (!sc) return;
        if (sc.interrupted) { stopAudio(); }
        if (sc.inputTranscription && sc.inputTranscription.text) {
          if (S.aiText) flushAi();
          S.meText += sc.inputTranscription.text; o.onCaption("You", S.meText.trim(), false); o.onSpeaking("Me", true);
        }
        if (sc.outputTranscription && sc.outputTranscription.text) {
          if (S.meText) { flushMe(); o.onSpeaking("Me", false); }
          S.aiText += sc.outputTranscription.text; o.onCaption("Maya", S.aiText.trim(), false);
        }
        if (sc.modelTurn && sc.modelTurn.parts) sc.modelTurn.parts.forEach(p => { if (p.inlineData && p.inlineData.data) { try { play(unb64(p.inlineData.data)); } catch (_) {} } });
        if (sc.turnComplete) {
          const last = S.aiText;
          flushAi();
          if (/end of (our|the|this) interview/i.test(last)) setTimeout(() => end("done"), Math.max(800, (S.nextAt - S.ctx.currentTime) * 1000 + 600));
        }
      };
      ws.onerror = () => { if (!S.ready) { clearTimeout(opened); end("connect"); } };
      ws.onclose = e => { clearTimeout(opened); if (!S.ended) end(S.ready ? "closed" : "connect"); };
    })();

    const sendText = t => { if (S.ws && S.ws.readyState === 1 && S.ready) S.ws.send(JSON.stringify({clientContent: {turns: [{role: "user", parts: [{text: t}]}], turnComplete: true}})); };
    return {stop: () => end("user"), sendText, state: S};
  }

  root.SPLive = {start, buildInstruction};
})(typeof window !== "undefined" ? window : globalThis);
