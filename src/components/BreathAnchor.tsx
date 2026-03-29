import { useState } from "react";

const BreathAnchor = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="card-stillness rounded-lg p-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <h3 className="font-heading text-lg text-foreground mb-2">Breath & Anchor</h3>
      <p className="text-sm text-muted-foreground mb-4">
        A single breath to return to the present.
      </p>
      <button
        onClick={() => setActive(!active)}
        className="relative mx-auto flex h-24 w-24 items-center justify-center"
      >
        <div
          className={`absolute inset-0 rounded-full bg-forest/20 ${
            active ? "animate-breathe" : ""
          }`}
        />
        <div
          className={`absolute inset-3 rounded-full bg-forest/30 ${
            active ? "animate-breathe" : ""
          }`}
          style={{ animationDelay: "0.3s" }}
        />
        <div className="relative z-10 h-10 w-10 rounded-full bg-forest glow-candle flex items-center justify-center">
          <span className="text-primary-foreground text-xs font-body">
            {active ? "Rest" : "Begin"}
          </span>
        </div>
      </button>
      {active && (
        <p className="text-center text-sm text-warm-cream-dim mt-3 animate-fade-in">
          Breathe in… and out. Let it be enough.
        </p>
      )}
    </div>
  );
};

export default BreathAnchor;
