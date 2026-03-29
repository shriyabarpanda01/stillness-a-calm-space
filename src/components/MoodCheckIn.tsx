import { useState } from "react";

const moods = [
  { emoji: "🌿", label: "Peaceful" },
  { emoji: "🕯️", label: "Reflective" },
  { emoji: "🌊", label: "Restless" },
  { emoji: "☁️", label: "Heavy" },
  { emoji: "🌸", label: "Grateful" },
];

const MoodCheckIn = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="card-stillness rounded-lg p-5 animate-fade-in">
      <h3 className="font-heading text-lg text-foreground mb-3">
        How are you arriving today?
      </h3>
      <div className="flex gap-3 flex-wrap">
        {moods.map(({ emoji, label }) => (
          <button
            key={label}
            onClick={() => setSelected(label)}
            className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2.5 transition-all duration-300 ${
              selected === label
                ? "bg-primary/30 ring-1 ring-primary"
                : "bg-secondary hover:bg-secondary/80"
            }`}
          >
            <span className="text-xl">{emoji}</span>
            <span className="text-[11px] text-muted-foreground">{label}</span>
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
