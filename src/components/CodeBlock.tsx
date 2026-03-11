'use client';

import { Highlight, themes } from 'prism-react-renderer';
import { CopyButton } from './CopyButton';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language = 'python', filename }: CodeBlockProps) {
  return (
    <div className="relative group rounded-xl overflow-hidden bg-[#011627] shadow-2xl">
      {filename && (
        <div className="flex items-center gap-2 px-4 py-2 bg-[#0d1f30] border-b border-slate-700">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="ml-2 text-sm text-slate-400 font-mono">{filename}</span>
        </div>
      )}
      <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <div className="relative">
            <pre className={`${className} !bg-[#011627] !p-4 !m-0 overflow-x-auto text-sm`} style={style}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })} className="table-row">
                  <span className="table-cell pr-4 text-slate-600 select-none text-right min-w-[2.5rem]">
                    {i + 1}
                  </span>
                  <span className="table-cell">
                    {line.map((token, key) => (
                      <span key={key} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
            <CopyButton text={code} />
          </div>
        )}
      </Highlight>
    </div>
  );
}
