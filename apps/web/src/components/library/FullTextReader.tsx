import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import {
  FULLTEXT_MANIFEST_URL,
  FullTextChunk,
  FullTextManifest,
  FullTextManifestBook,
  FullTextToc,
  FullTextTocChapter,
  getFullTextBook,
} from '../../lib/fulltext-manifest';

/**
 * FullTextReader — lazy full-text (Mukammal / Juzwi Matn) reader.
 *
 * Nothing is fetched until this component mounts (i.e. the reader taps
 * "Matn parhein"): manifest.json first, then the book's toc.json, then
 * only the opened chapter's chunk (next chapter prefetched). In-book
 * search fetches any remaining chunks on demand. See
 * docs/FULL_TEXT_PLAN_2026-12-29.md §4 and lib/fulltext-manifest.ts
 * for the data contract.
 *
 * Honesty rules: coverage/source/edition/rights are shown from the
 * manifest; if the manifest cannot be loaded the reader says so and
 * falls back to the static registry values; a toc/chunk whose workId
 * does not match the opened book is refused (wrong-book guard).
 */

interface FullTextReaderProps {
  workId: string;
  title?: string;
  onClose?: () => void;
  // When provided (reader modal), the inner A−/A+ buttons share the
  // modal header's font-size state and indicator exactly.
  fontSize?: number;
  setFontSize?: React.Dispatch<React.SetStateAction<number>>;
}

interface ReadingPosition {
  chapterId: string;
  segmentId?: string;
  updatedAt: string;
}

interface SearchResult {
  chapterId: string;
  chapterTitle: string;
  segmentId: string;
  page?: number | string;
  snippet: string;
}

const FONT_KEY = 'amal-fulltext-fontsize';
const bookmarkKey = (workId: string) => `amal-fulltext-bookmark:${workId}`;
const lastReadKey = (workId: string) => `amal-fulltext-lastread:${workId}`;

function readPosition(key: string): ReadingPosition | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.chapterId === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function writePosition(key: string, pos: ReadingPosition | null) {
  try {
    if (pos) window.localStorage.setItem(key, JSON.stringify(pos));
    else window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable (private mode etc.) — reading still works.
  }
}

/** Resolve a toc/chunk reference against the file that named it. */
function resolveUrl(ref: string, baseUrl: string): string {
  if (/^https?:\/\//i.test(ref) || ref.startsWith('/')) return ref;
  const dir = baseUrl.slice(0, baseUrl.lastIndexOf('/') + 1);
  return dir + ref.replace(/^\.\//, '');
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${url} — HTTP ${res.status}`);
  return (await res.json()) as T;
}

const btnStyle: React.CSSProperties = {
  padding: '6px 12px',
  borderRadius: 8,
  border: '1px solid #CBD5E1',
  backgroundColor: '#FFFFFF',
  color: '#0F172A',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

export function FullTextReader({ workId, title, onClose, fontSize: controlledFontSize, setFontSize: controlledSetFontSize }: FullTextReaderProps) {
  const { t } = useLanguage();
  const staticBook = getFullTextBook(workId);

  const [status, setStatus] = useState<'loading' | 'error' | 'ready'>('loading');
  const [errorText, setErrorText] = useState('');
  const [manifestBook, setManifestBook] = useState<FullTextManifestBook | null>(null);
  const [manifestWarning, setManifestWarning] = useState(false);
  const [toc, setToc] = useState<FullTextToc | null>(null);
  const [tocUrl, setTocUrl] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const [chapterLoading, setChapterLoading] = useState(false);
  const [chapterError, setChapterError] = useState('');
  const [highlightSegmentId, setHighlightSegmentId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [, setCacheVersion] = useState(0);

  const [localFontSize, setLocalFontSize] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(FONT_KEY));
      return saved >= 14 && saved <= 32 ? saved : 17;
    } catch {
      return 17;
    }
  });
  const fontSize = controlledFontSize ?? localFontSize;
  const setFontSize = controlledSetFontSize ?? setLocalFontSize;
  const [bookmark, setBookmark] = useState<ReadingPosition | null>(null);
  const [query, setQuery] = useState('');
  const [searchState, setSearchState] = useState<
    'idle' | 'searching' | 'done' | 'error'
  >('idle');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchCapped, setSearchCapped] = useState(false);

  const chunkCache = useRef(new Map<string, FullTextChunk>());
  const pendingScrollSegment = useRef<string | null>(null);

  const loadChunk = useCallback(
    async (
      chapter: FullTextTocChapter,
      baseTocUrl: string,
      signal?: AbortSignal
    ): Promise<FullTextChunk> => {
      const cached = chunkCache.current.get(chapter.id);
      if (cached) return cached;
      const raw = await fetchJson<any>(
        resolveUrl(chapter.chunk, baseTocUrl),
        signal
      );
      // Chunk files may bundle several chapters ({chapters:[{id,segments}]})
      // or hold one chapter ({chapterId,segments}); normalise to one chapter.
      const chunk: FullTextChunk | null =
        raw && Array.isArray(raw.chapters)
          ? (() => {
              const found = raw.chapters.find((c: any) => c.id === chapter.id);
              return found
                ? { workId: raw.workId, chapterId: found.id, segments: found.segments }
                : null;
            })()
          : raw;
      if (!chunk || chunk.workId !== workId || !Array.isArray(chunk.segments)) {
        throw new Error(
          `Chunk workId mismatch for chapter ${chapter.id} (expected ${workId})`
        );
      }
      chunkCache.current.set(chapter.id, chunk);
      setCacheVersion((v) => v + 1);
      return chunk;
    },
    [workId]
  );

  const openChapter = useCallback(
    async (
      chapter: FullTextTocChapter,
      baseTocUrl: string,
      chapters: FullTextTocChapter[],
      scrollSegmentId?: string
    ) => {
      setActiveChapterId(chapter.id);
      setChapterError('');
      pendingScrollSegment.current = scrollSegmentId ?? null;
      writePosition(lastReadKey(workId), {
        chapterId: chapter.id,
        segmentId: scrollSegmentId,
        updatedAt: new Date().toISOString(),
      });
      if (!chunkCache.current.has(chapter.id)) setChapterLoading(true);
      try {
        await loadChunk(chapter, baseTocUrl);
        // Prefetch the next chapter so "Agla bab" feels instant.
        const idx = chapters.findIndex((c) => c.id === chapter.id);
        const next = chapters[idx + 1];
        if (next && !chunkCache.current.has(next.id)) {
          loadChunk(next, baseTocUrl).catch(() => undefined);
        }
      } catch (err) {
        setChapterError(err instanceof Error ? err.message : String(err));
      } finally {
        setChapterLoading(false);
      }
    },
    [loadChunk, workId]
  );

  // Initial lazy load: manifest -> toc -> resume/first chapter.
  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    (async () => {
      setStatus('loading');
      setErrorText('');
      setManifestWarning(false);
      chunkCache.current.clear();
      setBookmark(readPosition(bookmarkKey(workId)));

      let resolvedTocUrl = staticBook?.tocUrl ?? '';
      try {
        const manifest = await fetchJson<FullTextManifest>(
          FULLTEXT_MANIFEST_URL,
          controller.signal
        );
        const entry = manifest?.books?.find((b) => b.workId === workId);
        if (entry) {
          if (!cancelled) setManifestBook(entry);
          if (entry.tocUrl) {
            resolvedTocUrl = resolveUrl(entry.tocUrl, FULLTEXT_MANIFEST_URL);
          }
        } else if (!cancelled) {
          // Manifest loaded but this book is not in it: say so, and
          // still try the static toc rather than dead-ending the reader.
          setManifestWarning(true);
        }
      } catch {
        if (!cancelled) setManifestWarning(true);
      }

      if (!resolvedTocUrl) {
        if (!cancelled) {
          setStatus('error');
          setErrorText(
            t(
              'This book has no full-text data registered yet.',
              'اس کتاب کا مکمل متن ابھی درج نہیں ہے۔',
              'لم يُسجَّل نص كامل لهذا الكتاب بعد.',
              'Is kitab ka mukammal matn abhi darj nahi hai.'
            )
          );
        }
        return;
      }

      try {
        const tocData = await fetchJson<FullTextToc>(
          resolvedTocUrl,
          controller.signal
        );
        if (
          !tocData ||
          tocData.workId !== workId ||
          !Array.isArray(tocData.chapters) ||
          tocData.chapters.length === 0
        ) {
          throw new Error(
            `toc workId mismatch or empty chapters (expected ${workId})`
          );
        }
        if (cancelled) return;
        setToc(tocData);
        setTocUrl(resolvedTocUrl);
        setStatus('ready');
        const lastRead = readPosition(lastReadKey(workId));
        const resume =
          tocData.chapters.find((c) => c.id === lastRead?.chapterId) ??
          tocData.chapters[0]!;
        await openChapter(
          resume,
          resolvedTocUrl,
          tocData.chapters,
          lastRead?.segmentId
        );
      } catch (err) {
        if (cancelled || controller.signal.aborted) return;
        setStatus('error');
        setErrorText(err instanceof Error ? err.message : String(err));
      }
    })();
    return () => {
      cancelled = true;
      controller.abort();
    };
    // t/staticBook are stable enough for this load; reloadKey = retry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workId, reloadKey]);

  // Scroll to a resumed / search / bookmark segment once it renders.
  useEffect(() => {
    const segId = pendingScrollSegment.current;
    if (!segId || chapterLoading) return;
    const el = document.getElementById(`ft-seg-${segId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pendingScrollSegment.current = null;
    }
  }, [activeChapterId, chapterLoading, highlightSegmentId]);

  const changeFont = (delta: number) => {
    // Same 2px step and 14–32 range as the modal header A−/A+ buttons,
    // so inner and header controls move one shared state identically.
    setFontSize((prev) => {
      const next = Math.min(32, Math.max(14, prev + delta * 2));
      try {
        window.localStorage.setItem(FONT_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const runSearch = async () => {
    const needle = query.trim().toLowerCase();
    if (!needle || !toc) return;
    setSearchState('searching');
    setSearchResults([]);
    setSearchCapped(false);
    try {
      const results: SearchResult[] = [];
      let capped = false;
      for (const chapter of toc.chapters) {
        const chunk = await loadChunk(chapter, tocUrl);
        for (const segment of chunk.segments) {
          const hay = segment.text.toLowerCase();
          const at = hay.indexOf(needle);
          if (at === -1) continue;
          const start = Math.max(0, at - 60);
          const end = Math.min(segment.text.length, at + needle.length + 60);
          results.push({
            chapterId: chapter.id,
            chapterTitle: chapter.title,
            segmentId: segment.id,
            page: segment.page,
            snippet:
              (start > 0 ? '…' : '') +
              segment.text.slice(start, end) +
              (end < segment.text.length ? '…' : ''),
          });
          if (results.length >= 100) {
            capped = true;
            break;
          }
        }
        if (capped) break;
      }
      setSearchResults(results);
      setSearchCapped(capped);
      setSearchState('done');
    } catch {
      setSearchState('error');
    }
  };

  const goToPosition = (pos: ReadingPosition) => {
    if (!toc) return;
    const chapter = toc.chapters.find((c) => c.id === pos.chapterId);
    if (!chapter) return;
    setHighlightSegmentId(pos.segmentId ?? null);
    openChapter(chapter, tocUrl, toc.chapters, pos.segmentId);
  };

  const activeChapter = toc?.chapters.find((c) => c.id === activeChapterId);
  const activeChunk = activeChapterId
    ? chunkCache.current.get(activeChapterId)
    : undefined;
  const coveragePct = manifestBook?.coveragePct ?? staticBook?.coveragePct;
  const badgeLabel =
    (manifestBook?.badge ?? staticBook?.badge) === 'MUKAMMAL_MATN'
      ? t('Mukammal Matn', 'مکمل متن', 'النص الكامل', 'Mukammal Matn')
      : t(
          'Juzwi Matn (Volume 1 complete)',
          'جزوی متن (جلد ۱ مکمل)',
          'نص جزئي (المجلد الأول كامل)',
          'Juzwi Matn (Jild 1 mukammal)'
        );

  return (
    <section
      aria-label={t('Full text reader', 'مکمل متن', 'قارئ النص الكامل', 'Mukammal matn reader')}
      style={{
        border: '1px solid #A7F3D0',
        borderRadius: 14,
        padding: 18,
        backgroundColor: '#F0FDF9',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <strong style={{ fontSize: 16, color: '#1B4332' }}>
          {badgeLabel}
          {title ? ` — ${title}` : toc?.title ? ` — ${toc.title}` : ''}
        </strong>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button type="button" style={btnStyle} onClick={() => changeFont(-1)} aria-label="Font chota">
            A−
          </button>
          <span style={{ fontSize: 12, color: '#475569' }}>{fontSize}px</span>
          <button type="button" style={btnStyle} onClick={() => changeFont(1)} aria-label="Font bara">
            A+
          </button>
          {bookmark && (
            <button type="button" style={btnStyle} onClick={() => goToPosition(bookmark)}>
              🔖 {t('Bookmark', 'بک مارک', 'علامة', 'Bookmark')}
            </button>
          )}
          {onClose && (
            <button type="button" style={btnStyle} onClick={onClose}>
              {t('Close', 'بند کریں', 'إغلاق', 'Band karein')}
            </button>
          )}
        </div>
      </div>

      {/* Coverage / source / rights — exactly as recorded, never inflated */}
      <div style={{ fontSize: 12.5, color: '#334155', lineHeight: 1.6 }}>
        {coveragePct !== undefined && (
          <span>
            {t('Coverage', 'کوریج', 'التغطية', 'Coverage')}: {coveragePct}%
            {staticBook?.coverageLabel ? ` (${staticBook.coverageLabel})` : ''}
            {manifestBook
              ? ` · ${manifestBook.segments ?? '—'} ${t('segments', 'حصے', 'مقاطع', 'segments')} · ${(manifestBook.words ?? 0).toLocaleString()} ${t('words', 'الفاظ', 'كلمة', 'alfaaz')}`
              : ''}
            {' · '}
          </span>
        )}
        {manifestBook ? (
          <span>
            {t('Source', 'ماخذ', 'المصدر', 'Makhaz')}: {manifestBook.sourceFile} ·{' '}
            {t('Edition', 'نسخہ', 'الطبعة', 'Nuskha')}: {manifestBook.edition} ·{' '}
            {t('Rights', 'حقوق', 'الحقوق', 'Huqooq')}: {manifestBook.rights}
          </span>
        ) : manifestWarning && status === 'ready' ? (
          <span>
            {t(
              'Manifest could not be loaded, so source/edition/rights details are unavailable right now; coverage above is from the app registry.',
              'مینفیسٹ لوڈ نہیں ہو سکا، اس لیے ماخذ/نسخہ/حقوق کی تفصیل فی الحال دستیاب نہیں؛ اوپر کی کوریج ایپ رجسٹری سے ہے۔',
              'تعذّر تحميل البيان، فتفاصيل المصدر والطبعة والحقوق غير متاحة الآن؛ والتغطية أعلاه من سجل التطبيق.',
              'Manifest load nahi ho saka, is liye makhaz/nuskha/huqooq ki tafseel filhaal dastiyab nahi; ooper ki coverage app registry se hai.'
            )}
          </span>
        ) : null}
      </div>

      {status === 'loading' && (
        <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>
          {t(
            'Loading full text…',
            'مکمل متن لوڈ ہو رہا ہے…',
            'جارٍ تحميل النص الكامل…',
            'Mukammal matn load ho raha hai…'
          )}
        </p>
      )}

      {status === 'error' && (
        <div style={{ fontSize: 14, color: '#991B1B', lineHeight: 1.6 }}>
          <p style={{ margin: '0 0 8px' }}>
            {t(
              'The full text could not be loaded. It may not be placed on the server yet, or the connection failed.',
              'مکمل متن لوڈ نہیں ہو سکا۔ ممکن ہے یہ ابھی سرور پر موجود نہ ہو یا کنکشن ناکام ہوا ہو۔',
              'تعذّر تحميل النص الكامل. ربما لم يُوضع على الخادم بعد أو فشل الاتصال.',
              'Mukammal matn load nahi ho saka. Mumkin hai ye abhi server par maujood na ho ya connection fail hua ho.'
            )}{' '}
            <span style={{ color: '#7F1D1D' }}>({errorText})</span>
          </p>
          <button type="button" style={btnStyle} onClick={() => setReloadKey((k) => k + 1)}>
            {t('Try again', 'دوبارہ کوشش کریں', 'حاول مجدداً', 'Dobara koshish karein')}
          </button>
        </div>
      )}

      {status === 'ready' && toc && (
        <>
          {/* In-book search: loads remaining chunks on demand */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') runSearch();
              }}
              placeholder={t(
                'Search in this book…',
                'اس کتاب میں تلاش کریں…',
                'ابحث في هذا الكتاب…',
                'Is kitab mein talash karein…'
              )}
              style={{
                flex: '1 1 220px',
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid #CBD5E1',
                fontSize: 14,
              }}
            />
            <button
              type="button"
              style={{ ...btnStyle, backgroundColor: '#1B4332', color: '#FFFFFF', border: 'none' }}
              onClick={runSearch}
              disabled={searchState === 'searching'}
            >
              {searchState === 'searching'
                ? t('Searching…', 'تلاش جاری…', 'جارٍ البحث…', 'Talash jaari…')
                : t('Search', 'تلاش', 'بحث', 'Talash')}
            </button>
          </div>

          {searchState === 'error' && (
            <p style={{ margin: 0, fontSize: 13, color: '#991B1B' }}>
              {t(
                'Search could not load every chapter; please try again.',
                'تلاش کے لیے تمام ابواب لوڈ نہیں ہو سکے؛ دوبارہ کوشش کریں۔',
                'تعذّر تحميل كل الفصول للبحث؛ حاول مجدداً.',
                'Talash ke liye tamam abwaab load nahi ho sake; dobara koshish karein.'
              )}
            </p>
          )}
          {searchState === 'done' && (
            <div style={{ fontSize: 13.5, color: '#334155' }}>
              <p style={{ margin: '0 0 6px' }}>
                {searchResults.length}{' '}
                {t('result(s)', 'نتائج', 'نتيجة', 'nataij')}
                {searchCapped
                  ? t(
                      ' (showing first 100 — refine your search)',
                      ' (پہلے ۱۰۰ دکھائے جا رہے ہیں — تلاش مزید مخصوص کریں)',
                      ' (عرض أول ١٠٠ — دقّق البحث)',
                      ' (pehle 100 dikhaye ja rahe hain — talash mazeed makhsoos karein)'
                    )
                  : ''}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 260, overflowY: 'auto' }}>
                {searchResults.map((r) => (
                  <button
                    key={`${r.chapterId}:${r.segmentId}`}
                    type="button"
                    onClick={() =>
                      goToPosition({ chapterId: r.chapterId, segmentId: r.segmentId, updatedAt: '' })
                    }
                    style={{ ...btnStyle, textAlign: 'left', fontWeight: 400, lineHeight: 1.5 }}
                  >
                    <strong>{r.chapterTitle}</strong>
                    {r.page !== undefined
                      ? ` · ${t('page', 'صفحہ', 'صفحة', 'safha')} ${r.page}`
                      : ''}
                    <br />
                    {r.snippet}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {/* Chapter tree */}
            <nav
              aria-label={t('Chapters', 'ابواب', 'الفصول', 'Abwaab')}
              style={{
                flex: '1 1 220px',
                maxWidth: 320,
                maxHeight: 520,
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              {toc.chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    setHighlightSegmentId(null);
                    openChapter(chapter, tocUrl, toc.chapters);
                  }}
                  style={{
                    ...btnStyle,
                    textAlign: 'left',
                    lineHeight: 1.45,
                    backgroundColor:
                      chapter.id === activeChapterId ? '#1B4332' : '#FFFFFF',
                    color: chapter.id === activeChapterId ? '#FFFFFF' : '#0F172A',
                  }}
                >
                  {chapter.title}
                  {chapter.pageStart !== undefined && (
                    <span style={{ opacity: 0.75, fontWeight: 400 }}>
                      {' '}
                      · {t('pp.', 'صفحات', 'ص', 'safha')}{' '}
                      {chapter.pageStart}
                      {chapter.pageEnd !== undefined &&
                      chapter.pageEnd !== chapter.pageStart
                        ? `–${chapter.pageEnd}`
                        : ''}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            {/* Segments */}
            <div style={{ flex: '3 1 320px', minWidth: 0 }}>
              {activeChapter && (
                <h4 style={{ margin: '0 0 10px', fontSize: 17, color: '#1B4332' }}>
                  {activeChapter.title}
                </h4>
              )}
              {chapterLoading && (
                <p style={{ margin: 0, color: '#475569', fontSize: 14 }}>
                  {t('Loading chapter…', 'باب لوڈ ہو رہا ہے…', 'جارٍ تحميل الفصل…', 'Bab load ho raha hai…')}
                </p>
              )}
              {chapterError && (
                <div style={{ fontSize: 14, color: '#991B1B' }}>
                  <p style={{ margin: '0 0 8px' }}>
                    {t(
                      'This chapter could not be loaded.',
                      'یہ باب لوڈ نہیں ہو سکا۔',
                      'تعذّر تحميل هذا الفصل.',
                      'Ye bab load nahi ho saka.'
                    )}{' '}
                    ({chapterError})
                  </p>
                  {activeChapter && (
                    <button
                      type="button"
                      style={btnStyle}
                      onClick={() => openChapter(activeChapter, tocUrl, toc.chapters)}
                    >
                      {t('Try again', 'دوبارہ کوشش کریں', 'حاول مجدداً', 'Dobara koshish karein')}
                    </button>
                  )}
                </div>
              )}
              {!chapterLoading &&
                !chapterError &&
                activeChunk?.segments.map((segment) => {
                  const isBookmarked =
                    bookmark?.chapterId === activeChapterId &&
                    bookmark?.segmentId === segment.id;
                  return (
                    <div
                      key={segment.id}
                      id={`ft-seg-${segment.id}`}
                      onClick={() => {
                        if (activeChapterId) {
                          writePosition(lastReadKey(workId), {
                            chapterId: activeChapterId,
                            segmentId: segment.id,
                            updatedAt: new Date().toISOString(),
                          });
                        }
                      }}
                      style={{
                        padding: '10px 12px',
                        marginBottom: 8,
                        borderRadius: 10,
                        backgroundColor:
                          segment.id === highlightSegmentId ? '#FEF3C7' : '#FFFFFF',
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: 11.5,
                          color: '#64748B',
                          marginBottom: 4,
                        }}
                      >
                        <span>
                          {segment.page !== undefined
                            ? `${t('Page', 'صفحہ', 'صفحة', 'Safha')} ${segment.page}`
                            : ''}
                        </span>
                        <button
                          type="button"
                          aria-label={t('Bookmark this place', 'یہاں بک مارک لگائیں', 'ضع علامة هنا', 'Yahan bookmark lagayein')}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!activeChapterId) return;
                            const next = isBookmarked
                              ? null
                              : {
                                  chapterId: activeChapterId,
                                  segmentId: segment.id,
                                  updatedAt: new Date().toISOString(),
                                };
                            setBookmark(next);
                            writePosition(bookmarkKey(workId), next);
                          }}
                          style={{
                            border: 'none',
                            background: 'none',
                            cursor: 'pointer',
                            fontSize: 14,
                            opacity: isBookmarked ? 1 : 0.35,
                          }}
                        >
                          🔖
                        </button>
                      </div>
                      <p
                        dir="auto"
                        style={{
                          margin: 0,
                          fontSize,
                          lineHeight: 1.85,
                          whiteSpace: 'pre-wrap',
                          color: '#0F172A',
                        }}
                      >
                        {segment.text}
                      </p>
                    </div>
                  );
                })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
