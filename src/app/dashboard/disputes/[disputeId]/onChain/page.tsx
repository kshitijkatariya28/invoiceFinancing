// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams } from 'next/navigation';
// import { DisputeService } from '@/services/dispute.service';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';

// const tabs = [
//   'View On‑Chain',
//   'Resolve On‑Chain',
//   'Cancel On‑Chain',
// ];

// export default function DisputeOnchainPage() {
//   const { disputeId } = useParams();
//   const [activeTab, setActiveTab] = useState(0);

//   if (!disputeId) {
//     return <p className="p-6">Dispute ID missing.</p>;
//   }

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Dispute #{disputeId} – On‑Chain Actions</h1>

//       <div className="flex border-b mb-6">
//         {tabs.map((label, i) => (
//           <button
//             key={i}
//             onClick={() => setActiveTab(i)}
//             className={`px-4 py-2 border-b-2 ${
//               activeTab === i ? 'border-black font-semibold' : 'border-transparent'
//             }`}
//           >
//             {label}
//           </button>
//         ))}
//       </div>

//       {activeTab === 0 && <ViewOnChain />}
//       {activeTab === 1 && <ResolveOnChain />}
//       {activeTab === 2 && <CancelOnChain />}
//     </div>
//   );
// }

// function ViewOnChain() {
//   const { disputeId } = useParams();
//   const [data, setData] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     DisputeService.getDisputeOnChain(Number(disputeId))
//       .then(res => setData(res))
//       .catch(err => toast.error(err.message))
//       .finally(() => setLoading(false));
//   }, [disputeId]);

//   if (loading) return <p>Loading on‑chain data...</p>;
//   if (!data) return <p>No on‑chain data available.</p>;

//   return (
//     <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">
//       {JSON.stringify(data, null, 2)}
//     </pre>
//   );
// }

// function ResolveOnChain() {
//   const { disputeId } = useParams();
//   const [resolution, setResolution] = useState('');
//   const [loading, setLoading] = useState(false);

//   const submit = async () => {
//     if (!resolution.trim()) {
//       toast.error('Please provide a resolution message');
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await DisputeService.resolveDisputeOnChain(Number(disputeId), resolution);
//       toast.success(`Resolved! TX: ${res.tx_hash}`);
//     } catch (err: any) {
//       toast.error(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <label>Resolution Message</label>
//       <Input
//         value={resolution}
//         onChange={e => setResolution(e.target.value)}
//         placeholder="Enter resolution"
//       />
//       <Button onClick={submit} disabled={loading}>
//         {loading ? 'Submitting...' : 'Resolve On‑Chain'}
//       </Button>
//     </div>
//   );
// }

// function CancelOnChain() {
//   const { disputeId } = useParams();
//   const [loading, setLoading] = useState(false);

//   const submit = async () => {
//     setLoading(true);
//     try {
//       const res = await DisputeService.cancelDisputeOnChain(Number(disputeId));
//       toast.success(`Cancelled! TX: ${res.tx_hash}`);
//     } catch (err: any) {
//       toast.error(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Button
//       variant="destructive"
//       onClick={submit}
//       disabled={loading}
//     >
//       {loading ? 'Cancelling...' : 'Cancel On‑Chain'}
//     </Button>
//   );
// }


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
  'Reopen Dispute',
  'Add Resolver',
  'Remove Resolver',
  'Set Expiry Duration',
  'Transfer Ownership',
  'All Disputes (On‑Chain)',
  'Is Resolver',
  'Dispute Counter',
  'Expiry Duration',
  'Contract Owner',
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

      <div className="flex flex-wrap border-b mb-6">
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
      {activeTab === 3 && <ReopenDispute />}
      {activeTab === 4 && <AddResolver />}
      {activeTab === 5 && <RemoveResolver />}
      {activeTab === 6 && <SetExpiryDuration />}
      {activeTab === 7 && <TransferOwnership />}
      {activeTab === 8 && <AllDisputes />}
      {activeTab === 9 && <IsResolver />}
      {activeTab === 10 && <DisputeCounter />}
      {activeTab === 11 && <ExpiryDuration />}
      {activeTab === 12 && <ContractOwner />}
    </div>
  );
}

function ViewOnChain() {
  const { disputeId } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {

    console.log("the dispute id we are getting is",disputeId)

    DisputeService.getDisputeOnChain(disputeId as string)
      .then((data)=>{
        console.log(data)
        setData(data)

      })
      .catch(err => toast.error(err.message));
  }, [disputeId]);

  return (
    <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>
  );
}

function ResolveOnChain() {
  const { disputeId } = useParams();
  const [resolution, setResolution] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!resolution.trim()) return toast.error('Enter resolution message');
    setLoading(true);
    try {
      const res = await DisputeService.resolveDisputeOnChain(Number(disputeId), resolution);
      toast.success(`Resolved: ${res.tx_hash}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <label>Resolution</label>
      <Input value={resolution} onChange={e => setResolution(e.target.value)} />
      <Button onClick={submit} disabled={loading}>{loading ? 'Resolving...' : 'Resolve On‑Chain'}</Button>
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
      toast.success(`Cancelled: ${res.tx_hash}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button variant="destructive" onClick={submit} disabled={loading}>
      {loading ? 'Cancelling...' : 'Cancel On‑Chain'}
    </Button>
  );
}

function ReopenDispute() {
  const { disputeId } = useParams();
  const [loading, setLoading] = useState(false);

  const handleReopen = async () => {
    setLoading(true);
    try {
      const res = await DisputeService.reopenDisputeOnChain(Number(disputeId));
      toast.success(`Reopened: ${res.tx_hash}`);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return <Button onClick={handleReopen} disabled={loading}>{loading ? 'Reopening...' : 'Reopen Dispute'}</Button>;
}

function AddResolver() {
  const [address, setAddress] = useState('');
  const submit = async () => {
    try {
      await DisputeService.addResolver(address);
      toast.success('Resolver added');
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  return (
    <div>
      <label>Resolver Address</label>
      <Input value={address} onChange={e => setAddress(e.target.value)} />
      <Button onClick={submit}>Add Resolver</Button>
    </div>
  );
}

function RemoveResolver() {
  const [address, setAddress] = useState('');
  const submit = async () => {
    try {
      await DisputeService.removeResolver(address);
      toast.success('Resolver removed');
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  return (
    <div>
      <label>Resolver Address</label>
      <Input value={address} onChange={e => setAddress(e.target.value)} />
      <Button onClick={submit}>Remove Resolver</Button>
    </div>
  );
}

function SetExpiryDuration() {
  const [duration, setDuration] = useState('');
  const submit = async () => {
    try {
      await DisputeService.setExpiryDuration(Number(duration));
      toast.success('Expiry duration updated');
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  return (
    <div>
      <label>Duration (seconds)</label>
      <Input value={duration} onChange={e => setDuration(e.target.value)} />
      <Button onClick={submit}>Set Expiry Duration</Button>
    </div>
  );
}

function TransferOwnership() {
  const [address, setAddress] = useState('');
  const submit = async () => {
    try {
      await DisputeService.transferOwnership(address);
      toast.success('Ownership transferred');
    } catch (e: any) {
      toast.error(e.message);
    }
  };
  return (
    <div>
      <label>New Owner Address</label>
      <Input value={address} onChange={e => setAddress(e.target.value)} />
      <Button onClick={submit}>Transfer Ownership</Button>
    </div>
  );
}

function AllDisputes() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    DisputeService.getAllDisputesOnChain()
      .then(setData)
      .catch(err => toast.error(err.message));
  }, []);

  return <pre className="bg-gray-100 p-4 rounded whitespace-pre-wrap">{JSON.stringify(data, null, 2)}</pre>;
}

function IsResolver() {
  const [address, setAddress] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const check = async () => {
    try {
      const res = await DisputeService.isResolver(address);
      setResult(res.is_resolver ? 'Yes' : 'No');
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="space-y-2">
      <label>Address</label>
      <Input value={address} onChange={e => setAddress(e.target.value)} />
      <Button onClick={check}>Check</Button>
      {result && <p className="mt-2 font-medium">Is Resolver: {result}</p>}
    </div>
  );
}

function DisputeCounter() {
  const [counter, setCounter] = useState<number | null>(null);

  useEffect(() => {
    DisputeService.getDisputeCounter()
      .then(res => setCounter(res.counter))
      .catch(err => toast.error(err.message));
  }, []);

  return <p className="font-medium">Total Disputes: {counter ?? 'Loading...'}</p>;
}

function ExpiryDuration() {
  const [duration, setDuration] = useState<number | null>(null);

  useEffect(() => {
    DisputeService.getExpiryDuration()
      .then(res => setDuration(res.expiry_duration))
      .catch(err => toast.error(err.message));
  }, []);

  return <p className="font-medium">Current Expiry Duration: {duration ?? 'Loading...'} seconds</p>;
}

function ContractOwner() {
  const [owner, setOwner] = useState<string | null>(null);

  useEffect(() => {
    DisputeService.getContractOwner()
      .then(res => setOwner(res.owner))
      .catch(err => toast.error(err.message));
  }, []);

  return <p className="font-medium">Contract Owner: {owner ?? 'Loading...'}</p>;
}
