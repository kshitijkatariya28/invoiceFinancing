'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { JurisdictionRuleOut } from '@/schemas/jurisdiction';
import { JurisdictionService } from '@/services/jurisdiction.service';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';
import { Button } from '@/components/ui/Button';

export default function JurisdictionListPage() {
  const [rules, setRules] = useState<JurisdictionRuleOut[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchData = async() => {

      setLoading(true);
      try {

      const response = await JurisdictionService.listRules();
      console.log("The response we are getting from listrules is", response);
      setRules(response);
        
      } catch (error: any) {

        console.log(error);
        toast.error(error.message);

        
      }finally{

        setLoading(false);

      }

    }

    fetchData();

  }, []);

  if (loading) return <Loader />;
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Jurisdiction Rules</h1>
        <Link href="/dashboard/jurisdiction/createJurisdiction" className="btn btn-primary">
          <Button>
            + New Rule
            </Button>
        </Link>
      </div>
      {rules.length === 0 ? (
        <p>No rules found.</p>
      ) : (
        <ul className="space-y-2">
          {rules.map(r => (
            <li key={r.id} className="border p-4 rounded hover:shadow flex flex-col">
              <Link href={`/dashboard/jurisdiction/${r.id}`}>
              <span>Id: {r.id}</span>
              
              </Link>
              <span>
                
                Info: {r.country} / {r.state} — {r.rule_type}{r.is_active ? '' : ' (Inactive)'}

              </span>
                <span>
                  Description: {r.description}
                  </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
