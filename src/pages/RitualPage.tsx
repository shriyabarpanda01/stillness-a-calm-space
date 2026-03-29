import { useState } from "react";
import { Check } from "lucide-react";

interface Ritual {
  id: string;
  name: string;
  done: boolean;
}

const defaultRituals: Ritual[] = [
  { id: "1", name: "Morning tea without screens", done: false },
  { id: "2", name: "Stretch or walk outside", done: false },
  { id: "3", name: "Read something on paper", done: false },
  { id: "4", name: "Cook a meal slowly", done: false },
  { id: "5", name: "Write by hand", done: false },
];

const RitualPage = () => {
  const [rituals, setRituals] = useState<Ritual[]>(defaultRituals);
  const [newRitual, setNewRitual] = useState("");

  const toggle = (id: string) => {
    setRituals((prev) =>
      prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r))
    );
  };

  const addRitual = () => {
    if (!newRitual.trim()) return;
    setRituals((prev) => [
      ...prev,
      { id: Date.now().toString(), name: newRitual.trim(), done: false },
    ]);
    setNewRitual("");
  };

  const doneCount = rituals.filter((r) => r.done).length;

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="font-heading text-3xl text-candle-gradient">Rituals</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Small acts of presence. {doneCount > 0 && `${doneCount} honored today.`}
        </p>
      </div>

      <div className="space-y-2">
        {rituals.map((ritual, i) => (
          <button
            key={ritual.id}
            onClick={() => toggle(ritual.id)}
            className="card-stillness w-full flex items-center gap-3 rounded-lg p-4 text-left transition-all duration-300 animate-fade-in hover:bg-secondary/50"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                ritual.done
                  ? "border-primary bg-primary"
                  : "border-muted-foreground"
              }`}
            >
              {ritual.done && <Check className="h-3.5 w-3.5 text-primary-foreground" />}
            </div>
            <span
              className={`text-sm transition-all duration-300 ${
                ritual.done ? "text-muted-foreground line-through" : "text-foreground"
              }`}
            >
              {ritual.name}
            </span>
          </button>
        ))}
      </div>

      <div className="flex gap-2 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <input
          type="text"
          value={newRitual}
          onChange={(e) => setNewRitual(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addRitual()}
          placeholder="Add a gentle ritual…"
          className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          onClick={addRitual}
          className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/80 transition-colors"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default RitualPage;
