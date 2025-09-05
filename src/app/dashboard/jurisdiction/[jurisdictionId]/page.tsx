'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { JurisdictionRuleOut, JurisdictionRuleUpdate } from '@/schemas/jurisdiction';
import { JurisdictionService } from '@/services/jurisdiction.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { toast } from 'react-hot-toast';

type Form = {
  rule_type: string;
  description: string;
  effective_from: string;
  effective_to?: string;
  is_active: boolean;
};

export default function JurisdictionDetailPage() {
  // const { jurisdictionId:ruleId }: {jurisdictionId: string} = useParams();
  const params = useParams();

  const ruleId = params!.jurisdictionId as string;

  const router = useRouter();

  const [rule, setRule] = useState<JurisdictionRuleOut | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const { register, handleSubmit, reset, control } = useForm<Form>();

  useEffect(() => {
    if (!ruleId) return;
    JurisdictionService.getRuleById(ruleId)
      .then(data => {
        setRule(data);
        reset({
          rule_type: data.rule_type,
          description: data.description,
          effective_from: data.effective_from,
          effective_to: data.effective_to || '',
          is_active: data.is_active,
        });
      })
      .catch(err => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [ruleId, reset]);

  const onSave = async (data: Form) => {
    if (!ruleId) return;
    const payload: JurisdictionRuleUpdate = {
      rule_type: data.rule_type,
      description: data.description,
      effective_from: data.effective_from,
      effective_to: data.effective_to || undefined,
      is_active: data.is_active,
    };
    try {
      const updated = await JurisdictionService.updateRule(ruleId, payload);
      setRule(updated);
      toast.success('Rule updated');
      setEditing(false);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const onDelete = async () => {
    if (!ruleId) return;
    if (!confirm('Delete this rule?')) return;
    try {
      await JurisdictionService.deleteRule(ruleId);
      toast.success('Rule deleted');
      router.push('/dashboard/jurisdiction');
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  if (loading) return <Loader />;
  if (!rule) return <p className="text-center text-red-600">Rule not found.</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Jurisdiction Rule Details</h1>

      {!editing ? (
        <>
          <Detail label="Country" value={rule.country} />
          <Detail label="State" value={rule.state} />
          <Detail label="Rule Type" value={rule.rule_type} />
          <Detail label="Description" value={rule.description} />
          <Detail label="Effective From" value={rule.effective_from} />
          <Detail label="Effective To" value={rule.effective_to || '-'} />
          <Detail label="Active" value={rule.is_active ? 'Yes' : 'No'} />
          <Detail label="Created By" value={rule.created_by} />
          <Detail label="Created At" value={new Date(rule.created_at).toLocaleString()} />

          <div className="flex gap-4 mt-6">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={onDelete}>Delete</Button>
          </div>
        </>
      ) : (
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">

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
                <Input type="date" {...register('effective_to', { required: true })} />

            </div>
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
          <div className="flex gap-4">
            <Button type="submit">Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1 border-b">
      <span className="font-medium">{label}</span>
      <span>{value}</span>
    </div>
  );
}
