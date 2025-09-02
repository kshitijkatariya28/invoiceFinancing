'use client';

import { useEffect, useState } from 'react';
import { UserService } from '@/services/user.service';
import KYCUploadForm from '@/components/forms/kyc/KYCUploadForm';
import { toast } from 'react-hot-toast';

export default function KYCPage() {
  const [kycStatus, setKycStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [resubmitting, setResubmitting] = useState<boolean>(false);

  const fetchKycStatus = async () => {
    try {
      const response = await UserService.getKYCStatus();

      console.log("The response i am getting from kyc status is", response);
      setKycStatus(response.kyc_status);
      // toast.success('KYC submitted successfully');

    } catch (error: any) {
      console.error('[KYCPage] Failed to load KYC status:', error);
      toast.error('Failed to fetch KYC status');
    } finally {
      setLoading(false);
      setResubmitting(false);

    }
  };

  useEffect(() => {
    fetchKycStatus();
  }, []);

  const renderStatusBadge = () => {
    if (!kycStatus) return null;

    const badgeMap: Record<string, string> = {
      verified: 'text-green-600',
      pending: 'text-yellow-600',
      rejected: 'text-red-600',
    };

    return (
      <span className={`font-bold ${badgeMap[kycStatus] || 'text-gray-600'}`}>
        {kycStatus.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-semibold mb-4">KYC Verification</h1>

      {/* <div className="mb-6">
        {loading ? (
          <p className="text-sm text-gray-500">Loading current KYC status...</p>
        ) : (
          <p className="text-sm">
            <span className="font-medium">Current Status:</span> {renderStatusBadge()}
          </p>
        )}
      </div> */}

      {/* Show KYC Form if not verified, or user is resubmitting */}
      {(kycStatus !== 'verified' || resubmitting) && (
        <div className="mb-6">
          <KYCUploadForm
            kycStatus={kycStatus}
            setKycStatus={setKycStatus}
          />
        </div>
      )}

      {/* Retry button for rejected KYC */}
      {kycStatus === 'rejected' && !resubmitting && (
        <button
          className="text-blue-600 underline text-sm"
          onClick={() => setResubmitting(true)}
        >
          Resubmit KYC
        </button>
      )}
    </div>
  );
}
