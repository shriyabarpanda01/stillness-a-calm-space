import { useState, useRef } from "react";

const moods = [
  { emoji: "🌿", label: "Peaceful" },
  { emoji: "🕯️", label: "Reflective" },
  { emoji: "🌊", label: "Restless" },
  { emoji: "☁️", label: "Heavy" },
  { emoji: "🌸", label: "Grateful" },
];

const MoodCheckIn = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="card-stillness rounded-lg p-5 animate-fade-in">
      <h3 className="font-heading text-lg text-foreground mb-3">
        How are you arriving today?
      </h3>
      <div
        ref={scrollRef}
        className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {moods.map(({ emoji, label }) => (
          <button
            key={label}
            onClick={() => setSelected(label)}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 transition-all duration-300 ${
              selected === label
                ? "bg-primary/30 ring-1 ring-primary"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            <span className="text-lg">{emoji}</span>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{label}</span>
          </button>
        ))}
      </div>
      {selected && (
        <p className="mt-3 text-sm text-warm-cream-dim animate-fade-in">
          Noted with care. You're {selected.toLowerCase()} today.
        </p>
      )}
    </div>
  );
};

export default MoodCheckIn;
