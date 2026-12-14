import DOMPurify from 'dompurify';
import { quickRead, readingMinutes } from '@/lib/reading';

export function ReadingTime({ content }: { content: string }) {
  return <span className="text-[13px] text-muted-foreground">{readingMinutes(content)} min läsning</span>;
}

export function ReportQuickRead({ content }: { content: string }) {
  const points = quickRead(content);
  if (!points.length) return null;
  return <aside aria-label="Snabbkoll" className="border-l-2 border-foreground pl-4">
    <p className="mb-2 text-[13px] font-semibold text-foreground">Snabbkoll</p>
    <ul className="space-y-1.5">{points.map(point => <li key={point} className="text-[15px] leading-6 text-foreground">{point}</li>)}</ul>
    <p className="mt-2 text-xs text-muted-foreground">Meningar ur rapporten nedan.</p>
  </aside>;
}

function inline(text: string) {
  return DOMPurify.sanitize(text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'), { ALLOWED_TAGS: ['strong', 'em', 'br'], ALLOWED_ATTR: [] });
}

export function ReportBody({ content }: { content: string }) {
  const blocks = content.split(/\n\s*\n/).filter(block => block.trim());
  return <div className="max-w-[68ch] space-y-4 text-base leading-[1.7] text-foreground">
    {blocks.map((block, index) => {
      const lines = block.trim().split('\n');
      if (lines.every(line => /^\s*[-•*]\s+/.test(line))) {
        return <ul key={index} className="list-disc space-y-2 pl-6 marker:text-muted-foreground">{lines.map((line, i) => <li key={i} dangerouslySetInnerHTML={{ __html: inline(line.replace(/^\s*[-•*]\s+/, '')) }} />)}</ul>;
      }
      const heading = block.trim().match(/^(?:#{1,6}\s+(.+)|\*\*([^\n]+)\*\*)$/);
      if (heading) return <h3 key={index} className="pt-3 text-lg font-semibold leading-snug text-foreground">{heading[1] || heading[2]}</h3>;
      return <p key={index} className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: inline(block) }} />;
    })}
  </div>;
}
