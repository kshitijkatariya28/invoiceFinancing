'use client';

import { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import { DisputeService } from '@/services/dispute.service';
import { DisputeAwaitingDecisionFile } from '@/schemas/dispute';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import Link from 'next/link';
import ResolveDispute from '@/components/ui/ResolveDisputeForm';

function isImage(url: string) {
  return /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(url);
}

function isPDF(url: string) {
  return /\.pdf$/i.test(url) || url.toLowerCase().includes('application/pdf');
}

export default function AdminDisputesAwaitingDecisionFilesPage() {
  const [items, setItems] = useState<DisputeAwaitingDecisionFile[]>([]);
  const [loading, setLoading] = useState(true);

  // optional: simple client-side filter/search by dispute id
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.dispute_id.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    (async () => {
      try {
        const data = await DisputeService.getDisputesAwaitingDecisionFiles();

        console.log("The data is", data)

        setItems(Array.isArray(data) ? data : []);
      } catch (err: any) {
        toast.error(err?.message || 'Failed to load disputes');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="mt-10 text-center"><Loader /></div>;
  if (!items.length)
    return (
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Awaiting Decision – Evidence</h1>
        <p className="text-center">No disputes found.</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold">Awaiting Decision – Evidence</h1>
        <div className="flex gap-2">
          <input
            className="border rounded px-3 py-2 text-sm"
            placeholder="Search by Dispute ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button variant="outline" onClick={() => setQuery('')}>Clear</Button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.dispute_id}
            className="bg-white border rounded-lg shadow-sm overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b">
              <div className="text-xs text-gray-500">Dispute ID</div>
              <div className="font-medium break-all">{item.dispute_id}</div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4 flex-1">
              {/* AI Section */}
              <div className="grid grid-cols-2 gap-3">
                <Info label="AI Score" value={String(item.ai_score)} />
                <Info label="Flagged" value={item.flagged_for_human ? 'Yes' : 'No'} />
                <Info label="Predicted Winner" value={item.predicted_winner_id} mono />
              </div>

              <div>
                <div className="text-sm font-semibold mb-1">AI Recommendation</div>
                <p className="text-sm text-gray-700">{item.ai_recommendation || '-'}</p>
              </div>

              <div>
                <div className="text-sm font-semibold mb-1">Explainability Report</div>
                <div className="text-sm text-gray-700 whitespace-pre-wrap break-words">
                  {item.explainability_report || '-'}
                </div>
              </div>

              {/* Evidence – Raised By */}
              {/* <section>
                <div className="text-sm font-semibold mb-2">Raised By – Evidence</div>
                {renderFilePreview(item.raised_by_evidence_url)}
              </section> */}

              {/* Evidence – Counter */}
              {/* <section>
                <div className="text-sm font-semibold mb-2">Counter Evidence</div>
                {(!item.counter_evidence_urls || item.counter_evidence_urls.length === 0) && (
                  <div className="text-sm text-gray-500">No counter evidence.</div>
                )}
                <div className="space-y-3">
                  {item.counter_evidence_urls?.map((f, idx) => (
                    <div key={`${item.dispute_id}-counter-${idx}`}>
                      {renderFilePreview(f.file_path)}
                    </div>
                  ))}
                </div>
              </section> */}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t flex items-start justify-between">
              <Link href={`/dashboard/disputes/${item.dispute_id}`}>
                <Button variant="outline">Open Dispute</Button>
              </Link>
              <div>
                <ResolveDispute disputeId={item.dispute_id}/>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Info({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className={mono ? 'font-mono text-sm break-all' : 'text-sm break-words'}>{value || '-'}</div>
    </div>
  );
}

function renderFilePreview(url?: string) {
  if (!url) {
    return <div className="text-sm text-gray-500">No file provided.</div>;
  }

  // Try to infer by extension first (works with signed URLs), else fall back to PDF mime hint
  if (isImage(url)) {
    // Use next/image for optimization
    return (
      <div className="relative w-full h-40 rounded overflow-hidden border">
        <Image
          src={url}
          alt="evidence"
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain bg-gray-50"
        />
      </div>
    );
  }

  if (isPDF(url)) {
    return (
      <div className="w-full h-60 border rounded overflow-hidden">
        <iframe src={url} className="w-full h-full" />
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 underline text-sm break-all"
    >
      View Document
    </a>
  );
}
