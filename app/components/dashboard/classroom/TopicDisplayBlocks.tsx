'use client';
import React, { useState } from 'react';
import {
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketSquareIcon,
  TableCellsIcon,
  BookOpenIcon,
  PhotoIcon,
  VideoCameraIcon,
  ClipboardDocumentIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import type {
  TopicContentDisplayBlock,
  TopicHeaderTiming,
  TopicImageTiming,
} from '@/app/utils/programs/topicsApi';

interface SectionFrameProps {
  isDark: boolean;
  isActive: boolean;
  startSecond: number;
  endSecond: number;
  accent: 'emerald' | 'sky' | 'violet' | 'amber' | 'rose';
  badgeLabel: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  sectionRef?: (el: HTMLDivElement | null) => void;
}

const ACCENT_STYLES = {
  emerald: {
    ring: 'border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg shadow-emerald-500/10',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    icon: 'text-emerald-400',
  },
  sky: {
    ring: 'border-sky-500 ring-2 ring-sky-500/30 shadow-lg shadow-sky-500/10',
    badge: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    icon: 'text-sky-400',
  },
  violet: {
    ring: 'border-violet-500 ring-2 ring-violet-500/30 shadow-lg shadow-violet-500/10',
    badge: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    icon: 'text-violet-400',
  },
  amber: {
    ring: 'border-amber-500 ring-2 ring-amber-500/30 shadow-lg shadow-amber-500/10',
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    icon: 'text-amber-400',
  },
  rose: {
    ring: 'border-rose-500 ring-2 ring-rose-500/30 shadow-lg shadow-rose-500/10',
    badge: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    icon: 'text-rose-400',
  },
};

function formatSecondsWindow(start: number, end: number): string {
  return `${Math.max(0, Math.round(start))}s – ${Math.max(0, Math.round(end))}s`;
}

const SectionFrame: React.FC<SectionFrameProps> = ({
  isDark,
  isActive,
  startSecond,
  endSecond,
  accent,
  badgeLabel,
  icon,
  children,
  sectionRef,
}) => {
  const palette = ACCENT_STYLES[accent];

  return (
    <div
      ref={sectionRef}
      className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 space-y-4 ${
        isActive
          ? `${palette.ring} ${isDark ? 'bg-zinc-900/90' : 'bg-white'}`
          : isDark
            ? 'bg-zinc-900/55 border-zinc-800 opacity-90'
            : 'bg-white border-zinc-200 opacity-95 shadow-sm'
      }`}
    >
      <div
        className={`flex items-center justify-between gap-2 pb-3 border-b ${
          isDark ? 'border-zinc-800' : 'border-zinc-200'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className={palette.icon}>{icon}</span>
          <span
            className={`text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded-md border ${palette.badge}`}
          >
            {badgeLabel}
          </span>
        </div>
        <span className="text-[11px] font-mono text-zinc-400 shrink-0">
          {/* {formatSecondsWindow(startSecond, endSecond)} */}
        </span>
      </div>
      {children}
    </div>
  );
};

export const TopicHeaderSection: React.FC<{
  headerTiming: TopicHeaderTiming;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ headerTiming, isDark, isActive, sectionRef }) => (
  <SectionFrame
    isDark={isDark}
    isActive={isActive}
    startSecond={headerTiming.startSecond}
    endSecond={headerTiming.endSecond}
    accent="emerald"
    badgeLabel="Topic Opening"
    icon={<BookOpenIcon className="w-5 h-5" />}
    sectionRef={sectionRef}
  >
    <div className="space-y-2">
      <h2 className="text-lg sm:text-xl font-black tracking-tight">
        {headerTiming.title}
      </h2>
      <p
        className={`text-xs sm:text-sm leading-relaxed ${
          isDark ? 'text-zinc-300' : 'text-zinc-700'
        }`}
      >
        {headerTiming.description}
      </p>
    </div>
  </SectionFrame>
);

export const TopicMediaSection: React.FC<{
  imageUrl?: string | null;
  videoUrl?: string | null;
  imageTiming: TopicImageTiming | null;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ imageUrl, videoUrl, imageTiming, isDark, isActive, sectionRef }) => {
  if (!imageUrl && !videoUrl) return null;

  const startSec = imageTiming?.startSecond ?? 0;
  const endSec = imageTiming?.endSecond ?? 0;
  const caption = imageTiming?.caption || imageTiming?.prompt || 'Visual Illustration';

  return (
    <SectionFrame
      isDark={isDark}
      isActive={isActive}
      startSecond={startSec}
      endSecond={endSec}
      accent="sky"
      badgeLabel={videoUrl ? 'Video Visual' : 'Visual Aid'}
      icon={
        videoUrl ? (
          <VideoCameraIcon className="w-5 h-5" />
        ) : (
          <PhotoIcon className="w-5 h-5" />
        )
      }
      sectionRef={sectionRef}
    >
      {videoUrl ? (
        <video
          src={videoUrl}
          controls
          className="w-full max-h-96 rounded-xl border border-zinc-700 bg-black object-contain"
        />
      ) : (
        imageUrl && (
          <figure className="space-y-2.5">
            <div className="overflow-hidden rounded-xl border border-zinc-700/80 bg-zinc-950 flex items-center justify-center">
              <img
                src={imageUrl}
                alt={caption}
                className="w-full max-h-96 object-contain"
              />
            </div>
            <figcaption
              className={`text-xs italic ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {caption}
            </figcaption>
          </figure>
        )
      )}
    </SectionFrame>
  );
};

export const TextBlockView: React.FC<{
  block: Extract<TopicContentDisplayBlock, { display: 'TEXT' }>;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ block, isDark, isActive, sectionRef }) => (
  <SectionFrame
    isDark={isDark}
    isActive={isActive}
    startSecond={block.startSecond}
    endSecond={block.endSecond}
    accent="sky"
    badgeLabel="Text Explanation"
    icon={<ChatBubbleLeftRightIcon className="w-5 h-5" />}
    sectionRef={sectionRef}
  >
    <div className="space-y-2">
      {block.TEXT.title && (
        <h3 className="text-sm sm:text-base font-bold text-sky-400">
          {block.TEXT.title}
        </h3>
      )}
      {block.TEXT.subtitle && (
        <p className="text-xs font-semibold text-zinc-400">
          {block.TEXT.subtitle}
        </p>
      )}
      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
        {block.TEXT.description}
      </p>
    </div>
  </SectionFrame>
);

export const DocumentBlockView: React.FC<{
  block: Extract<TopicContentDisplayBlock, { display: 'DOCUMENT' }>;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ block, isDark, isActive, sectionRef }) => {
  const doc = block.DOCUMENT;
  return (
    <SectionFrame
      isDark={isDark}
      isActive={isActive}
      startSecond={block.startSecond}
      endSecond={block.endSecond}
      accent="emerald"
      badgeLabel="Formal Document"
      icon={<DocumentTextIcon className="w-5 h-5" />}
      sectionRef={sectionRef}
    >
      <article
        className={`rounded-xl border p-4 sm:p-6 space-y-4 ${
          isDark
            ? 'bg-zinc-950/90 border-emerald-700/40'
            : 'bg-emerald-50/30 border-emerald-200'
        }`}
      >
        {doc.header && (
          <div className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 border-b border-emerald-500/20 pb-2">
            {doc.header}
          </div>
        )}

        <div className="space-y-1">
          {doc.title && (
            <h4 className="text-base sm:text-lg font-serif font-bold">
              {doc.title}
            </h4>
          )}
          {doc.subtitle && (
            <p className="text-xs font-semibold text-sky-400">{doc.subtitle}</p>
          )}
          {/* {doc.underline && (
            <p className="text-xs underline decoration-emerald-500 underline-offset-4 text-zinc-400">
              {doc.underline}
            </p>
          )} */}
        </div>

        {doc.description && (
          <p className="text-xs sm:text-sm leading-relaxed">{doc.description}</p>
        )}

          {doc.underline && (
            <p className="text-xs underline decoration-emerald-500 underline-offset-4 text-zinc-400">
              {doc.underline}
            </p>
          )}

        {doc.text && (
          <p className="text-xs sm:text-sm font-serif leading-relaxed whitespace-pre-line">
            {doc.text}
          </p>
        )}

        {doc.ul && doc.ul.length > 0 && (
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm marker:text-emerald-400">
            {doc.ul.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {doc.ol && doc.ol.length > 0 && (
          <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm marker:text-sky-400 marker:font-bold">
            {doc.ol.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        )}

        {doc.footer && (
          <div className="pt-3 border-t border-zinc-800 text-[11px] font-bold">
            {doc.footer}
          </div>
        )}
      </article>
    </SectionFrame>
  );
};

export const MarkdownBlockView: React.FC<{
  block: Extract<TopicContentDisplayBlock, { display: 'MARKDOWN' }>;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ block, isDark, isActive, sectionRef }) => (
  <SectionFrame
    isDark={isDark}
    isActive={isActive}
    startSecond={block.startSecond}
    endSecond={block.endSecond}
    accent="violet"
    badgeLabel="Structured Notes"
    icon={<DocumentTextIcon className="w-5 h-5" />}
    sectionRef={sectionRef}
  >
    <div className="space-y-3">
      {block.MARKDOWN.title && (
        <h4 className="text-sm sm:text-base font-bold text-violet-400">
          {block.MARKDOWN.title}
        </h4>
      )}
      {block.MARKDOWN.description && (
        <p className="text-xs text-zinc-400">{block.MARKDOWN.description}</p>
      )}
      <pre
        className={`p-4 rounded-xl border text-xs sm:text-sm whitespace-pre-wrap leading-relaxed font-sans ${
          isDark
            ? 'bg-zinc-950 border-violet-500/30 text-zinc-200'
            : 'bg-violet-50/40 border-violet-200 text-zinc-800'
        }`}
      >
        {block.MARKDOWN.markdown}
      </pre>
    </div>
  </SectionFrame>
);

export const CodeBlockView: React.FC<{
  block: Extract<TopicContentDisplayBlock, { display: 'CODE' }>;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ block, isDark, isActive, sectionRef }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(block.CODE.coding);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SectionFrame
      isDark={isDark}
      isActive={isActive}
      startSecond={block.startSecond}
      endSecond={block.endSecond}
      accent="amber"
      badgeLabel={`Code Editor • ${block.CODE.language}`}
      icon={<CodeBracketSquareIcon className="w-5 h-5" />}
      sectionRef={sectionRef}
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            {block.CODE.title && (
              <h4 className="text-xs sm:text-sm font-bold text-amber-400">
                {block.CODE.title}
              </h4>
            )}
            {block.CODE.description && (
              <p className="text-xs text-zinc-400">{block.CODE.description}</p>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-[11px] font-mono flex items-center gap-1 shrink-0"
          >
            {copied ? (
              <>
                <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <ClipboardDocumentIcon className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-[#0d1117] overflow-hidden">
          <div className="px-3 py-1.5 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-[10px] font-mono text-zinc-400">
            <span>{block.CODE.language || 'code'}</span>
            <span>READ-ONLY EDITOR</span>
          </div>
          <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-amber-100">
            <code>{block.CODE.coding}</code>
          </pre>
        </div>
      </div>
    </SectionFrame>
  );
};

export const TableBlockView: React.FC<{
  block: Extract<TopicContentDisplayBlock, { display: 'TABLE' }>;
  isDark: boolean;
  isActive: boolean;
  sectionRef?: (el: HTMLDivElement | null) => void;
}> = ({ block, isDark, isActive, sectionRef }) => (
  <SectionFrame
    isDark={isDark}
    isActive={isActive}
    startSecond={block.startSecond}
    endSecond={block.endSecond}
    accent="rose"
    badgeLabel="Data Table"
    icon={<TableCellsIcon className="w-5 h-5" />}
    sectionRef={sectionRef}
  >
    <div className="space-y-3">
      {(block.TABLE.title || block.TABLE.description) && (
        <div className="space-y-0.5">
          {block.TABLE.title && (
            <h4 className="text-xs sm:text-sm font-bold text-rose-400">
              {block.TABLE.title}
            </h4>
          )}
          {block.TABLE.description && (
            <p className="text-xs text-zinc-400">{block.TABLE.description}</p>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full text-left text-xs">
          <thead
            className={
              isDark
                ? 'bg-zinc-900 text-rose-300 border-b border-zinc-800'
                : 'bg-rose-50 text-rose-900 border-b border-rose-200'
            }
          >
            <tr>
              {block.TABLE.headers.map((header, idx) => (
                <th key={idx} className="py-2.5 px-3 font-bold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody
            className={`divide-y ${
              isDark ? 'divide-zinc-800/80' : 'divide-zinc-200'
            }`}
          >
            {block.TABLE.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={
                  isDark ? 'hover:bg-zinc-900/50' : 'hover:bg-zinc-50'
                }
              >
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="py-2.5 px-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </SectionFrame>
);