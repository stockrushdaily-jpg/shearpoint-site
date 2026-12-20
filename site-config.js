/* Shearpoint site settings.
   Natural AI voice: liveUrl is the address of your live-worker relay.
   Accounts: paste your Supabase project URL and its public "anon" key below
   (both are safe to publish). Leave them empty and the site runs without accounts.
   Never put the Supabase service_role key or the Gemini key here. */
window.SP_CONFIG = {
  liveUrl: "wss://shearpoint-live.stockrush-daily.workers.dev/live",
  liveModel: "gemini-3.8-live",
  liveVoice: "Aoede",
  apiUrl: "https://shearpoint-live.stockrush-daily.workers.dev",
  supabaseUrl: "",
  supabaseAnonKey: "",
  /* Prices shown on the site. Change these numbers to change the price everywhere. */
  pricing: {currency: "$", proMonthly: 39, proYearly: 279, freeInterviews: 1, freeApplications: 2, proInterviews: 30}
};
