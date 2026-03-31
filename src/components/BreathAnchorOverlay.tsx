import { useState, useEffect, useCallback } from "react";

const PHASES = [
  { label: "inhale", duration: 4 },
  { label: "hold", duration: 4 },
  { label: "exhale", duration: 6 },
] as const;

const GROUNDING_PROMPTS = [
  "What do you notice in your body right now?",
  "Where are you holding tension?",
  "What sound can you hear in this moment?",
  "What does the air feel like on your skin?",
  "What are your feet touching right now?",
  "What is the temperature of your hands?",
  "What can you smell in this space?",
  "What is the steadiest thing you can see?",
];

const BreathAnchorOverlay = ({ onClose }: { onClose: () => void }) => {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [count, setCount] = useState<number>(PHASES[0].duration);
  const [prompt, setPrompt] = useState(() =>
    GROUNDING_PROMPTS[Math.floor(Math.random() * GROUNDING_PROMPTS.length)]
  );
  const [response, setResponse] = useState("");

  const phase = PHASES[phaseIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          setPhaseIndex((pi) => {
            const next = (pi + 1) % PHASES.length;
            // We need to set the count for the NEXT phase
            // Using a timeout to avoid state update during render
            setTimeout(() => setCount(PHASES[next].duration), 0);
            return next;
          });
          return 0; // temporary
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Reset count when phase changes
  useEffect(() => {
    setCount(phase.duration);
  }, [phaseIndex, phase.duration]);

  const newPrompt = useCallback(() => {
    let next: string;
    do {
      next = GROUNDING_PROMPTS[Math.floor(Math.random() * GROUNDING_PROMPTS.length)];
    } while (next === prompt && GROUNDING_PROMPTS.length > 1);
    setPrompt(next);
    setResponse("");
  }, [prompt]);

  // Orb scale based on phase
  const orbScale = phase.label === "inhale" ? "scale-110" : phase.label === "exhale" ? "scale-90" : "scale-100";

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col items-center overflow-y-auto">
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-muted-foreground text-sm font-body hover:text-foreground transition-colors z-10"
      >
        close
      </button>

      <div className="w-full max-w-md mx-auto px-6 py-10 flex flex-col items-center gap-6 flex-1">
        {/* Title */}
        <div className="text-center animate-fade-in">
          <h1 className="font-heading text-2xl text-candlelight">Breath &amp; Anchor</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Follow the orb. Breathe with it.
          </p>
        </div>

        {/* Orb */}
        <div className="relative flex items-center justify-center my-6" style={{ width: 200, height: 200 }}>
          {/* Outer glow */}
          <div
            className={`absolute inset-0 rounded-full transition-transform duration-[1500ms] ease-in-out ${orbScale}`}
            style={{
              background: "radial-gradient(circle, hsla(35,80%,55%,0.25) 0%, hsla(35,80%,55%,0.08) 50%, transparent 70%)",
            }}
          />
          {/* Inner orb */}
          <div
            className={`absolute inset-6 rounded-full transition-transform duration-[1500ms] ease-in-out ${orbScale} glow-candle`}
            style={{
              background: "radial-gradient(circle, hsla(35,80%,55%,0.35) 0%, hsla(30,70%,45%,0.15) 70%, transparent 100%)",
            }}
          />
          {/* Core */}
          <div
            className={`relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-transform duration-[1500ms] ease-in-out ${orbScale}`}
            style={{
              background: "radial-gradient(circle, hsla(35,80%,55%,0.5) 0%, hsla(35,80%,55%,0.2) 100%)",
              boxShadow: "0 0 40px hsla(35,80%,55%,0.2), 0 0 80px hsla(35,80%,55%,0.1)",
            }}
          >
            <span className="font-heading text-lg text-candlelight">{phase.label}</span>
            <span className="font-heading text-2xl text-foreground">{count}</span>
          </div>
        </div>

        {/* Grounding question */}
        <div className="w-full card-stillness rounded-lg p-5 animate-fade-in">
          <p className="font-heading text-base italic text-candlelight text-center leading-relaxed">
            "{prompt}"
          </p>
          <textarea
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            placeholder="Write freely…"
            rows={3}
            className="w-full mt-4 rounded-md bg-secondary px-3 py-2 text-sm text-foreground font-body placeholder:text-muted-foreground border border-border/20 focus:outline-none focus:ring-1 focus:ring-candlelight/30 resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 w-full mt-auto pb-6">
          <button
            onClick={newPrompt}
            className="flex-1 rounded-md border border-border/20 py-2.5 text-sm text-muted-foreground font-body hover:text-foreground hover:border-border/40 transition-colors"
          >
            new prompt
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-md bg-primary py-2.5 text-sm text-primary-foreground font-body hover:bg-primary/80 transition-colors"
          >
            done
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreathAnchorOverlay;
