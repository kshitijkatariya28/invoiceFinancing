'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Loader2, Save } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { FeeService } from '@/services/fee.service';
import { FeeConfig } from '@/schemas/fee';
import toast from 'react-hot-toast';

const AdminFeePage = () => {
  const [fees, setFees] = useState<FeeConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeeConfig = async () => {
      try {
        const res = await FeeService.getFeeConfig();
        setFees(res);
      } catch (err: any) {
        console.error('[AdminFeePage] Failed to fetch fee config:', err);
        setError(err?.message || 'Failed to load fee configuration');
      } finally {
        setLoading(false);
      }
    };

    fetchFeeConfig();
  }, []);

  const handleChange = (field: keyof FeeConfig, value: string) => {
    setFees((prev) => (prev ? { ...prev, [field]: parseFloat(value) || 0 } : prev));
  };

  const handleSubmit = async () => {
    if (!fees) return;
    setSubmitting(true);
    try {
      await FeeService.updateFeeConfig(fees);
      toast.success('Fee configuration updated successfully');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to update fee configuration');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Fee Configuration</h1>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="animate-spin w-5 h-5" />
          <span>Loading fee configuration...</span>
        </div>
      ) : error ? (
        <div className="bg-red-100 text-red-800 p-4 rounded flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-1" />
          <div>
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      ) : (
        fees && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">Transaction Fee (%)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={fees.transaction_fee}
                  onChange={(e) => handleChange('transaction_fee', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Withdrawal Fee (%)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={fees.withdrawal_fee}
                  onChange={(e) => handleChange('withdrawal_fee', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Late Payment Fee (%)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={fees.late_payment_fee}
                  onChange={(e) => handleChange('late_payment_fee', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Financing Spread (%)</label>
                <Input
                  type="number"
                  step="0.01"
                  value={fees.financing_spread}
                  onChange={(e) => handleChange('financing_spread', e.target.value)}
                />
              </div>
            </div>

            <Button type="submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="animate-spin h-4 w-4 mr-2" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Configuration
                </>
              )}
            </Button>
          </form>
        )
      )}
    </div>
  );
};

export default AdminFeePage;
