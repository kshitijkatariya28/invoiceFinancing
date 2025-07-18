'use client';

import { useEffect, useState } from 'react';
import { ConversionService } from '@/services/conversion.service';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { ConversionOut } from '@/schemas/conversion';

const page = (): React.JSX.Element => {
  const [conversions, setConversions] = useState<ConversionOut[]>([]);
  const router = useRouter();

  useEffect(() => {

    const fetchData = async() => {

        try {

        const conversions = await ConversionService.listConversions();

        console.log("the conversions are ", conversions);

        setConversions(conversions);

            
        } catch (error: any) {

            console.log(error);

            toast.error(error.message)
            
        }

    }

    fetchData();

  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">All Conversions</h1>
        <Button onClick={() => router.push('/dashboard/conversion/createConversion')}>
          Create Conversion
        </Button>
      </div>

      <div className="space-y-2">
        {conversions.map((conv: any) => (
          <div
            key={conv.id}
            className="border p-4 rounded hover:bg-gray-50 cursor-pointer"
            onClick={() => router.push(`/dashboard/conversions/${conv.id}`)}
          >
            <p className="font-semibold">{conv.from_currency} → {conv.to_currency}</p>
            <p>Amount: {conv.amount} | Status: {conv.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default page;