// 'use client';

// import { useForm } from 'react-hook-form';
// import { DisputeCreate } from '@/schemas/dispute';
// import { DisputeService } from '@/services/dispute.service';
// import { useParams, useRouter } from 'next/navigation';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';

// export default function CreateDisputePage() {
//   const { register, handleSubmit } = useForm<DisputeCreate>();

//   const router = useRouter();

//   const onSubmit = async (data: DisputeCreate) => {
//     try {
//       const response = await DisputeService.createDispute(data);
//       console.log("The Response we Are getting is",response);
//       toast.success('Dispute created successfully');
//       router.push('/dashboard/disputes');
//     } catch (err: any) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-6">Create New Dispute</h1>
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//         <div>
//           <label>Invoice ID</label>
//           <Input {...register('invoice_id', { required: true })} />
//         </div>

//         <div>
//           <label>User ID</label>
//           <Input {...register('user_id', { required: true })} />
//         </div>
//         <div>
//           <label>Raised By</label>
//           <Input {...register('raised_by', { required: true })} />
//         </div>
//         <div>
//           <label>
//             Against Party
//           </label>
//           <Input {...register('against_party', { required: true })} />
//         </div>

//         <div>
//           <label>Reason</label>
//           <Input {...register('reason', { required: true })} />
//         </div>

//         <div>
//           <label>Description</label>
//           <Input {...register('description', { required: true })} />
//         </div>

//         <Button type="submit">Create Dispute</Button>
//       </form>
//     </div>
//   );
// }


export default function CreateDisputePage() {

  return <div></div>

}