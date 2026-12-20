/* Shearpoint accounts: email sign-in through Supabase, and plan limits checked by the relay.
   If site-config.js has no Supabase settings, accounts are off and everything stays open. */
(function (root) {
  "use strict";
  const C = root.SP_CONFIG || {};
  const enabled = !!(C.supabaseUrl && C.supabaseAnonKey && C.apiUrl);
  let client = null, loading = null;
  const load = () => loading || (loading = new Promise((ok, no) => {
    if (root.supabase && root.supabase.createClient) return ok();
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
    s.onload = ok; s.onerror = () => no(new Error("Sign-in couldn't load. Check your connection."));
    document.head.appendChild(s);
  }));
  async function sb() {
    if (!enabled) return null;
    // On the Shearpoint Apply sign-in page (?apply=1) the link's tokens belong to the extension,
    // so the site must not pick them up as its own session.
    const forApply = /[?&]apply=1/.test(location.search);
    if (!client) { await load(); client = root.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, {auth: {persistSession: true, detectSessionInUrl: !forApply, flowType: "implicit"}}); }
    return client;
  }
  async function session() { const c = await sb(); if (!c) return null; const {data} = await c.auth.getSession(); return data && data.session; }
  async function signIn(email) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {error} = await c.auth.signInWithOtp({email: String(email).trim(), options: {emailRedirectTo: location.href.split("#")[0]}});
    if (error) throw error;
  }
  // Email a sign-in link for the Shearpoint Apply extension. It opens this site's
  // account page in apply mode, which hands the new session to the extension.
  async function applyLink(email) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const back = location.origin + location.pathname + "?apply=1";
    const {error} = await c.auth.signInWithOtp({email: String(email).trim(), options: {emailRedirectTo: back}});
    if (error) throw error;
  }
  async function rpc(name, args) {
    const c = await sb(); if (!c) return {error: {message: "Accounts aren't turned on yet."}};
    return c.rpc(name, args || {});
  }
  async function isAdmin() { const s = await session(); if (!s) return false; const {data} = await rpc("sp_is_admin"); return data === true; }
  async function signOut() { const c = await sb(); if (c) await c.auth.signOut(); }
  async function api(path, method) {
    const s = await session(); if (!s) return {ok: false, error: "signin"};
    try {
      const r = await fetch(C.apiUrl + path, {method: method || "GET", headers: {Authorization: "Bearer " + s.access_token}});
      return await r.json();
    } catch (_) { return {ok: false, error: "network"}; }
  }
  async function onChange(fn) { const c = await sb(); if (c) c.auth.onAuthStateChange((_e, s) => fn(s)); }
  root.SPAuth = {enabled, session, signIn, signOut, onChange, applyLink, rpc, isAdmin, usage: () => api("/usage"), start: () => api("/start", "POST")};
})(window);
