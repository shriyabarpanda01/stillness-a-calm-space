import { useState } from "react";
import TabBar from "@/components/TabBar";
import HomePage from "@/pages/HomePage";
import RitualPage from "@/pages/RitualPage";
import UnwindPage from "@/pages/UnwindPage";
import MeditatePage from "@/pages/MeditatePage";

type Tab = "home" | "ritual" | "unwind" | "meditate";

const pages: Record<Tab, React.ComponentType> = {
  home: HomePage,
  ritual: RitualPage,
  unwind: UnwindPage,
  meditate: MeditatePage,
};

const Index = () => {
  const [tab, setTab] = useState<Tab>("home");
  const Page = pages[tab];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-md px-5 pt-12 pb-24">
        <Page />
      </div>
      <TabBar active={tab} onChange={setTab} />
    </div>
  );
};

export default Index;
