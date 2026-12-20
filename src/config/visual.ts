export type VisualThemeId = "clinic" | "editorial" | "technology";

export type VisualIdentity = {
  id: VisualThemeId;
  name: string;
  direction: string;
  description: string;
  density: "compact" | "balanced" | "airy";
  motion: "calm" | "precise" | "expressive";
  palette: {
    background: string;
    foreground: string;
    primary: string;
    accent: string;
  };
  typography: {
    heading: string;
    body: string;
  };
  accessibility: {
    reducedMotion: "respect";
    contrast: "high" | "balanced";
  };
};

export const visualIdentities: Record<VisualThemeId, VisualIdentity> = {
  clinic: {
    id: "clinic",
    name: "Clínica",
    direction: "Acolhedora e humanizada",
    description: "Clareza, calma e proximidade para orientar decisões de cuidado.",
    density: "airy",
    motion: "calm",
    palette: { background: "paper", foreground: "ink", primary: "blue", accent: "coral" },
    typography: { heading: "serif", body: "humanist sans" },
    accessibility: { reducedMotion: "respect", contrast: "high" },
  },
  editorial: {
    id: "editorial",
    name: "Editorial",
    direction: "Sóbria e sofisticada",
    description: "Ritmo tipográfico e contraste para comunicar autoridade.",
    density: "balanced",
    motion: "precise",
    palette: { background: "warm paper", foreground: "ink", primary: "oxblood", accent: "ochre" },
    typography: { heading: "editorial serif", body: "reading serif" },
    accessibility: { reducedMotion: "respect", contrast: "high" },
  },
  technology: {
    id: "technology",
    name: "Tecnologia",
    direction: "Contemporânea e expressiva",
    description: "Contraste, precisão e energia para apresentar inovação.",
    density: "compact",
    motion: "expressive",
    palette: { background: "midnight", foreground: "electric white", primary: "cobalt", accent: "acid lime" },
    typography: { heading: "technical mono", body: "neutral sans" },
    accessibility: { reducedMotion: "respect", contrast: "high" },
  },
};
