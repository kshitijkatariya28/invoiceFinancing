'use client';

import { UserService } from '@/services/user.service';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

const kycSchema = z.object({
  document_type: z.string().min(1, 'Document type is required'),
  file: z
    .any()
    .refine((file) => file?.length === 1, 'A file is required')
    .refine((file) => file?.[0]?.size <= 5 * 1024 * 1024, 'File must be under 5MB'),
});

type KYCFormInputs = z.infer<typeof kycSchema>;
// type KYCUploadFormProps = {
//   onSuccess?: () => void;
// };


// export default function KYCUploadForm({onSuccess}: KYCUploadFormProps) {
export default function KYCUploadForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KYCFormInputs>({
    resolver: zodResolver(kycSchema),
  });

  const [uploading, setUploading] = useState(false);
  const [kycStatus, setKYCStatus] = useState<string | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const fetchKYCStatus = async () => {
    try {
      setLoadingStatus(true);
      const res = await UserService.getKYCStatus();
      setKYCStatus(res.kyc_status);
    } catch (err) {
      console.error('[KYCUploadForm] Failed to fetch KYC status:', err);
      toast.error('Failed to load KYC status');
    } finally {
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    fetchKYCStatus();
  }, []);

  const onSubmit = async (data: KYCFormInputs) => {
    const file = data.file[0];
    const formData = new FormData();
    formData.append('document_type', data.document_type);
    formData.append('file', file);

    try {
      setUploading(true);
      const response = await fetch('/api/v1/user/kyc/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errBody = await response.json();
        throw new Error(errBody?.detail || 'Upload failed');
      }

      toast.success('KYC document uploaded successfully');
      reset();
      fetchKYCStatus();
    } catch (err: any) {
      console.error('[KYCUploadForm] Upload error:', err);
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-4 max-w-xl border rounded bg-white shadow-sm space-y-6">
      <h2 className="text-lg font-semibold">KYC Document Upload</h2>

      {/* KYC Status */}
      <div className="text-sm">
        <span className="font-medium">Current Status: </span>
        {loadingStatus ? (
          <span className="text-gray-500">Loading...</span>
        ) : (
          <span
            className={`font-semibold ${
              kycStatus === 'verified'
                ? 'text-green-600'
                : kycStatus === 'pending'
                ? 'text-yellow-600'
                : 'text-red-600'
            }`}
          >
            {kycStatus?.toUpperCase()}
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Document Type */}
        <div>
          <label className="block font-medium text-sm mb-1">Document Type</label>
          <select
            {...register('document_type')}
            className="w-full border rounded px-3 py-2 text-sm"
          >
            <option value="">Select a type</option>
            <option value="passport">Passport</option>
            <option value="id_card">ID Card</option>
            <option value="driver_license">Driver License</option>
            <option value="business_certificate">Business Certificate</option>
          </select>
          {errors.document_type && (
            <p className="text-red-600 text-xs mt-1">{errors.document_type.message}</p>
          )}
        </div>

        {/* File Input */}
        <div>
          <label className="block font-medium text-sm mb-1">
            Upload File (PDF or Image)
          </label>
          <input
            type="file"
            accept=".pdf,image/*"
            {...register('file')}
            className="w-full text-sm"
          />
          {errors.file && (
            <p className="text-red-600 text-xs mt-1">
              {errors.file.message as string}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={uploading || isSubmitting}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
          >
            {uploading ? 'Uploading...' : 'Submit Document'}
          </button>
        </div>
      </form>
    </div>
  );
}

