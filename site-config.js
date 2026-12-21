/* Shearpoint site settings.
   Natural AI voice: liveUrl is the address of your live-worker relay.
   Accounts: paste your Supabase project URL and its public "publishable" key below
   (both are safe to publish). Leave them empty and the site runs without accounts.
   Never put the Supabase service_role key or the Gemini key here. */
window.SP_CONFIG = {
  liveUrl: "wss://shearpoint-live.stockrush-daily.workers.dev/live",
  liveModel: "gemini-3.8-live",
  liveVoice: "Aoede",
  apiUrl: "https://shearpoint-live.stockrush-daily.workers.dev",
  supabaseUrl: "https://rjsptctlgxqqhzadprry.supabase.co",
  supabaseAnonKey: "sb_publishable_9yix1CX-9yk0MoTNIY1JEQ_olNKvKat",
  /* Shearpoint Apply: paste the Microsoft Edge Add-ons store link here once it's approved. */
  applyAddonUrl: "",
  /* Prices shown on the site. Change these numbers to change the price everywhere.
     freeQuestions: how many reported topics per company the Free plan shows. */
  pricing: {currency: "$", proMonthly: 39, proYearly: 279, freeInterviews: 1, freeApplications: 5, proInterviews: 50, freeQuestions: 2}
};
