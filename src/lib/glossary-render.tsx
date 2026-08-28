import type { ReactNode } from "react";
import { GlossaryTerm } from "@/components/GlossaryTerm";

type ConceptLite = { key: string; term: string; definition: string };

/**
 * Recebe um texto e envolve a primeira ocorrência de cada termo do glossário
 * com um tooltip explicativo (GlossaryTerm).
 */
export function renderWithGlossary(
  text: string,
  concepts: ConceptLite[],
): ReactNode[] {
  const lower = text.toLowerCase();
  const found: { start: number; end: number; concept: ConceptLite }[] = [];

  for (const c of concepts) {
    const forms = [c.term, `${c.term}s`, `${c.term}es`];
    for (const f of forms) {
      const i = lower.indexOf(f.toLowerCase());
      if (i !== -1) {
        found.push({ start: i, end: i + f.length, concept: c });
        break;
      }
    }
  }
  if (found.length === 0) return [text];

  found.sort((a, b) => a.start - b.start);
  const out: ReactNode[] = [];
  let pos = 0;
  for (const m of found) {
    if (m.start < pos) continue;
    out.push(text.slice(pos, m.start));
    out.push(
      <GlossaryTerm
        key={`${m.concept.key}-${m.start}`}
        term={m.concept.term}
        definition={m.concept.definition}
      >
        {text.slice(m.start, m.end)}
      </GlossaryTerm>,
    );
    pos = m.end;
  }
  out.push(text.slice(pos));
  return out;
}
