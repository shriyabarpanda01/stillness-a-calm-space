import { useState } from "react";

const questions = [
  "What moment felt most alive today?",
  "What can you release before sleep?",
  "What are you grateful for right now?",
];

const UnwindPage = () => {
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const [saved, setSaved] = useState(false);

  const update = (index: number, value: string) => {
    setAnswers((prev) => prev.map((a, i) => (i === index ? value : a)));
  };

  const handleSave = () => {
    if (answers.some((a) => a.trim())) setSaved(true);
  };

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="font-heading text-3xl text-candle-gradient">Unwind</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Three gentle questions to close the day.
        </p>
      </div>

      {!saved ? (
        <div className="space-y-4">
          {questions.map((q, i) => (
            <div
              key={i}
              className="card-stillness rounded-lg p-4 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <label className="block font-heading text-base text-foreground mb-2">
                {q}
              </label>
              <textarea
                value={answers[i]}
                onChange={(e) => update(i, e.target.value)}
                rows={3}
                className="w-full rounded-md bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                placeholder="Write freely…"
              />
            </div>
          ))}
          <button
            onClick={handleSave}
            className="w-full rounded-lg bg-primary py-3 text-sm text-primary-foreground hover:bg-primary/80 transition-colors animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Close the day
          </button>
        </div>
      ) : (
        <div className="card-stillness rounded-lg p-6 text-center animate-fade-in">
          <div className="text-3xl mb-3 animate-candle-flicker">🕯️</div>
          <h3 className="font-heading text-xl text-foreground mb-2">Rest well</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Your reflections are held. Tomorrow is new.
          </p>
          <button
            onClick={() => { setSaved(false); setAnswers(["", "", ""]); }}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Write again
          </button>
        </div>
      )}
    </div>
  );
};

export default UnwindPage;
