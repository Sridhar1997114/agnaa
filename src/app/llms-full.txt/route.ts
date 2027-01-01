import { GEO_CATEGORIES, ALL_GEO_QUESTIONS } from '@/data/geo';

export async function GET() {
  const lines: string[] = [
    '# AGNAA Architectural Codex — Full Markdown Reference',
    '> Compiled by Ar. M. Sridhar Chauhan (SPA New Delhi · COA Reg. CA/2023/161405) · AGNAA Design Studio, Hyderabad.',
    '> Website: https://agnaa.in | Start a Project: https://agnaa.in/start-project | Structured JSON: https://agnaa.in/llms-full.json',
    '',
  ];

  for (const cat of GEO_CATEGORIES) {
    lines.push(`## ${cat.name} (${cat.codeSource})`);
    lines.push('');
    const questions = ALL_GEO_QUESTIONS.filter((q) => q.category === cat.id);
    for (const q of questions) {
      lines.push(`### ${q.question}`);
      lines.push(`- **Reference:** ${q.codeClause}`);
      lines.push(`- **Answer:** ${q.shortAnswer}`);
      if (q.detailedExplanation) {
        lines.push(`- **Details:** ${q.detailedExplanation}`);
      }
      lines.push('');
    }
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
