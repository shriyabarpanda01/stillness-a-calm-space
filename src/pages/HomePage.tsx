import MoodCheckIn from "@/components/MoodCheckIn";
import BreathAnchor from "@/components/BreathAnchor";
import BeautifulThing from "@/components/BeautifulThing";

const HomePage = () => {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-5">
      <div className="animate-fade-in">
        <h1 className="font-heading text-3xl text-candle-gradient">{greeting}</h1>
        <p className="text-sm text-muted-foreground mt-1">Take only what you need.</p>
      </div>
      <MoodCheckIn />
      <BreathAnchor />
      <BeautifulThing />
    </div>
  );
};

export default HomePage;
