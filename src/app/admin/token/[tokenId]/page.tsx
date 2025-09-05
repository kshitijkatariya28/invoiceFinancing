// // src/app/admin/token/[tokenId]/page.tsx
// 'use client';

// import { useEffect, useState } from 'react';
// import { useParams, useRouter } from 'next/navigation';
// import { TokenService } from '@/services/token.service';
// import { TokenRead, TokenUpdate } from '@/schemas/token';
// import { Input } from '@/components/ui/Input';
// import { Button } from '@/components/ui/Button';
// import { toast } from 'react-hot-toast';

// export default function TokenDetailPage() {
//   const { tokenId } = useParams();
//   const router = useRouter();

//   const [token, setToken] = useState<TokenRead | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(false);
//   const [formData, setFormData] = useState<Partial<TokenUpdate>>({});

//   useEffect(() => {
//     async function fetchToken() {
//       try {
//         if (typeof tokenId === 'string') {
//           const data = await TokenService.getTokenById(tokenId);
//           console.log("Response from oken details is", data)
//           setToken(data);
//           setFormData({
//             name: data.name,
//             symbol: data.symbol,
//             contract_address: data.contract_address,
//             chain_id: data.chain_id,
//             decimals: data.decimals,
//             is_whitelisted: data.is_whitelisted,
//             is_active: data.is_active,
//           });
//         }
//       } catch (err: any) {
//         toast.error(err.message || 'Failed to fetch token');
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchToken();
//   }, [tokenId]);

//   const handleUpdate = async () => {
//     if (!token) return;
//     try {
//       const updated = await TokenService.updateToken(token.id, formData);
//       setToken(updated);
//       setEditing(false);
//       toast.success('Token updated successfully');
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to update token');
//     }
//   };

//   const handleDelete = async () => {
//     if (!token) return;
//     if (!confirm('Are you sure you want to delete this token?')) return;

//     try {
//       await TokenService.deleteToken(token.id);
//       toast.success('Token deleted');
//       router.push('/admin/token');
//     } catch (err: any) {
//       toast.error(err.message || 'Failed to delete token');
//     }
//   };

//   if (loading) return <p className="p-6">Loading...</p>;
//   if (!token) return <p className="p-6">Token not found.</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Token Details</h1>

//       {!editing ? (
//         <div className="space-y-2 mb-6">
//           <Detail label="Name" value={token.name} />
//           <Detail label="Symbol" value={token.symbol} />
//           <Detail label="Address" value={token.contract_address} />
//           <Detail label="Chain ID" value={token.chain_id} />
//           <Detail label="Decimals" value={String(token.decimals)} />
//           <Detail label="Is Whitelisted" value={token.is_whitelisted ? 'Yes' : 'No'} />
//           <Detail label="Is Active" value={token.is_active ? 'Yes' : 'No'} />

//           <div className="flex gap-4 mt-6">
//             <Button onClick={() => setEditing(true)}>Edit</Button>
//             <Button variant="destructive" onClick={handleDelete}>
//               Delete
//             </Button>
//           </div>
//         </div>
        
//       ) : (
//         <div className="space-y-4 mb-6">
//             <label>Name</label>
//           <Input
//             value={formData.name || ''}
//             onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             placeholder="Name"
//           />
//             <label>Symbol</label>

//           <Input
//             value={formData.symbol || ''}
//             onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
//             placeholder="Symbol"
//           />
//             <label>Conrac   Address</label>

//           <Input
//             value={formData.contract_address || ''}
//             onChange={(e) => setFormData({ ...formData, contract_address: e.target.value })}
//             placeholder="Address"
//           />
//             <label>ChainId</label>

//           <Input
//             value={formData.chain_id?.toString() || ''}
//             onChange={(e) => setFormData({ ...formData, chain_id: e.target.value })}
//             placeholder="Chain ID"
//           />
//             <label>Decimals</label>

//           <Input
//             value={formData.decimals?.toString() || ''}
//             onChange={(e) => setFormData({ ...formData, decimals: Number(e.target.value) })}
//             placeholder="Decimals"
//           />
//           <div className="flex gap-4">
//             <Button onClick={handleUpdate}>Save</Button>
//             <Button variant="outline" onClick={() => setEditing(false)}>
//               Cancel
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="flex justify-between text-sm">
//       <span className="font-semibold">{label}:</span>
//       <span>{value}</span>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TokenService } from '@/services/token.service';
import { TokenRead, TokenUpdate } from '@/schemas/token';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';

export default function TokenDetailPage() {
  const params = useParams();

  const tokenId = params!.tokenId;
  const router = useRouter();

  const [token, setToken] = useState<TokenRead | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<TokenUpdate>>({});

  useEffect(() => {
    async function fetchToken() {
      try {
        if (typeof tokenId === 'string') {
          const data = await TokenService.getTokenById(tokenId);
          setToken(data);
          setFormData({
            name: data.name,
            symbol: data.symbol,
            contract_address: data.contract_address,
            chain_id: data.chain_id,
            decimals: data.decimals,
            is_whitelisted: data.is_whitelisted,
            is_active: data.is_active,
          });
        }
      } catch (err: any) {
        toast.error(err.message || 'Failed to fetch token');
      } finally {
        setLoading(false);
      }
    }

    fetchToken();
  }, [tokenId]);

  const handleUpdate = async () => {
    if (!token) return;
    try {
      const updated = await TokenService.updateToken(token.id, formData);
      setToken(updated);
      setEditing(false);
      toast.success('Token updated successfully');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update token');
    }
  };

  const handleDelete = async () => {
    if (!token) return;
    if (!confirm('Are you sure you want to delete this token?')) return;

    try {
      await TokenService.deleteToken(token.id);
      toast.success('Token deleted');
      router.push('/admin/token');
    } catch (err: any) {
      toast.error(err.message || 'Failed to delete token');
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!token) return <p className="p-6">Token not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Token Details</h1>

      {!editing ? (
        <div className="space-y-2 mb-6">
          <Detail label="Name" value={token.name} />
          <Detail label="Symbol" value={token.symbol} />
          <Detail label="Address" value={token.contract_address} />
          <Detail label="Chain ID" value={token.chain_id.toString()} />
          <Detail label="Decimals" value={token.decimals.toString()} />
          <Detail label="Is Whitelisted" value={token.is_whitelisted ? 'Yes' : 'No'} />
          <Detail label="Is Active" value={token.is_active ? 'Yes' : 'No'} />

          <div className="flex gap-4 mt-6">
            <Button onClick={() => setEditing(true)}>Edit</Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <Input
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Symbol</label>
            <Input
              value={formData.symbol || ''}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Contract Address</label>
            <Input
              value={formData.contract_address || ''}
              onChange={(e) => setFormData({ ...formData, contract_address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Chain ID</label>
            <Input
              type="number"
              value={formData.chain_id?.toString() || ''}
              onChange={(e) => setFormData({ ...formData, chain_id: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Decimals</label>
            <Input
              type="number"
              value={formData.decimals?.toString() || ''}
              onChange={(e) => setFormData({ ...formData, decimals: Number(e.target.value) })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Is Whitelisted</label>
            <select
              className="border px-3 py-2 rounded w-full"
              value={formData.is_whitelisted?.toString() || ''}
              onChange={(e) => setFormData({ ...formData, is_whitelisted: e.target.value === 'true' })}
            >
              <option value="true">True</option>
              <option value="false">False</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Is Active</label>
            <select
              className="border px-3 py-2 rounded w-full"
              value={formData.is_active?.toString() || ''}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.value === 'true' })}
            >
              <option value="true">True</option>
              <option value="false">False</option>
            </select>
          </div>

          <div className="flex gap-4 mt-4">
            <Button onClick={handleUpdate}>Save</Button>
            <Button variant="outline" onClick={() => setEditing(false)}>
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="font-semibold">{label}:</span>
      <span>{value}</span>
    </div>
  );
}
