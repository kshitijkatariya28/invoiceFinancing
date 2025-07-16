'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { DisputeService } from '@/services/dispute.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

const tabs = [
  'View On‑Chain',
  'Resolve On‑Chain',
  'Cancel On‑Chain',
];

export default function DisputeOnchainPage() {
  const { disputeId } = useParams();
  const [activeTab, setActiveTab] = useState(0);

  if (!disputeId) {
    return <p className="p-6">Dispute ID missing.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Dispute #{disputeId} – On‑Chain Actions</h1>

      <div className="flex border-b mb-6">
        {tabs.map((label, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 border-b-2 ${
              activeTab === i ? 'border-black font-semibold' : 'border-transparent'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 0 && <ViewOnChain />}
      {activeTab === 1 && <ResolveOnChain />}
      {activeTab === 2 && <CancelOnChain />}
    </div>
  );
}

function ViewOnChain() {
  const { disputeId } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    DisputeService.getDisputeOnChain(Number(disputeId))
      .then(res => setData(res))
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [disputeId]);

  if (loading) return <p>Loading on‑chain data...</p>;
  if (!data) return <p>No on‑chain data available.</p>;

  return (
    <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}

function ResolveOnChain() {
  const { disputeId } = useParams();
  const [resolution, setResolution] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!resolution.trim()) {
      toast.error('Please provide a resolution message');
      return;
    }
    setLoading(true);
    try {
      const res = await DisputeService.resolveDisputeOnChain(Number(disputeId), resolution);
      toast.success(`Resolved! TX: ${res.tx_hash}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <label>Resolution Message</label>
      <Input
        value={resolution}
        onChange={e => setResolution(e.target.value)}
        placeholder="Enter resolution"
      />
      <Button onClick={submit} disabled={loading}>
        {loading ? 'Submitting...' : 'Resolve On‑Chain'}
      </Button>
    </div>
  );
}

function CancelOnChain() {
  const { disputeId } = useParams();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const res = await DisputeService.cancelDisputeOnChain(Number(disputeId));
      toast.success(`Cancelled! TX: ${res.tx_hash}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant="destructive"
      onClick={submit}
      disabled={loading}
    >
      {loading ? 'Cancelling...' : 'Cancel On‑Chain'}
    </Button>
  );
}
