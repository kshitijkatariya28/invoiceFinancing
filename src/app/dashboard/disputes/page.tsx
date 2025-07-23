'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { DisputeOut } from '@/schemas/dispute';
import { DisputeService } from '@/services/dispute.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export default function DisputeListPage() {
  const [disputes, setDisputes] = useState<DisputeOut[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchData = async() => {

      try {

        const allDisputes = await DisputeService.listAllDisputes();

        console.log("The Disputes we are getting are",allDisputes);

        setDisputes(allDisputes);

        
      } catch (error:any) {

        console.log(error);
        toast.error(error.message)
        
      }finally{

        setLoading(false);

      }

    }

    fetchData();

    
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Disputes</h1>
        <Link href="/dashboard/disputes/createDispute" className="btn btn-primary">
          <Button variant={"default"}>
            + New Dispute
            </Button>
        </Link>
      </div>

      <div className="space-y-3">
        {disputes?.map((d,index)=> (

          <div key={index} className='grid grid-cols-1 gap-4 p-4 border rounded-md hover:shadow transition'>
          <Link
            
            href={`/dashboard/disputes/${d.dispute_id}`}
            className="">
            <h3 className="font-semibold">Dispute #{d.dispute_id}</h3>
          </Link>

            <p className="text-sm text-gray-600">
              Invoice: {d.invoice_id} | Status: {d.status} | Created At: {new Date(d.timestamp * 1000).toLocaleString()}
            </p>
            </div>
        ))}
      </div>
    </div>
  );
}
