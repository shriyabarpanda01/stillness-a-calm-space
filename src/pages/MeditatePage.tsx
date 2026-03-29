import { useState } from "react";
import { CloudFog } from "lucide-react";

const themes = [
  { id: "letting-go", label: "Letting Go", emoji: "🍂" },
  { id: "gratitude", label: "Gratitude", emoji: "🌿" },
  { id: "stillness", label: "Stillness", emoji: "🕯️" },
  { id: "body-scan", label: "Body Scan", emoji: "🌊" },
];

const sampleMeditations: Record<string, string> = {
  "letting-go": `Find a comfortable position and let your eyes close softly.\n\nImagine you're holding a small stone in your palm — it carries all the weight you've been holding today. Feel its texture. Its warmth.\n\nNow, slowly open your hand. Watch it rest there, no longer gripped. You don't need to throw it away. Just stop holding on so tightly.\n\nWith each breath, let your fingers soften a little more. Let the weight be there without carrying it.\n\nYou are allowed to put things down.`,
  "gratitude": `Settle into this moment. Let everything else wait.\n\nBring to mind one thing that nourished you today — perhaps a warm drink, a kind word, sunlight on your face.\n\nHold it gently in your awareness. Don't analyze it. Just feel the warmth of remembering.\n\nNow let another small gift rise. And another. They don't need to be grand.\n\nNotice how your chest softens as you gather these quiet blessings.`,
  "stillness": `You don't need to go anywhere right now.\n\nLet the sounds around you become a gentle backdrop. Let your breath find its own rhythm — no need to guide it.\n\nImagine a candle flame in a room with no wind. Still. Steady. Bright without effort.\n\nYou are that flame right now. Simply being. No flicker, no striving.\n\nRest in the warmth of your own presence.`,
  "body-scan": `Begin at the crown of your head. Notice what's there — tension, warmth, nothing at all. All of it is welcome.\n\nLet your attention drift down like warm water. Your forehead. Your jaw. Let it unhinge slightly.\n\nYour shoulders — they've been holding the day. Let them drop. Let them be heavy.\n\nMove through your arms, your hands, your fingertips. Each one softening.\n\nYour chest. Your belly. Let your breath move them gently, like a tide.\n\nYour legs, your feet, the ground beneath you. You are held.`,
};

const MeditatePage = () => {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [meditation, setMeditation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generate = (themeId: string) => {
    setSelectedTheme(themeId);
    setLoading(true);
    // Simulate generation — in a real app this would call an AI API
    setTimeout(() => {
      setMeditation(sampleMeditations[themeId] || "");
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="font-heading text-3xl text-candle-gradient">Meditate</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Choose a theme. A meditation will be crafted for you.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {themes.map(({ id, label, emoji }, i) => (
          <button
            key={id}
            onClick={() => generate(id)}
            className={`card-stillness rounded-lg p-4 text-left transition-all duration-300 animate-fade-in hover:bg-secondary/50 ${
              selectedTheme === id ? "ring-1 ring-primary" : ""
            }`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <span className="text-2xl block mb-1">{emoji}</span>
            <span className="text-sm text-foreground">{label}</span>
          </button>
        ))}
      </div>

      {loading && (
        <div className="card-stillness rounded-lg p-8 flex flex-col items-center gap-3 animate-fade-in">
          <CloudFog className="h-8 w-8 text-muted-foreground animate-breathe" />
          <p className="text-sm text-muted-foreground">Crafting your meditation…</p>
        </div>
      )}

      {meditation && !loading && (
        <div className="card-stillness rounded-lg p-6 animate-fade-in">
          <div className="prose prose-sm max-w-none">
            {meditation.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="text-sm leading-relaxed text-foreground/90 mb-4 last:mb-0 animate-fade-in"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                {para}
              </p>
            ))}
          </div>
          <button
            onClick={() => { setMeditation(null); setSelectedTheme(null); }}
            className="mt-5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Choose another theme
          </button>
        </div>
      )}
    </div>
  );
};

export default MeditatePage;
