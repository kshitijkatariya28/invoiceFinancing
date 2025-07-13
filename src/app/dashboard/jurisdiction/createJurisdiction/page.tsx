'use client';

import { Controller, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { JurisdictionRuleCreate } from '@/schemas/jurisdiction';
import { JurisdictionService } from '@/services/jurisdiction.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

type Form = JurisdictionRuleCreate & { effective_to?: string };

export default function CreateJurisdictionPage() {
  const router = useRouter();
  const { register, handleSubmit, control } = useForm<Form>({
    defaultValues: { is_active: true }
  });

  const onSubmit = async (data: Form) => {
    try {
      const payload: JurisdictionRuleCreate = {
        country: data.country,
        state: data.state,
        rule_type: data.rule_type,
        description: data.description,
        is_active: data.is_active,
        effective_from: data.effective_from,
        effective_to: data.effective_to || undefined,
      };
      await JurisdictionService.createRule(payload);
      toast.success('Rule created');
      router.push('/dashboard/jurisdiction');
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create New Jurisdiction Rule</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div>

            <label>Country</label>
            <Input {...register('country', { required: true })} />

        </div>
        <div>

            <label>State</label>
            <Input {...register('state', { required: true })} />

        </div>
        <div>

            <label>Rule Type</label>
            <Input {...register('rule_type', { required: true })} />

        </div>
        <div>

            <label>Description</label>
            <Input {...register('description', { required: true })} />

        </div>
        <div>

            <label>Effective From</label>
            <Input type="date" {...register('effective_from', { required: true })} />

        </div>
        <div>

            <label>Effective To</label>
            <Input type="date" {...register('effective_to')} />

        </div>
{/* 
        <div className="flex items-center">
          <input type="checkbox" {...register('is_active')} className="mr-2" /> Active
        </div> */}
        <div>
  <label>Status</label>
  <Controller
    name="is_active"
    control={control}
    defaultValue={true}
    render={({ field }) => (
      <select
        {...field}
        className="w-full border rounded px-3 py-2"
        onChange={(e) => field.onChange(e.target.value === 'true')}
        value={field.value ? 'true' : 'false'}
      >
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>
    )}
  />
</div>

        <Button type="submit">Create Rule</Button>
      </form>
    </div>
  );
}
