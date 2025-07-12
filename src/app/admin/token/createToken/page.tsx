'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TokenCreate } from '@/schemas/token';
import { TokenService } from '@/services/token.service';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function CreateTokenPage() {
    const router = useRouter();

    const [formData, setFormData] = useState<TokenCreate>({
        name: '',
        symbol: '',
        decimals: 18,
        chain_id: "",
        contract_address: '',
        is_native: false,
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (
        field: keyof TokenCreate,
        value: string | number | boolean
    ) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = async () => {
        try {
            setLoading(true);
            await TokenService.createToken(formData);
            toast.success('Token created successfully');
            router.push('/admin/token');
        } catch (err: any) {
            toast.error(err.message || 'Failed to create token');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-semibold mb-6">Create Token</h1>
            <div className="space-y-4">
                <label>Token Name</label>
                <Input
                    placeholder="Token Name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                />
                <label>Token Symbol</label>

                <Input
                    placeholder="Symbol"
                    value={formData.symbol}
                    onChange={(e) => handleChange('symbol', e.target.value)}
                />
                <label>Token Address</label>

                <Input
                    type="text"
                    placeholder="Address"
                    value={formData.contract_address}
                    onChange={(e) => handleChange('contract_address', e.target.value)}
                />
                <label>Token Decimals</label>

                <Input
                    type="number"
                    placeholder="Decimals"
                    value={formData.decimals}
                    onChange={(e) => handleChange('decimals', Number(e.target.value))}
                />
                <label>Chain Id</label>

                <Input
                    placeholder="Chain ID"
                    value={formData.chain_id}
                    onChange={(e) => handleChange('chain_id', e.target.value)}
                />
                <div className="flex justify-start flex-col gap-2">
                    <label className="text-sm font-medium">Is Native?</label>
                    <select
                        className="border rounded px-2 py-1 text-sm"
                        value={formData.is_native ? "true" : "false"}
                        onChange={(e) => handleChange('is_native', e.target.value === "true")}
                    >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                    </select>
                </div>
                <Button onClick={handleSubmit} disabled={loading}>
                    {loading ? 'Creating...' : 'Create Token'}
                </Button>
            </div>
        </div>
    );
}
