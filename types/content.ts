import type { Shape, UnitSystem } from "@/types/concrete";

export interface Faq {
  question: string;
  answer: string;
}

export interface WorkedExample {
  title: string;
  description: string;
  /** Inputs exactly as a user would type them into the calculator. */
  input: {
    unitSystem: UnitSystem;
    dimensions: Record<string, number>;
    quantity: number;
    wastePercent: number;
  };
  /** Hand arithmetic shown on the page. */
  lines: string[];
  /** Figures quoted in `lines`, checked against the calculator by unit tests. */
  expected: {
    cuFt: number;
    cuYd: number;
    cuFtWithWaste: number;
    bags80: number;
  };
}

export interface SourcedPoint {
  text: string;
  sourceId?: string;
}

export interface ProjectPage {
  slug: string;
  shape: Shape;
  /** Main search phrase this page targets. */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  breadcrumb: string;
  lead: string;
  about: string[];
  measurements: { name: string; how: string }[];
  formula: string;
  formulaNotes: string[];
  examples: WorkedExample[];
  considerations: SourcedPoint[];
  mistakes: string[];
  /** Shown in a highlighted box when the project may be structural. */
  professionalNote?: string;
  faqs: Faq[];
  related: string[];
}
