import { TonConnectButton, useTonAddress, useTonConnectUI } from '@tonconnect/ui-react';
import { Wallet2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { shortenAddress } from '@/lib/utils';

export function WalletConnect() {
  const address = useTonAddress();
  const [tonConnectUI] = useTonConnectUI();

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-2">
      <div className="hidden items-center gap-2 px-2 text-sm text-slate-300 sm:flex">
        <Wallet2 className="h-4 w-4 text-teal-300" />
        <span>{shortenAddress(address)}</span>
        {address && <Badge>TON · demo balance 128.4</Badge>}
      </div>

      {address ? (
        <button
          className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
          onClick={() => tonConnectUI.disconnect()}
        >
          Disconnect
        </button>
      ) : (
        <TonConnectButton />
      )}
    </div>
  );
}
