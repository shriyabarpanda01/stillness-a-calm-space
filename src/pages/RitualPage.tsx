import { useState } from "react";
import { Check, Plus } from "lucide-react";

interface Ritual {
  id: string;
  name: string;
  note: string;
  done: boolean;
}

const defaultRituals: Ritual[] = [
  { id: "1", name: "Morning tea or coffee", note: "without a screen", done: false },
  { id: "2", name: "5-minute walk", note: "just to move, not to arrive", done: true },
  { id: "3", name: "Read 5 pages", note: "a real book", done: false },
  { id: "4", name: "Cook without music", note: "just the sounds of making", done: false },
];

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

const RitualPage = () => {
  const [rituals, setRituals] = useState<Ritual[]>(defaultRituals);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newNote, setNewNote] = useState("");

  const toggle = (id: string) =>
    setRituals((prev) => prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));

  const addRitual = () => {
    if (!newName.trim()) return;
    setRituals((prev) => [
      ...prev,
      { id: Date.now().toString(), name: newName.trim(), note: newNote.trim(), done: false },
    ]);
    setNewName("");
    setNewNote("");
    setAdding(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <h2 className="font-heading text-xl tracking-wide text-foreground lowercase">stillness</h2>
        <span className="font-body text-xs text-muted-foreground">{formatDate(new Date())}</span>
      </div>

      {/* Title */}
      <div className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
        <h1 className="font-heading text-3xl text-candle-gradient">Analog Ritual</h1>
        <p className="text-sm text-muted-foreground mt-1 font-body">your small anchors, today</p>
      </div>

      {/* Ritual list */}
      <div className="space-y-2.5">
        {rituals.map((ritual, i) => (
          <button
            key={ritual.id}
            onClick={() => toggle(ritual.id)}
            className="card-stillness w-full flex items-start gap-3.5 rounded-lg p-4 text-left transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                ritual.done ? "border-primary bg-primary" : "border-muted-foreground/40"
              }`}
            >
              {ritual.done && <Check className="h-3 w-3 text-primary-foreground" />}
            </div>
            <div className="min-w-0">
              <span
                className={`block text-sm font-body transition-all duration-300 ${
                  ritual.done ? "text-muted-foreground line-through" : "text-foreground"
                }`}
                style={{ fontSize: "14px" }}
              >
                {ritual.name}
              </span>
              {ritual.note && (
                <span className="block text-muted-foreground font-body mt-0.5" style={{ fontSize: "11px" }}>
                  {ritual.note}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Add ritual */}
      {!adding ? (
        <button
          onClick={() => setAdding(true)}
          className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed py-3 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors font-body animate-fade-in"
          style={{ borderColor: "rgba(232,201,122,0.15)" }}
        >
          <Plus className="h-3.5 w-3.5" />
          add a ritual
        </button>
      ) : (
        <div className="card-stillness rounded-lg p-4 space-y-2 animate-fade-in">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Ritual name…"
            className="w-full rounded-md bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-1 focus:ring-candlelight/40 font-body"
            autoFocus
          />
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="A quiet note…"
            className="w-full rounded-md bg-secondary px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-1 focus:ring-candlelight/40 font-body"
            onKeyDown={(e) => e.key === "Enter" && addRitual()}
          />
          <div className="flex gap-2 pt-1">
            <button onClick={addRitual} className="rounded-md bg-primary px-4 py-1.5 text-xs text-primary-foreground hover:bg-primary/80 transition-colors font-body">
              Add
            </button>
            <button onClick={() => setAdding(false)} className="text-xs text-muted-foreground hover:text-foreground transition-colors font-body">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* AI Reflection card */}
      <div
        className="rounded-lg p-5 animate-fade-in"
        style={{
          animationDelay: "0.2s",
          background: "linear-gradient(145deg, rgba(232,201,122,0.08), rgba(232,201,122,0.03))",
          border: "1px solid rgba(232,201,122,0.15)",
        }}
      >
        <span
          className="font-body uppercase tracking-widest text-candlelight/70 block mb-2"
          style={{ fontSize: "10px" }}
        >
          stillness reflects
        </span>
        <p className="font-heading italic text-foreground leading-relaxed" style={{ fontSize: "15px" }}>
          "You've made morning tea 11 days this month. That quiet cup is becoming your anchor."
        </p>
      </div>
    </div>
  );
};

export default RitualPage;
