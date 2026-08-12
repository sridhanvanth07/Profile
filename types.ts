export type Accent = "cyan" | "violet" | "amber";

export interface PlayerStat {
  label: string;
  value: string;
}

export interface Player {
  name: string;
  level: string;
  class: string;
  status: string[];
  college: string;
  summary: string;
  stats: PlayerStat[];
}

export type SkillTag = "LEARNING" | "BUILDING" | "PROFICIENT";

export interface Skill {
  name: string;
  tag: SkillTag;
  note: string;
}

export interface SkillBranch {
  id: string;
  name: string;
  accent: Accent;
  skills: Skill[];
}

export interface QuestLinks {
  github: string;
  demo: string;
}

export interface Quest {
  id: string;
  title: string;
  category: string;
  status: string;
  overview: string;
  objective?: string;
  problem?: string;
  technologies: string[];
  functionality: string[];
  learned: string;
  links: QuestLinks;
}

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  icon: "trophy" | "hammer" | "compass";
  accent: Accent;
}

export interface CurrentMission {
  title: string;
  checklist: string[];
}

export type RoadmapState = "current" | "next" | "future";

export interface RoadmapNode {
  id: string;
  label: string;
  title: string;
  detail: string;
  state: RoadmapState;
}

export interface Contact {
  headline: string;
  github: string;
  linkedin: string;
  email: string;
}

export interface Profile {
  player: Player;
  skillBranches: SkillBranch[];
  quests: Quest[];
  achievements: Achievement[];
  currentMission: CurrentMission;
  roadmap: RoadmapNode[];
  contact: Contact;
}
