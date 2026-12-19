import { forwardRef, useEffect, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../../icons';
import { IconButton } from '../icon-button/IconButton';
import { cx } from '../../lib/cx';

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The code, as plain text. */
  code: string;
  /** Figma: Language. Shown in the header and used for keywords, e.g. "ts", "python", "bash", "json". */
  language?: string;
  /** Figma: File. */
  filename?: string;
  /** Figma: Line numbers. */
  showLineNumbers?: boolean;
  /** Figma: Collapsed. Longer code shows this many lines and a Show all row. 0 never collapses. */
  maxLines?: number;
  defaultExpanded?: boolean;
  /** Runs after the code is copied. */
  onCopy?: () => void;
}

const LANGUAGE_NAMES: Record<string, string> = { ts: 'TypeScript', tsx: 'TSX', js: 'JavaScript', jsx: 'JSX', py: 'Python', python: 'Python', bash: 'Bash', sh: 'Shell', json: 'JSON', sql: 'SQL', css: 'CSS', html: 'HTML' };

const KEYWORDS: Record<string, string[]> = {
  js: ['import', 'from', 'export', 'default', 'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'of', 'in', 'while', 'async', 'await', 'new', 'class', 'extends', 'type', 'interface', 'true', 'false', 'null', 'undefined', 'try', 'catch', 'throw'],
  py: ['def', 'return', 'import', 'from', 'as', 'if', 'elif', 'else', 'for', 'in', 'while', 'class', 'with', 'async', 'await', 'True', 'False', 'None', 'try', 'except', 'raise', 'lambda', 'not', 'and', 'or'],
  sh: ['if', 'then', 'else', 'fi', 'for', 'do', 'done', 'echo', 'export', 'cd', 'npm', 'npx', 'git'],
  json: ['true', 'false', 'null'],
  sql: ['select', 'from', 'where', 'and', 'or', 'join', 'on', 'group', 'by', 'order', 'limit', 'insert', 'into', 'values', 'update', 'set', 'as'],
};
const family = (lang = '') => {
  const l = lang.toLowerCase();
  if (['ts', 'tsx', 'js', 'jsx', 'typescript', 'javascript'].includes(l)) return 'js';
  if (['py', 'python'].includes(l)) return 'py';
  if (['bash', 'sh', 'shell', 'zsh'].includes(l)) return 'sh';
  if (l === 'json') return 'json';
  if (l === 'sql') return 'sql';
  return 'js';
};

/** Token kinds and the status text token each one uses. */
export const syntaxColors = {
  comment: 'text-text-tertiary',
  string: 'text-status-success-text',
  number: 'text-status-warning-text',
  keyword: 'text-status-violet-text',
  function: 'text-status-info-text',
} as const;
type Kind = keyof typeof syntaxColors;

/** Splits one line into coloured tokens. Small on purpose: it colours common tokens, it is not a parser. */
export function highlightLine(line: string, language?: string): ReactNode[] {
  const fam = family(language);
  const kw = new Set(KEYWORDS[fam].map((k) => (fam === 'sql' ? k.toLowerCase() : k)));
  const comment = fam === 'py' || fam === 'sh' ? '#[^\\n]*' : fam === 'sql' ? '--[^\\n]*' : '\\/\\/[^\\n]*';
  const re = new RegExp(`(${comment})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)|(\\b\\d[\\d_.]*\\b)|([A-Za-z_$][\\w$]*)(?=\\s*\\()|([A-Za-z_$][\\w$]*)`, 'g');
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of line.matchAll(re)) {
    const at = m.index ?? 0;
    if (at > last) out.push(line.slice(last, at));
    let kind: Kind | undefined;
    if (m[1]) kind = 'comment';
    else if (m[2]) kind = 'string';
    else if (m[3]) kind = 'number';
    else if (m[4]) kind = kw.has(fam === 'sql' ? m[4].toLowerCase() : m[4]) ? 'keyword' : 'function';
    else if (m[5] && kw.has(fam === 'sql' ? m[5].toLowerCase() : m[5])) kind = 'keyword';
    out.push(kind ? <span key={i++} className={syntaxColors[kind]}>{m[0]}</span> : m[0]);
    last = at + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/** Figma: Code block. Code with its language, file name, copy button and line numbers. */
export const CodeBlock = forwardRef<HTMLDivElement, CodeBlockProps>(function CodeBlock(
  { code, language, filename, showLineNumbers = true, maxLines = 12, defaultExpanded = false, onCopy, className, ...rest },
  ref,
) {
  const lines = code.replace(/\n$/, '').split('\n');
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [copied, setCopied] = useState(false);
  const bodyId = useId();
  const canCollapse = maxLines > 0 && lines.length > maxLines;
  const shown = canCollapse && !expanded ? lines.slice(0, maxLines) : lines;
  const langName = language ? (LANGUAGE_NAMES[language.toLowerCase()] ?? language) : undefined;
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);
  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
    } finally {
      setCopied(true);
      onCopy?.();
    }
  };
  return (
    <div ref={ref} data-collapsed={canCollapse && !expanded} className={cx('flex flex-col overflow-hidden rounded-10 border border-border-default bg-surface-muted', className)} {...rest}>
      <div className="flex items-center justify-between gap-8 bg-surface-sheet py-4 pr-4 pl-12">
        <span className="flex min-w-0 items-center gap-8">
          {langName && <span className="type-caption-12-medium text-text-secondary">{langName}</span>}
          {filename && <span className="truncate type-caption-12-regular text-text-tertiary">{filename}</span>}
        </span>
        <IconButton icon={copied ? 'check' : 'copy'} label={copied ? 'Copied' : 'Copy code'} variant="ghost" size="xs" onClick={copy} />
        <span role="status" className="sr-only">
          {copied ? 'Copied' : ''}
        </span>
      </div>
      <div id={bodyId} className="flex gap-16 overflow-x-auto py-12 pr-16 pl-12" tabIndex={0} role="region" aria-label={filename ?? (langName ? `${langName} code` : 'Code')}>
        {showLineNumbers && (
          <span aria-hidden="true" className="flex shrink-0 select-none flex-col text-right type-mono-12 text-text-tertiary">
            {shown.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </span>
        )}
        <pre className="m-0 type-mono-12 text-text-primary">
          <code>
            {shown.map((l, i) => (
              <span key={i} className="block">
                {l ? highlightLine(l, language) : ' '}
              </span>
            ))}
          </code>
        </pre>
      </div>
      {canCollapse && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((x) => !x)}
          className="flex items-center justify-center gap-6 bg-surface-sheet px-12 py-8 type-caption-12-medium text-text-secondary outline-none hover:bg-surface-hover focus-visible:shadow-focus-default"
        >
          {expanded ? 'Show less' : `Show all ${lines.length} lines`}
          <Icon name={expanded ? 'chevron-up' : 'chevron-down'} size={16} className="text-icon-tertiary" />
        </button>
      )}
    </div>
  );
});
