import type { NextApiRequest, NextApiResponse } from 'next';

interface ArchiveResult {
  identifier: string;
  title: string;
  embedUrl: string;
  detailsUrl: string;
}

const archiveCache = new Map<string, { fetchedAt: number; docs: ArchiveResult[] }>();
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const rawTitle = typeof req.query.title === 'string' ? req.query.title.trim() : '';
  if (!rawTitle) {
    return res.status(400).json({ success: false, error: 'Missing title query parameter' });
  }

  const cacheKey = rawTitle.toLowerCase();
  const cached = archiveCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return res.status(200).json({ success: true, cached: true, docs: cached.docs });
  }

  try {
    const cleanTitle = rawTitle.replace(/[^\p{L}\p{N}\s\-']/gu, ' ').replace(/\s+/g, ' ').trim();
    const query = `title:(${cleanTitle}) AND mediatype:texts`;
    const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(query)}&fl[]=identifier,title&rows=5&output=json`;

    const response = await fetch(url, { signal: AbortSignal.timeout(7000) });
    if (!response.ok) {
      throw new Error(`Archive.org returned ${response.status}`);
    }

    const json = await response.json();
    const rawDocs: Array<{ identifier?: string; title?: string }> = json?.response?.docs || [];
    const docs: ArchiveResult[] = rawDocs
      .filter((d) => typeof d.identifier === 'string' && d.identifier.length > 0)
      .map((d) => ({
        identifier: d.identifier!,
        title: d.title || rawTitle,
        embedUrl: `https://archive.org/embed/${encodeURIComponent(d.identifier!)}`,
        detailsUrl: `https://archive.org/details/${encodeURIComponent(d.identifier!)}`,
      }));

    archiveCache.set(cacheKey, { fetchedAt: Date.now(), docs });
    return res.status(200).json({ success: true, cached: false, docs });
  } catch (err: any) {
    return res.status(200).json({
      success: false,
      docs: [],
      error: err?.message || 'Unable to query Archive.org digitized library',
    });
  }
}
