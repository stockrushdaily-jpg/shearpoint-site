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
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js";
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
  /* Password sign-in, next to the emailed link. Passwords go straight to Supabase and are
     never stored or seen by Shearpoint. */
  const here = () => location.origin + location.pathname;
  async function passwordSignIn(email, password) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {error} = await c.auth.signInWithPassword({email: String(email).trim(), password});
    if (error) throw error;
  }
  async function passwordSignUp(email, password) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {data, error} = await c.auth.signUp({email: String(email).trim(), password, options: {emailRedirectTo: here()}});
    if (error) throw error;
    return {signedIn: !!(data && data.session)};
  }
  async function setPassword(password) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {error} = await c.auth.updateUser({password});
    if (error) throw error;
  }
  async function resetPassword(email) {
    const c = await sb(); if (!c) throw new Error("Accounts aren't turned on yet.");
    const {error} = await c.auth.resetPasswordForEmail(String(email).trim(), {redirectTo: here() + "?reset=1"});
    if (error) throw error;
  }
  // Shearpoint Apply with a password: a separate session that the site doesn't keep.
  async function applyPassword(email, password) {
    if (!enabled) throw new Error("Accounts aren't turned on yet.");
    await load();
    const t = root.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, {auth: {persistSession: false, autoRefreshToken: false, detectSessionInUrl: false}});
    const {data, error} = await t.auth.signInWithPassword({email: String(email).trim(), password});
    if (error) throw error;
    const s = data.session;
    return {access_token: s.access_token, refresh_token: s.refresh_token, expires_at: s.expires_at, email: (s.user && s.user.email) || ""};
  }
  // Plain words for Supabase's sign-in errors.
  function explain(e) {
    const m = String((e && e.message) || e || "");
    if (/rate limit/i.test(m)) return "Too many sign-in emails were sent in the last hour. Try again later, or sign in with a password.";
    if (/invalid login credentials/i.test(m)) return "That email and password don't match. Try again, or use Forgot password.";
    if (/already registered|already been registered|user already exists/i.test(m)) return "That email already has an account. Press Sign in, or use Forgot password.";
    if (/email not confirmed/i.test(m)) return "Confirm your email first: open the link we sent you, then sign in.";
    if (/password should be at least|weak password/i.test(m)) return "Use a longer password, at least 8 characters.";
    if (/same.*password|different from the old/i.test(m)) return "That's already your password.";
    return m;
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
  async function onChange(fn) { const c = await sb(); if (c) c.auth.onAuthStateChange((e, s) => fn(s, e)); }
  // The signed-in Supabase client, for pages that read and write the person's own rows.
  async function dbClient() { return sb(); }
  root.SPAuth = {enabled, client: dbClient, session, signIn, signOut, onChange, applyLink, rpc, isAdmin, passwordSignIn, passwordSignUp, setPassword, resetPassword, applyPassword, explain, usage: () => api("/usage"), start: () => api("/start", "POST")};
})(window);
