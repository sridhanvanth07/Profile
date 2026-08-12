"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import BootScreen from "@/components/BootScreen";
import HUDFrame from "@/components/HUDFrame";
import PlayerCard from "@/components/PlayerCard";
import SkillTree from "@/components/SkillTree";
import QuestLog from "@/components/QuestLog";
import Achievements from "@/components/Achievements";
import Roadmap from "@/components/Roadmap";
import PartyUp from "@/components/PartyUp";
import profile from "@/data/profile.json";
import type { Profile } from "@/lib/types";

const data = profile as Profile;

export default function Home() {
  const [booted, setBooted] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!booted) return;
      gsap.fromTo(
        mainRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" }
      );
    },
    { dependencies: [booted], scope: mainRef }
  );

  return (
    <>
      {!booted && (
        <BootScreen
          playerName={data.player.name}
          level={data.player.level}
          playerClass={data.player.class}
          onComplete={() => setBooted(true)}
        />
      )}

      {booted && (
        <div ref={mainRef}>
          <HUDFrame playerName={data.player.name} level={data.player.level} />
          <main className="relative">
            <PlayerCard player={data.player} />
            <SkillTree branches={data.skillBranches} />
            <QuestLog quests={data.quests} />
            <Achievements achievements={data.achievements} mission={data.currentMission} />
            <Roadmap nodes={data.roadmap} />
            <PartyUp contact={data.contact} />
          </main>
        </div>
      )}
    </>
  );
}
