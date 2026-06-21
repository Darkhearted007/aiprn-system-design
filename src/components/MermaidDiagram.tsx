import { useEffect, useRef, useState } from 'react';

interface MermaidDiagramProps {
  chart: string;
  title?: string;
}

export default function MermaidDiagram({ chart, title }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = await import('mermaid');
        mermaid.default.initialize({
          startOnLoad: false,
          theme: 'dark',
          securityLevel: 'loose',
          themeVariables: {
            primaryColor: '#1e293b',
            primaryTextColor: '#f8fafc',
            primaryBorderColor: '#475569',
            lineColor: '#64748b',
            secondaryColor: '#334155',
            tertiaryColor: '#0f172a',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '14px',
          },
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'basis',
          },
          sequence: {
            useMaxWidth: true,
          },
        });
        const { svg } = await mermaid.default.render('mermaid-' + Math.random().toString(36).slice(2), chart);
        if (!cancelled) setSvgContent(svg);
      } catch (e) {
        if (!cancelled) setError(String(e));
      }
    })();
    return () => { cancelled = true; };
  }, [chart]);

  return (
    <div className="glass-panel p-6">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <div ref={containerRef} className="overflow-x-auto">
        {error ? (
          <div className="text-red-400 text-sm">{error}</div>
        ) : svgContent ? (
          <div dangerouslySetInnerHTML={{ __html: svgContent }} />
        ) : (
          <div className="text-slate-400 text-sm">Loading diagram...</div>
        )}
      </div>
    </div>
  );
}
