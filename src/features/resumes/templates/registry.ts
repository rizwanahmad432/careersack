import type { TemplateId } from "../types";

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  description: string;
  bestFor: string;
  thumbnailGradient: string;
  accentColor: string;
}

export const TEMPLATES: Record<TemplateId, TemplateMeta> = {
  classic: {
    id: "classic",
    name: "Classic",
    description: "Traditional serif-based resume layout. Time-tested format that ATS systems love.",
    bestFor: "Corporate, finance, law, consulting",
    thumbnailGradient: "from-slate-700 to-slate-900",
    accentColor: "#1e293b",
  },
  modern: {
    id: "modern",
    name: "Modern",
    description: "Clean sans-serif with subtle accent color. Two-column layout for senior roles.",
    bestFor: "Tech, marketing, product, design",
    thumbnailGradient: "from-blue-600 to-indigo-700",
    accentColor: "#2563eb",
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    description: "Maximum whitespace, single-column. Content-first approach with no visual noise.",
    bestFor: "Writers, researchers, academics",
    thumbnailGradient: "from-zinc-200 to-zinc-400",
    accentColor: "#71717a",
  },
  creative: {
    id: "creative",
    name: "Creative",
    description: "Color accents, modern typography, optional photo. Stand out for design-led roles.",
    bestFor: "Designers, artists, creative directors",
    thumbnailGradient: "from-fuchsia-500 via-pink-500 to-orange-500",
    accentColor: "#d946ef",
  },
  academic: {
    id: "academic",
    name: "Academic",
    description: "CV-style format with publications, research, and teaching emphasis.",
    bestFor: "Researchers, professors, PhD applicants",
    thumbnailGradient: "from-emerald-700 to-teal-900",
    accentColor: "#047857",
  },
};

export const TEMPLATE_LIST = Object.values(TEMPLATES);

export function getTemplate(id: TemplateId): TemplateMeta {
  return TEMPLATES[id];
}
