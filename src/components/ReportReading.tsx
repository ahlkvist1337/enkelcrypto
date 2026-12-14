import { Clock3, ListChecks } from 'lucide-react';
import DOMPurify from 'dompurify';
import { quickRead, readingMinutes } from '@/lib/reading';

export function ReadingTime({ content }: { content: string }) {
  return <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{readingMinutes(content)} min läsning</span>;
}

export function ReportQuickRead({ content }: { content: string }) {
  const points = quickRead(content);
  if (!points.length) return null;
  return <aside aria-label="Snabbkoll" className="rounded-xl border border-primary/20 bg-primary/5 p-5 md:p-6">
    <div className="mb-3 flex items-center gap-2 font-semibold text-foreground"><ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />Snabbkoll</div>
    <ul className="space-y-2.5 pl-5 list-disc marker:text-primary">{points.map(point => <li key={point} className="text-sm leading-6 text-foreground">{point}</li>)}</ul>
    <p className="mt-3 text-xs text-muted-foreground">Utvalda meningar ur rapporten. Läs hela sammanhanget nedan.</p>
  </aside>;
}

function inline(text: string) {
  return DOMPurify.sanitize(text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'), { ALLOWED_TAGS: ['strong', 'em', 'br'], ALLOWED_ATTR: [] });
}

export function ReportBody({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/).filter(block => block.trim());
  return <div className="mx-auto max-w-[70ch] space-y-6 text-base leading-8 text-foreground">
    {blocks.map((block, index) => {
      const lines = block.trim().split('\n');
      if (lines.every(line => /^\s*[-•*]\s+/.test(line))) {
        return <ul key={index} className="list-disc space-y-2 pl-6 marker:text-primary">{lines.map((line, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inline(line.replace(/^\s*[-•*]\s+/, '')) }} />)}</ul>;
      }
      const heading = block.trim().match(/^(?:#{1,6}\s+(.+)|\*\*([^\n]+)\*\*)$/);
      if (heading) return <h3 key={index} className="pt-2 text-xl font-semibold leading-snug text-foreground">{heading[1] || heading[2]}</h3>;
      return <p key={index} className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: inline(block) }} />;
    })}
  </div>;
}
