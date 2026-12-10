import type { Theme, ThemeId } from "./types";

export const themes: Theme[] = [
  {
    id: "sobriety",
    label: "Sobriety",
    description: "Sobriety and behavioral change.",
  },
  {
    id: "mental-health",
    label: "Self-awareness",
    description: "Mental health and self-awareness.",
  },
  {
    id: "relationships",
    label: "Relationships",
    description: "Relationships and communication.",
  },
  {
    id: "accountability",
    label: "Personal growth",
    description: "Accountability and personal growth.",
  },
];

export function getTheme(id: ThemeId): Theme {
  const theme = themes.find((t) => t.id === id);
  if (!theme) throw new Error(`Unknown theme: ${id}`);
  return theme;
}
