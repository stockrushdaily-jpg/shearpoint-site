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
    if (!client) { await load(); client = root.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, {auth: {persistSession: true, detectSessionInUrl: true, flowType: "implicit"}}); }
    return client;
  }
  async function session() { const c = await sb(); if (!c) return null; const {data} = await c.auth.getSession(); return data && data.session; }
  async function signIn(email) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {error} = await c.auth.signInWithOtp({email: String(email).trim(), options: {emailRedirectTo: location.href.split("#")[0]}});
    if (error) throw error;
  }
  async function signOut() { const c = await sb(); if (c) await c.auth.signOut(); }
  async function api(path, method) {
    const s = await session(); if (!s) return {ok: false, error: "signin"};
    try {
      const r = await fetch(C.apiUrl + path, {method: method || "GET", headers: {Authorization: "Bearer " + s.access_token}});
      return await r.json();
    } catch (_) { return {ok: false, error: "network"}; }
  }
  async function onChange(fn) { const c = await sb(); if (c) c.auth.onAuthStateChange((_e, s) => fn(s)); }
  root.SPAuth = {enabled, session, signIn, signOut, onChange, usage: () => api("/usage"), start: () => api("/start", "POST")};
})(window);
