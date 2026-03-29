import { useState } from "react";

const intents = [
  "calm anxiety",
  "release tension",
  "find focus",
  "process emotions",
  "drift to sleep",
  "morning clarity",
];

const durations = [3, 5, 10];

const sampleMeditation = `Let your eyes close, or soften your gaze on a single point. You don't need to be anywhere else.

Notice the weight of your body wherever it rests. The places where you meet the surface beneath you. Let those points of contact become anchors — not holding you down, but holding you here.

Breathe in through your nose. Slowly. Feel the air cool as it enters, warm as it leaves. There is nothing to fix in this breath. Nothing to improve. Just air, moving.

If your mind reaches for a thought — and it will — don't fight it. Imagine the thought is a leaf on a stream. You see it. You let it pass. The stream continues.

Now bring your attention to your hands. Feel the faintest pulse in your fingertips. That rhythm has been with you since before you could think. It doesn't need your attention to continue, but notice how it feels to give it.

You are not your thoughts. You are the space in which they arise. And that space is vast, and quiet, and yours.

Stay here for as long as you need. When you're ready, let the world back in — gently, like opening curtains to morning light.`;

const MeditatePage = () => {
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null);
  const [duration, setDuration] = useState(5);
  const [loading, setLoading] = useState(false);
  const [meditation, setMeditation] = useState<string | null>(null);

  const generate = () => {
    if (!selectedIntent) return;
    setLoading(true);
    // Simulated — would call edge function with Lovable AI
    setTimeout(() => {
      setMeditation(sampleMeditation);
      setLoading(false);
    }, 2500);
  };

  const reset = () => {
    setMeditation(null);
    setSelectedIntent(null);
    setDuration(5);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <h2 className="font-heading text-xl tracking-wide text-foreground lowercase">stillness</h2>
      </div>

      {/* Title */}
      <div className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
        <h1 className="font-heading text-3xl text-candle-gradient">Guided Meditation</h1>
        <p className="text-sm text-muted-foreground mt-1 font-body">
          Personalised for this moment. Generated for you alone.
        </p>
      </div>

      {!meditation ? (
        <>
          {/* Intent selector */}
          <div className="card-stillness rounded-lg p-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="font-body text-xs text-muted-foreground block mb-3">
              what do you need right now?
            </span>
            <div className="flex flex-wrap gap-2">
              {intents.map((intent) => (
                <button
                  key={intent}
                  onClick={() => setSelectedIntent(intent)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-body transition-all duration-300 ${
                    selectedIntent === intent
                      ? "bg-candlelight/15 text-candlelight ring-1 ring-candlelight/40"
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {intent}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="flex gap-2 animate-fade-in" style={{ animationDelay: "0.15s" }}>
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setDuration(d)}
                className={`flex-1 rounded-lg py-2.5 text-sm font-body transition-all duration-300 ${
                  duration === d
                    ? "bg-secondary text-foreground ring-1 ring-candlelight/30"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {d} min
              </button>
            ))}
          </div>

          {/* Generate button */}
          <button
            onClick={generate}
            disabled={!selectedIntent || loading}
            className="w-full rounded-lg py-3.5 font-heading text-lg text-primary-foreground transition-all duration-300 disabled:opacity-40 animate-fade-in"
            style={{
              animationDelay: "0.2s",
              background: "linear-gradient(135deg, hsl(155,25%,28%), hsl(155,20%,22%))",
            }}
          >
            {loading ? "Generating…" : "Generate my meditation ✦"}
          </button>
        </>
      ) : (
        /* Meditation script */
        <div className="card-stillness rounded-lg p-6 animate-fade-in">
          <div className="space-y-4">
            {meditation.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="font-heading italic text-foreground/90 animate-fade-in"
                style={{
                  fontSize: "15px",
                  lineHeight: "1.8",
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                {para}
              </p>
            ))}
          </div>
          <button
            onClick={reset}
            className="mt-6 text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
          >
            Begin again
          </button>
        </div>
      )}
    </div>
  );
};

export default MeditatePage;
