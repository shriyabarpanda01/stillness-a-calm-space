import { useState } from "react";

const questions = [
  "What tired you today?",
  "What surprised you?",
  "What are you letting go of tonight?",
];

const sampleEveningNote =
  "You carried a lot today — the fatigue you named isn't weakness, it's honesty. The surprise you noticed tells me you're still paying attention, even when you're tired. And what you're letting go of? You don't have to do it perfectly. Just set it down. The night will hold it for you.";

const UnwindPage = () => {
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [loading, setLoading] = useState(false);
  const [eveningNote, setEveningNote] = useState<string | null>(null);

  const update = (index: number, value: string) =>
    setAnswers((prev) => prev.map((a, i) => (i === index ? value : a)));

  const closeTheDay = () => {
    if (!answers.some((a) => a.trim())) return;
    setLoading(true);
    // Simulated AI response — would call edge function with Lovable AI
    setTimeout(() => {
      setEveningNote(sampleEveningNote);
      setLoading(false);
    }, 2000);
  };

  const dismiss = () => {
    setEveningNote(null);
    setAnswers(["", "", ""]);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <h2 className="font-heading text-xl tracking-wide text-foreground lowercase">stillness</h2>
        <span
          className="font-body uppercase tracking-widest text-muted-foreground"
          style={{ fontSize: "10px" }}
        >
          evening
        </span>
      </div>

      {/* Title */}
      <div className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
        <h1 className="font-heading text-3xl text-candle-gradient">Unwind</h1>
        <p className="text-sm text-muted-foreground mt-1 font-body">
          Three questions. Then let the day go.
        </p>
      </div>

      {!eveningNote ? (
        <>
          {/* Question blocks */}
          <div className="space-y-4">
            {questions.map((q, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
                <label className="block font-heading text-base text-foreground mb-2">{q}</label>
                <textarea
                  value={answers[i]}
                  onChange={(e) => update(i, e.target.value)}
                  rows={3}
                  className="w-full rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground resize-none font-body focus:outline-none transition-colors"
                  style={{
                    background: "hsl(213, 45%, 14%)",
                    border: "1px solid rgba(232,201,122,0.10)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(232,201,122,0.35)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(232,201,122,0.10)")}
                  placeholder="Write freely…"
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={closeTheDay}
            disabled={loading || !answers.some((a) => a.trim())}
            className="w-full rounded-lg py-3.5 font-heading text-lg text-primary-foreground transition-all duration-300 animate-fade-in disabled:opacity-40"
            style={{
              animationDelay: "0.25s",
              background: "linear-gradient(135deg, hsl(155,25%,28%), hsl(155,20%,22%))",
            }}
          >
            {loading ? "Reflecting…" : "Close the day →"}
          </button>
        </>
      ) : (
        /* Evening note */
        <div
          className="rounded-lg p-6 animate-fade-in"
          style={{
            background: "linear-gradient(145deg, hsl(155,25%,15%), hsl(155,20%,10%))",
            border: "1px solid rgba(232,201,122,0.10)",
          }}
        >
          <span
            className="font-body uppercase tracking-widest text-candlelight/70 block mb-3"
            style={{ fontSize: "10px" }}
          >
            your evening note
          </span>
          <p className="font-heading italic text-foreground/90 leading-relaxed text-base">
            {eveningNote}
          </p>
          <button
            onClick={dismiss}
            className="mt-4 text-xs text-candlelight/70 hover:text-candlelight transition-colors font-body"
          >
            let it go ✦
          </button>
        </div>
      )}
    </div>
  );
};

export default UnwindPage;
