// // 'use client';

// // import { TokenCreate, TokenRead, TokenUpdate } from '@/schemas/token';
// // import { TokenService } from '@/services/token.service';
// // import { AlertTriangle, Loader2, Pencil, Plus, Save } from 'lucide-react';
// // import { useEffect, useState } from 'react';

// // export default function AdminTokenPage() {
// //   const [tokens, setTokens] = useState<TokenRead[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);
// //   const [editingId, setEditingId] = useState<string | null>(null);
// //   const [editData, setEditData] = useState<Partial<TokenUpdate>>({});
// //   const [creating, setCreating] = useState(false);

// //   useEffect(() => {
// //     const fetchTokens = async () => {
// //       try {
// //         const data = await TokenService.listTokens();
// //         console.log("Response is",data)
// //         setTokens(data);
// //       } catch (err: any) {
// //         setError(err.message || 'Failed to fetch tokens');
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchTokens();
// //   }, []);

// //   const handleStartEdit = (token: TokenRead) => {
// //     setEditingId(token.id);
// //     setEditData({
// //       name: token.name,
// //       symbol: token.symbol,
// //       decimals: token.decimals,
// //       chain_id: Number(token.chain_id),
// //     });
// //   };

// //   const handleEditChange = (key: keyof TokenUpdate, value: string | number) => {
// //     setEditData((prev) => ({ ...prev, [key]: value }));
// //   };

// //   const handleSave = async (id: string) => {
// //     try {
// //       const updated = await TokenService.updateToken(id, editData as TokenUpdate);
// //       setTokens((prev) => prev.map((t) => (t.id === id ? updated : t)));
// //       setEditingId(null);
// //     } catch (err: any) {
// //       alert(err.message || 'Failed to update token');
// //     }
// //   };

// //   const handleCreate = async () => {
// //     try {

// //       setCreating(true);
// //       const newToken: TokenCreate = {
// //         name: 'New Token',
// //         symbol: 'TKN',
// //         decimals: 18,
// //         chain_id: 1,
// //         address: "0x123456789abc",
// //         is_native: true
// //       };
// //       const created = await TokenService.createToken(newToken);
// //       setTokens((prev) => [...prev, created]);
// //     } catch (err: any) {
// //       alert(err.message || 'Failed to create token');
// //     }finally{

// //       setCreating(false);

// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-40 text-gray-600">
// //         <Loader2 className="animate-spin h-5 w-5 mr-2" />
// //         Loading tokens...
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="bg-red-100 text-red-700 p-4 rounded flex items-center gap-2">
// //         <AlertTriangle className="w-5 h-5" />
// //         {error}
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="max-w-5xl mx-auto px-4 py-8">
// //       <div className="flex justify-between items-center mb-6">
// //         <h1 className="text-2xl font-semibold">Token Management</h1>
// //         <button
// //           onClick={handleCreate}
// //           disabled={creating}
// //           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center"
// //         >
// //           <Plus className="w-4 h-4 mr-1" />
// //           Add Token
// //         </button>
// //       </div>

// //       <div className="overflow-x-auto border rounded">
// //         <table className="min-w-full table-auto text-sm text-left">
// //           <thead className="bg-gray-100 text-xs uppercase text-gray-700">
// //             <tr>
// //               <th className="px-4 py-3">Name</th>
// //               <th className="px-4 py-3">Symbol</th>
// //               <th className="px-4 py-3">Decimals</th>
// //               <th className="px-4 py-3">Chain ID</th>
// //               <th className="px-4 py-3">Address</th>
// //               <th className="px-4 py-3">Is Native</th>
// //               <th className="px-4 py-3">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {tokens.map((token) => (
// //               <tr key={token.id} className="border-t">
// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       value={editData.name || ''}
// //                       onChange={(e) => handleEditChange('name', e.target.value)}
// //                       className="border px-2 py-1 rounded w-full"
// //                     />
// //                   ) : (
// //                     token.name
// //                   )}
// //                 </td>
// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       value={editData.symbol || ''}
// //                       onChange={(e) => handleEditChange('symbol', e.target.value)}
// //                       className="border px-2 py-1 rounded w-full"
// //                     />
// //                   ) : (
// //                     token.symbol
// //                   )}
// //                 </td>
// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       type="number"
// //                       value={editData.decimals ?? ''}
// //                       onChange={(e) => handleEditChange('decimals', Number(e.target.value))}
// //                       className="border px-2 py-1 rounded w-20"
// //                     />
// //                   ) : (
// //                     token.decimals
// //                   )}
// //                 </td>


// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       type="text"
// //                       value={editData.chain_id ?? ''}
// //                       onChange={(e) => handleEditChange('address', e.target.value)}
// //                       className="border px-2 py-1 rounded w-24"
// //                     />
// //                   ) : (
// //                     token.contract_address
// //                   )}
// //                 </td>
// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       type="text"
// //                       value={editData.chain_id ?? ''}
// //                       onChange={(e) => handleEditChange('is_native', e.target.value)}
// //                       className="border px-2 py-1 rounded w-24"
// //                     />
// //                   ) : (
// //                     token.is_native
// //                   )}
// //                 </td>
// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <input
// //                       type="number"
// //                       value={editData.chain_id ?? ''}
// //                       onChange={(e) => handleEditChange('chain_id', Number(e.target.value))}
// //                       className="border px-2 py-1 rounded w-24"
// //                     />
// //                   ) : (
// //                     token.chain_id
// //                   )}
// //                 </td>



// //                 <td className="px-4 py-2">
// //                   {editingId === token.id ? (
// //                     <button
// //                       onClick={() => handleSave(token.id)}
// //                       className="text-green-600 hover:underline"
// //                     >
// //                       <Save className="w-4 h-4 inline mr-1" />
// //                       Save
// //                     </button>
// //                   ) : (
// //                     <button
// //                       onClick={() => handleStartEdit(token)}
// //                       className="text-gray-700 hover:text-black"
// //                     >
// //                       <Pencil className="w-4 h-4 inline mr-1" />
// //                       Edit
// //                     </button>
// //                   )}
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }



// 'use client';

// import { TokenCreate, TokenRead, TokenUpdate } from '@/schemas/token';
// import { TokenService } from '@/services/token.service';
// import { AlertTriangle, Loader2, Pencil, Plus, Save } from 'lucide-react';
// import { useEffect, useState } from 'react';

// export default function AdminTokenPage() {
//   const [tokens, setTokens] = useState<TokenRead[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [editData, setEditData] = useState<Partial<TokenUpdate>>({});
//   const [creating, setCreating] = useState(false);

//   useEffect(() => {
//     const fetchTokens = async () => {
//       try {
//         const data = await TokenService.listTokens();
//         setTokens(data);
//       } catch (err: any) {
//         setError(err.message || 'Failed to fetch tokens');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTokens();
//   }, []);

//   const handleStartEdit = (token: TokenRead) => {
//     setEditingId(token.id);
//     setEditData({
//       name: token.name,
//       symbol: token.symbol,
//       decimals: token.decimals,
//       contract_address: token.contract_address,
//       chain_id: token.chain_id,
//       is_native: token.is_native,
//       is_active: token.is_active,
//       is_whitelisted: token.is_whitelisted,
//       type: token.type,
//     });
//   };

//   const handleEditChange = (key: keyof TokenUpdate, value: string | number | boolean) => {
//     setEditData((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleSave = async (id: string) => {
//     try {
//       const updated = await TokenService.updateToken(id, editData as TokenUpdate);
//       setTokens((prev) => prev.map((t) => (t.id === id ? updated : t)));
//       setEditingId(null);
//     } catch (err: any) {
//       alert(err.message || 'Failed to update token');
//     }
//   };

//   const handleCreate = async () => {
//     try {
//       setCreating(true);
//       const newToken: TokenCreate = {
//         name: 'New Token',
//         symbol: 'TKN',
//         decimals: 18,
//         contract_address: '',
//         chain_id: 1,
//         is_native: false,
//         is_active: true,
//         is_whitelisted: false,
//         type: 'Invoice',
//       };
//       const created = await TokenService.createToken(newToken);
//       setTokens((prev) => [...prev, created]);
//     } catch (err: any) {
//       alert(err.message || 'Failed to create token');
//     } finally {
//       setCreating(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-40 text-gray-600">
//         <Loader2 className="animate-spin h-5 w-5 mr-2" />
//         Loading tokens...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-red-100 text-red-700 p-4 rounded flex items-center gap-2">
//         <AlertTriangle className="w-5 h-5" />
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-semibold">Token Management</h1>
//         <button
//           onClick={handleCreate}
//           disabled={creating}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm flex items-center"
//         >
//           <Plus className="w-4 h-4 mr-1" />
//           Add Token
//         </button>
//       </div>

//       <div className="overflow-x-auto border rounded">
//         <table className="min-w-full table-auto text-sm text-left">
//           <thead className="bg-gray-100 text-xs uppercase text-gray-700">
//             <tr>
//               <th className="px-4 py-3">Name</th>
//               <th className="px-4 py-3">Symbol</th>
//               <th className="px-4 py-3">Decimals</th>
//               <th className="px-4 py-3">Chain ID</th>
//               <th className="px-4 py-3">Contract Address</th>
//               <th className="px-4 py-3">Type</th>
//               <th className="px-4 py-3">Native</th>
//               <th className="px-4 py-3">Active</th>
//               <th className="px-4 py-3">Whitelisted</th>
//               <th className="px-4 py-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {tokens.map((token) => (
//               <tr key={token.id} className="border-t">
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       value={editData.name || ''}
//                       onChange={(e) => handleEditChange('name', e.target.value)}
//                       className="border px-2 py-1 rounded w-full"
//                     />
//                   ) : (
//                     token.name
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       value={editData.symbol || ''}
//                       onChange={(e) => handleEditChange('symbol', e.target.value)}
//                       className="border px-2 py-1 rounded w-full"
//                     />
//                   ) : (
//                     token.symbol
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="number"
//                       value={editData.decimals ?? ''}
//                       onChange={(e) => handleEditChange('decimals', Number(e.target.value))}
//                       className="border px-2 py-1 rounded w-20"
//                     />
//                   ) : (
//                     token.decimals
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="number"
//                       value={editData.chain_id ?? ''}
//                       onChange={(e) => handleEditChange('chain_id', Number(e.target.value))}
//                       className="border px-2 py-1 rounded w-24"
//                     />
//                   ) : (
//                     token.chain_id
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="text"
//                       value={editData.contract_address ?? ''}
//                       onChange={(e) => handleEditChange('contract_address', e.target.value)}
//                       className="border px-2 py-1 rounded w-full"
//                     />
//                   ) : (
//                     token.contract_address
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="text"
//                       value={editData.type ?? ''}
//                       onChange={(e) => handleEditChange('type', e.target.value)}
//                       className="border px-2 py-1 rounded w-full"
//                     />
//                   ) : (
//                     token.type
//                   )}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="checkbox"
//                       checked={!!editData.is_native}
//                       onChange={(e) => handleEditChange('is_native', e.target.checked)}
//                     />
//                   ) : token.is_native ? 'Yes' : 'No'}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="checkbox"
//                       checked={!!editData.is_active}
//                       onChange={(e) => handleEditChange('is_active', e.target.checked)}
//                     />
//                   ) : token.is_active ? 'Yes' : 'No'}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <input
//                       type="checkbox"
//                       checked={!!editData.is_whitelisted}
//                       onChange={(e) => handleEditChange('is_whitelisted', e.target.checked)}
//                     />
//                   ) : token.is_whitelisted ? 'Yes' : 'No'}
//                 </td>
//                 <td className="px-4 py-2">
//                   {editingId === token.id ? (
//                     <button
//                       onClick={() => handleSave(token.id)}
//                       className="text-green-600 hover:underline"
//                     >
//                       <Save className="w-4 h-4 inline mr-1" />
//                       Save
//                     </button>
//                   ) : (
//                     <button
//                       onClick={() => handleStartEdit(token)}
//                       className="text-gray-700 hover:text-black"
//                     >
//                       <Pencil className="w-4 h-4 inline mr-1" />
//                       Edit
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


// src/app/dashboard/tokens/page.tsx
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { TokenService } from '@/services/token.service';
import { TokenRead } from '@/schemas/token';
import { toast } from 'react-hot-toast';

export default function TokenListPage() {
  const [tokens, setTokens] = useState<TokenRead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTokens() {
      try {
        const data = await TokenService.listTokens();
        setTokens(data);
      } catch (err: any) {
        toast.error(err.message || 'Failed to load tokens');
      } finally {
        setLoading(false);
      }
    }

    fetchTokens();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Tokens</h1>
        <Link href="/admin/token/createToken" className="btn btn-primary">
          + Add Token
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : tokens.length === 0 ? (
        <p>No tokens found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tokens.map((token) => (
            <Link
              key={token.id}
              href={`/admin/token/${token.id}`}
              className="border p-4 rounded hover:shadow transition"
            >
              <h2 className="text-lg font-semibold">{token.name}</h2>
              <p className="text-sm text-gray-600">{token.symbol}</p>
              <p className="text-sm text-gray-500">Chain ID: {token.chain_id}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
