import { Home, Flame, Moon, CloudFog } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "home" | "ritual" | "unwind" | "meditate";

interface TabBarProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "ritual", label: "Ritual", icon: Flame },
  { id: "unwind", label: "Unwind", icon: Moon },
  { id: "meditate", label: "Meditate", icon: CloudFog },
];

const TabBar = ({ active, onChange }: TabBarProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-md items-center justify-around py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-4 py-1.5 transition-colors duration-300",
              active === id
                ? "text-candlelight"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-[10px] font-body tracking-wide">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default TabBar;
