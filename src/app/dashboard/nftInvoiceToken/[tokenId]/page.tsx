'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { NFTInvoiceTokenService, OwnerResponse, InvoiceIdResponse, WhitelistStatusResponse, TxResponse, TokenURIResponse } from '@/services/nftInvoiceToken.service';
import { Button } from '@/components/ui/Button';
import { toast } from 'react-hot-toast';
import { Input } from '@/components/ui/Input';

export default function NFTTokenDetailPage() {
  // const { tokenId } = useParams();
  const params = useParams();

  const tokenId = params!.tokenId;

  const [owner, setOwner] = useState<OwnerResponse | null>(null);
  const [invoiceLink, setInvoiceLink] = useState<InvoiceIdResponse | null>(null);
  const [whitelist, setWhitelist] = useState<WhitelistStatusResponse | null>(null);
  const [uri, setUri] = useState<TokenURIResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [whAddress, setWhAddress] = useState('');

  useEffect(() => {
    async function fetchAll() {
      if (tokenId) {
        try {
          const [o, i, w, u] = await Promise.all([
            NFTInvoiceTokenService.getOwner(+tokenId),
            NFTInvoiceTokenService.getInvoiceId(+tokenId),
            NFTInvoiceTokenService.isWhitelisted(whAddress),
            NFTInvoiceTokenService.getTokenURI(+tokenId),
          ]);
          setOwner(o);
          setInvoiceLink(i);
          setWhitelist(w);
          setUri(u);
        } catch (e: any) {
          toast.error(e.message || 'Failed to load token details');
        }
      }
    }
    fetchAll();
  }, [tokenId, whAddress]);

  const processTx = async (fn: () => Promise<TxResponse | WhitelistStatusResponse>) => {
    setLoading(true);
    try {
      const res = await fn();

      console.log("The response we are getting is", res);
    //   toast.success(`Tx Success: ${res.tx_hash}`);
    } catch (e: any) {
      toast.error(e.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">NFT Token #{tokenId}</h1>

      {owner && <Detail label="Owner" value={owner.owner} />}
      {invoiceLink && <Detail label="Invoice ID" value={invoiceLink.invoice_id} />}
      {uri && <Detail label="Token URI" value={uri.token_uri} />}

      <div className="mt-4 space-y-4">
        <div>
          <label>Whitelist Address</label>
          <Input value={whAddress} onChange={e => setWhAddress(e.target.value)} placeholder="0x..." />
          <Button disabled={!whAddress} onClick={() => processTx(() => NFTInvoiceTokenService.isWhitelisted(whAddress))}>
            Check Whitelist
          </Button>
        </div>
        {whitelist !== null && <p>Whitelisted: {whitelist.is_whitelisted ? 'Yes' : 'No'}</p>}

        <div className="flex gap-2">
          <Button onClick={() => processTx(() => NFTInvoiceTokenService.addToWhitelist({ address: whAddress }))} disabled={!whAddress || loading}>
            Add to Whitelist
          </Button>
          <Button onClick={() => processTx(() => NFTInvoiceTokenService.removeFromWhitelist({ address: whAddress }))} disabled={!whAddress || loading}>
            Remove from Whitelist
          </Button>
        </div>

        <div className="flex gap-2">
          <Button onClick={() => processTx(() => NFTInvoiceTokenService.burn({ token_id: +tokenId! }))} disabled={loading}>
            Burn Token
          </Button>
        </div>
      </div>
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
