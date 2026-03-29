import { useState } from "react";

const BeautifulThing = () => {
  const [value, setValue] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (value.trim()) setSaved(true);
  };

  return (
    <div className="card-stillness rounded-lg p-5 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <h3 className="font-heading text-lg text-foreground mb-2">One Beautiful Thing</h3>
      <p className="text-sm text-muted-foreground mb-3">
        Name something beautiful you noticed today.
      </p>
      {!saved ? (
        <div className="flex gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="The light through the window…"
            className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
          <button
            onClick={handleSave}
            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/80 transition-colors"
          >
            Keep
          </button>
        </div>
      ) : (
        <div className="rounded-md bg-secondary/50 px-4 py-3 animate-fade-in">
          <p className="text-sm text-candlelight italic font-heading text-base">"{value}"</p>
          <button
            onClick={() => { setSaved(false); setValue(""); }}
            className="mt-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            Add another
          </button>
        </div>
      )}
    </div>
  );
};

export default BeautifulThing;
