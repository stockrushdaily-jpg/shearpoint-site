/* Shearpoint site settings.
   Natural AI voice (free, beta): after you deploy the live-worker,
   paste its address below, like "wss://shearpoint-live.yourname.workers.dev/live".
   liveModel is the Gemini Live model name shown in Google AI Studio.
   Leave liveUrl empty and interviews use the standard browser voice. */
window.SP_CONFIG = {
  liveUrl: "wss://shearpoint-live.stockrush-daily.workers.dev/live",
  liveModel: "gemini-3.8-live",
  liveVoice: "Aoede"
};
