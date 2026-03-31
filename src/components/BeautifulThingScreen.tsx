import { useState, useCallback } from "react";
import { ArrowLeft } from "lucide-react";

const SENSORY_PROMPTS = [
  "What texture did you touch today that felt good?",
  "What was the most beautiful colour you saw today?",
  "What sound made you pause, even for a moment?",
  "What did you taste today that you truly noticed?",
  "What scent caught you off guard?",
  "What light was most beautiful today?",
  "What movement did you see that felt graceful?",
  "What warmth did you feel today?",
  "What silence did you notice?",
  "What small detail made you look twice?",
];

interface Capture {
  prompt: string;
  text: string;
  time: string;
}

const BeautifulThingScreen = ({ onBack }: { onBack: () => void }) => {
  const [prompt, setPrompt] = useState(() =>
    SENSORY_PROMPTS[Math.floor(Math.random() * SENSORY_PROMPTS.length)]
  );
  const [text, setText] = useState("");
  const [captures, setCaptures] = useState<Capture[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("stillness-beautiful") || "[]");
    } catch {
      return [];
    }
  });

  const newPrompt = useCallback(() => {
    let next: string;
    do {
      next = SENSORY_PROMPTS[Math.floor(Math.random() * SENSORY_PROMPTS.length)];
    } while (next === prompt && SENSORY_PROMPTS.length > 1);
    setPrompt(next);
    setText("");
  }, [prompt]);

  const save = () => {
    if (!text.trim()) return;
    const entry: Capture = {
      prompt,
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    const updated = [entry, ...captures];
    setCaptures(updated);
    localStorage.setItem("stillness-beautiful", JSON.stringify(updated));
    setText("");
    newPrompt();
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="px-5 pt-5">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground font-body hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          back
        </button>
      </div>

      <div className="w-full max-w-md mx-auto px-6 py-6 flex flex-col gap-6 flex-1">
        {/* Title */}
        <div className="animate-fade-in">
          <h1 className="font-heading text-2xl text-candlelight">One Beautiful Thing</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Train your attention. Notice what usually disappears.
          </p>
        </div>

        {/* Prompt card */}
        <div
          className="rounded-lg p-5 animate-fade-in"
          style={{
            background: "radial-gradient(ellipse at center, hsla(35,80%,55%,0.08) 0%, hsla(213,52%,11%,0.9) 100%)",
            border: "1px solid rgba(232,201,122,0.15)",
          }}
        >
          <p className="font-heading text-lg italic text-candlelight text-center leading-relaxed">
            "{prompt}"
          </p>
        </div>

        {/* Text capture */}
        <div className="card-stillness rounded-lg p-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What did you notice?"
            rows={3}
            className="w-full rounded-md bg-secondary px-3 py-2 text-sm text-foreground font-body placeholder:text-muted-foreground border border-border/20 focus:outline-none focus:ring-1 focus:ring-candlelight/30 resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={newPrompt}
            className="flex-1 rounded-md border border-border/20 py-2.5 text-sm text-muted-foreground font-body hover:text-foreground hover:border-border/40 transition-colors"
          >
            new prompt
          </button>
          <button
            onClick={save}
            className="flex-1 rounded-md bg-primary py-2.5 text-sm text-primary-foreground font-body hover:bg-primary/80 transition-colors"
          >
            save it
          </button>
        </div>

        {/* Gallery strip */}
        {captures.length > 0 && (
          <div className="mt-2 animate-fade-in">
            <p className="text-xs text-muted-foreground font-body mb-2 uppercase tracking-widest">
              captured
            </p>
            <div
              className="flex gap-3 overflow-x-auto pb-2 flex-row-reverse"
              style={{ scrollbarWidth: "none" }}
            >
              {captures.map((c, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-48 card-stillness rounded-lg p-3"
                >
                  <p className="text-xs text-candlelight font-heading italic line-clamp-2">
                    "{c.text.length > 50 ? c.text.slice(0, 50) + "…" : c.text}"
                  </p>
                  <p className="text-[10px] text-muted-foreground font-body mt-1.5">
                    {c.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BeautifulThingScreen;
