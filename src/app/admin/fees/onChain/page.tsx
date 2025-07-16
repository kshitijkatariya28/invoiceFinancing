'use client';

import { useEffect, useState } from 'react';
import { FeeService } from '@/services/fee.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { ethers } from 'ethers';

const tabs = [
  'Distribute Fees',
  'Sweep to Treasury',
  'Set Treasury Address',
  'Get Treasury Address',
  'Available Fees',
];

export default function FeeOnchainActionsPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Platform Fee On-Chain Actions</h1>

      <div className="flex border-b mb-6">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-2 border-b-2 ${
              activeTab === idx ? 'border-black font-semibold' : 'border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        {activeTab === 0 && <DistributeFeesTab />}
        {activeTab === 1 && <SweepTab />}
        {activeTab === 2 && <SetTreasuryTab />}
        {activeTab === 3 && <GetTreasuryAddressTab />}
        {activeTab === 4 && <AvailableFeesTab />}
      </div>
    </div>
  );
}

// ----------------------- Tab 1: Distribute Fees -----------------------
function DistributeFeesTab() {
  const [recipients, setRecipients] = useState(['']);
  const [amounts, setAmounts] = useState(['']);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setRecipients([...recipients, '']);
    setAmounts([...amounts, '']);
  };

  const handleSubmit = async () => {
    try {
      const parsedAmounts = amounts.map(a => parseFloat(ethers.formatUnits(a, 18)));
      if (recipients.length !== parsedAmounts.length || parsedAmounts.some(isNaN)) {
        toast.error('Ensure all recipients and amounts are valid');
        return;
      }

      setLoading(true);
      const result = await FeeService.distributeFees(recipients, parsedAmounts);
      toast.success(`Fees distributed. Tx: ${result.tx_hash}`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {recipients.map((_, idx) => (
        <div key={idx} className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label>Recipient #{idx + 1}</label>
            <Input
              value={recipients[idx]}
              onChange={(e) => {
                const updated = [...recipients];
                updated[idx] = e.target.value;
                setRecipients(updated);
              }}
            />
          </div>
          <div>
            <label>Amount</label>
            <Input
              type="number"
              value={amounts[idx]}
              onChange={(e) => {
                const updated = [...amounts];
                updated[idx] = e.target.value;
                setAmounts(updated);
              }}
            />
          </div>
        </div>
      ))}

      <Button variant="outline" onClick={handleAdd} className="mb-4">+ Add</Button>

      <Button onClick={handleSubmit} disabled={loading}>
        {loading ? 'Distributing...' : 'Distribute Fees'}
      </Button>
    </div>
  );
}

// ----------------------- Tab 2: Sweep -----------------------
function SweepTab() {
  const [loading, setLoading] = useState(false);

  const handleSweep = async () => {
    try {
      setLoading(true);
      const result = await FeeService.sweepToTreasury();
      toast.success(`Swept to treasury. Tx: ${result.tx_hash}`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <p className="mb-4">Sweep all accumulated fees into the treasury wallet.</p>
      <Button onClick={handleSweep} disabled={loading}>
        {loading ? 'Sweeping...' : 'Sweep Now'}
      </Button>
    </div>
  );
}

// ----------------------- Tab 3: Set Treasury -----------------------
function SetTreasuryTab() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSet = async () => {
    if (!address) {
      toast.error('Enter a valid address');
      return;
    }
    try {
      setLoading(true);
      const result = await FeeService.setTreasuryAddress(address);
      toast.success(`Treasury updated. Tx: ${result.tx_hash}`);
    } catch (e: any) {
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <label>New Treasury Address</label>
      <Input value={address} onChange={(e) => setAddress(e.target.value)} />
      <Button className="mt-4" onClick={handleSet} disabled={loading}>
        {loading ? 'Setting...' : 'Set Address'}
      </Button>
    </div>
  );
}

// ----------------------- Tab 4: Get Treasury -----------------------
function GetTreasuryAddressTab() {
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    FeeService.getTreasuryAddress()
      .then(res => setAddress(res.treasury_address))
      .catch(() => setAddress(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <p className="font-semibold">Current Treasury Address:</p>
      <p>{address ?? 'Not available'}</p>
    </div>
  );
}

// ----------------------- Tab 5: Available Fees -----------------------
function AvailableFeesTab() {
  const [available, setAvailable] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    FeeService.getAvailableFees()
      .then(res => setAvailable(res.available_fees))
      .catch(() => setAvailable(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <p className="font-semibold">Available Undistributed Fees:</p>
      <p>{available ?? 'Not available'} Wei</p>
    </div>
  );
}
