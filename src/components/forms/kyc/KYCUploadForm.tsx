'use client';

import OTPInput from '@/components/dashboard/OtpInput';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { UserService } from '@/services/user.service';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

import { useRouter } from 'next/navigation';


const kycSchema = z.object({
  // document_type: z.string().min(1, 'Document type is required'),
  // file: z
  //   .any()
  //   .refine((file) => file?.length === 1, 'A file is required')
  //   .refine((file) => file?.[0]?.size <= 5 * 1024 * 1024, 'File must be under 5MB'),
  aadhar_number: z.number({ message: "Please Provide Aadhar Number" }).refine((val: number) => val?.toString()?.length === 12, ({ message: "Please Enter A Valid Aadhar Number" }))
});

type KYCFormInputs = z.infer<typeof kycSchema>;
// type KYCUploadFormProps = {
//   onSuccess?: () => void;
// };


// export default function KYCUploadForm({onSuccess}: KYCUploadFormProps) {
export default function KYCUploadForm({ kycStatus, setKycStatus }: { kycStatus: string | null, setKycStatus: React.Dispatch<React.SetStateAction<string | null>> }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KYCFormInputs>({
    resolver: zodResolver(kycSchema),
  });

  const router = useRouter();

  const [uploading, setUploading] = useState(false);
  const [modal, setModal] = useState<number>(0);

  const [aadharNumber, setAadharNumber] = useState<number | null>(null);
  const [otp, setOtp] = useState<string | null>(null);
  // const [kycStatus, setKYCStatus] = useState<string | null>(null);
  // const [loadingStatus, setLoadingStatus] = useState(true);



  const onSubmit = async (data: KYCFormInputs) => {

    try {

      const aadharNumber = data?.aadhar_number;

      setAadharNumber(aadharNumber)

      const response = await UserService.sendOTPForAadhar(aadharNumber?.toString() as string);

      if(!response){

        toast.error("Failed To Send OTP To Your Aadhar Registered Phone Number");
        return;

      }

      setModal(1);

    } catch (error) {

      console.log(error);

    }

  }

  const onOtpSubmit = async() => {

    try {

      if(!otp){

        toast.error("Please Provide OTP");
        return;

      }

      if(otp?.toString()?.length !== 6){

        toast.error("Please Enter Valid OTP");
        return;

      }

      const response = await UserService.verifyOTPForAadhar(otp as string , aadharNumber?.toString() as string);

      if(!response){

        toast.error("Please Enter Correct OTP");
        return;

      }

      toast.success("KYC Has Been Done Successfully");

      setTimeout(() => {

        router.push("/dashboard");

      }, 1000)

    } catch (error) {

      console.log(error);
      
    } finally{

      setAadharNumber(null);
      setOtp(null);
      reset()

    }

  }

  return (
    <div className="p-4 max-w-xl border rounded bg-white shadow-sm space-y-6">
      <h2 className="text-lg font-semibold">Aadhar Document Verification</h2>


      <div className="text-sm">
        <span className="font-medium">Current Status: </span>

        <span
          className={`font-semibold ${kycStatus === 'verified'
            ? 'text-green-600'
            : kycStatus === 'pending'
              ? 'text-yellow-600'
              : 'text-red-600'
            }`}
        >
          {kycStatus?.toUpperCase()}
        </span>

      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* <div>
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
        </div> */}

        {

          modal === 0

            ?

            <div className='space-y-5'>

              <label>Aadhar Number</label>

              <Input

                {...register("aadhar_number")}
                type='number'
                className='no-spinner'

              />
              {

                errors?.aadhar_number && <div className='text-red-500'>{errors?.aadhar_number?.message}</div>

              }


              <div>
                <Button
                  type="submit"
                  variant={"default"}
                  disabled={uploading || isSubmitting}
                  className="bg-blue-600 text-white px-8 py-2 hover:bg-blue-700 disabled:opacity-60 rounded-lg"
                >
                  {uploading ? 'Submiting...' : 'Submit Aadhar'}
                </Button>
              </div>
            </div>
            :
            <div className='space-y-5'>

              <label>Enter The OTP</label>
              <OTPInput otp={otp as string} setOtp={setOtp}/>

              <div>
                <Button
                  type="submit"
                  variant={"default"}
                  disabled={uploading || isSubmitting}
                  onClick={onOtpSubmit}
                  className="bg-blue-600 text-white px-8 py-2 hover:bg-blue-700 disabled:opacity-60 rounded-lg"
                >
                  {uploading ? 'Submiting...' : 'Submit OTP'}
                </Button>
              </div>
            </div>


        }





      </form>
    </div>
  );
}



// const fetchKYCStatus = async () => {
//   try {
//     setLoadingStatus(true);
//     const res = await UserService.getKYCStatus();
//     setKYCStatus(res.kyc_status);
//   } catch (err) {
//     console.error('[KYCUploadForm] Failed to fetch KYC status:', err);
//     toast.error('Failed to load KYC status');
//   } finally {
//     setLoadingStatus(false);
//   }
// };

// useEffect(() => {
//   fetchKycStatus();
// }, []);

// const onSubmit = async (data: KYCFormInputs) => {
//   const file = data.file[0];
//   const formData = new FormData();
//   formData.append('document_type', data.document_type);
//   formData.append('file', file);

//   try {
//     setUploading(true);
//     const response = await fetch('/api/v1/user/kyc/upload', {
//       method: 'POST',
//       body: formData,
//     });

//     if (!response.ok) {
//       const errBody = await response.json();
//       throw new Error(errBody?.detail || 'Upload failed');
//     }

//     toast.success('KYC document uploaded successfully');
//     reset();
//     // fetchKycStatus();
//   } catch (err: any) {
//     console.error('[KYCUploadForm] Upload error:', err);
//     toast.error(err.message || 'Upload failed');
//   } finally {
//     setUploading(false);
//   }
// };