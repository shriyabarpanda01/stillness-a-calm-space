import { useState, useEffect } from "react";
import BreathAnchorOverlay from "@/components/BreathAnchorOverlay";
import BeautifulThingScreen from "@/components/BeautifulThingScreen";

const moods = [
  { emoji: "🌊", label: "Overwhelmed" },
  { emoji: "💨", label: "Scattered" },
  { emoji: "🌑", label: "Tired" },
  { emoji: "🌿", label: "Okay" },
  { emoji: "✨", label: "Present" },
];

const getGreeting = (hour: number) => {
  if (hour < 12) return "Good morning, how are you arriving?";
  if (hour < 18) return "Good afternoon, pause for a moment.";
  if (hour < 22) return "Good evening, how was your day?";
  return "The night is quiet. You can be too.";
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const HomePage = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [now, setNow] = useState(new Date());
  const [showBreath, setShowBreath] = useState(false);
  const [showBeautiful, setShowBeautiful] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const hour = now.getHours();

  if (showBreath) return <BreathAnchorOverlay onClose={() => setShowBreath(false)} />;
  if (showBeautiful) return <BeautifulThingScreen onBack={() => setShowBeautiful(false)} />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <h2 className="font-heading text-xl tracking-wide text-foreground lowercase">
          stillness
        </h2>
        <span className="font-body text-xs text-muted-foreground">
          {formatTime(now)}
        </span>
      </div>

      {/* Greeting */}
      <div className="animate-fade-in" style={{ animationDelay: "0.05s" }}>
        <h1 className="font-heading text-3xl leading-snug text-candle-gradient">
          {getGreeting(hour)}
        </h1>
        <p className="text-sm text-muted-foreground mt-1.5 font-body">
          Take a breath. You're here now.
        </p>
      </div>

      {/* Mood row */}
      <div
        className="flex gap-2.5 overflow-x-auto pb-1 animate-fade-in"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none", animationDelay: "0.1s" }}
      >
        {moods.map(({ emoji, label }) => (
          <button
            key={label}
            onClick={() => setSelected(label)}
            className={`flex-shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 transition-all duration-300 font-body ${
              selected === label
                ? "bg-candlelight/15 ring-1 ring-candlelight/50 text-foreground"
                : "bg-secondary hover:bg-secondary/80 text-muted-foreground"
            }`}
          >
            <span className="text-base">{emoji}</span>
            <span className="text-xs whitespace-nowrap">{label}</span>
          </button>
        ))}
      </div>

      {selected && (
        <p className="text-sm text-warm-cream-dim animate-fade-in font-body">
          Noted with care. You're feeling {selected.toLowerCase()}.
        </p>
      )}

      {/* Divider */}
      <div className="h-px w-full" style={{ background: "rgba(232,201,122,0.10)" }} />

      {/* Cards */}
      <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.15s" }}>
        {/* Card 1 — Breath & Anchor */}
        <button
          onClick={() => setShowBreath(true)}
          className="w-full text-left card-stillness rounded-lg p-5 flex items-start gap-4 transition-colors hover:border-candlelight/20"
        >
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-candlelight/70 font-body">
              breath &amp; anchor
            </span>
            <h3 className="font-heading text-lg text-foreground mt-1">Find stillness</h3>
            <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">
              A 3-minute breathing ritual with one grounding question.
            </p>
            <span className="inline-block mt-3 text-xs text-candlelight font-body">
              Begin →
            </span>
          </div>
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-candlelight/10 flex items-center justify-center glow-candle">
            <span className="text-xl">🕯</span>
          </div>
        </button>

        {/* Card 2 — One Beautiful Thing */}
        <button
          onClick={() => setShowBeautiful(true)}
          className="w-full text-left card-stillness rounded-lg p-5 flex items-start gap-4 transition-colors hover:border-candlelight/20"
        >
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase tracking-widest text-candlelight/70 font-body">
              one beautiful thing
            </span>
            <h3 className="font-heading text-lg text-foreground mt-1">Notice &amp; capture</h3>
            <p className="text-sm text-muted-foreground mt-1 font-body leading-relaxed">
              Name one thing of beauty from your day.
            </p>
            <span className="inline-block mt-3 text-xs text-candlelight font-body">
              Open →
            </span>
          </div>
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest/15 flex items-center justify-center glow-candle">
            <span className="text-xl">🌿</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default HomePage;
