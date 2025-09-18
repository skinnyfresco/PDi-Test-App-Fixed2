'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Page() {
  const [address, setAddress] = useState<string>('');
  const [chainIdHex, setChainIdHex] = useState<string>('');
  const [log, setLog] = useState<string>('');

  useEffect(() => {
    const eth = (typeof window !== 'undefined') ? (window as any).ethereum : undefined;
    if (!eth) return;
    if (eth.selectedAddress) setAddress(eth.selectedAddress);
    eth.request?.({ method: 'eth_chainId' }).then((cid:string)=> setChainIdHex(cid)).catch(()=>{});
    eth.on?.('accountsChanged', (accs: string[]) => setAddress(accs?.[0] || ''));
    eth.on?.('chainChanged', (cid: string) => setChainIdHex(cid));
  }, []);

  async function connectWallet() {
    try {
      const eth = (window as any).ethereum;
      if (!eth) { setLog('No wallet detected. Install MetaMask or Coinbase Wallet.'); return; }
      const accounts = await eth.request({ method: 'eth_requestAccounts' });
      setAddress(accounts?.[0] || '');
      const cid = await eth.request({ method: 'eth_chainId' });
      setChainIdHex(cid);
      setLog('Connected.');
    } catch (e:any) {
      setLog('Connect error: ' + (e?.message || String(e)));
    }
  }

  async function signMessage() {
    try {
      const eth = (window as any).ethereum;
      if (!eth) { setLog('No wallet detected'); return; }
      if (!address) { setLog('Connect wallet first'); return; }
      const msg = 'Hello from PDi Test App!';
      const sig = await eth.request({ method: 'personal_sign', params: [msg, address] });
      setLog('Signature: ' + sig);
    } catch (e:any) {
      setLog('Error: ' + (e?.message || String(e)));
    }
  }

  return (
    <div className="container">
      <div className="header">
        <Image src="/logo.png" alt="PDi logo" width={48} height={48} />
        <div>
          <h1>PDi (Pocket Dimension)</h1>
          <small className="muted">Base Mini App • Connect wallet & sign a test message</small>
          <div className="row" style={{gap:8, marginTop:6}}>
            <span className="badge">Node 20.18.0</span>
            <span className="badge">Next 14 • React 18</span>
            <span className="badge">No fragile deps</span>
          </div>
        </div>
        <div style={{marginLeft:'auto'}}>
          <button onClick={connectWallet}>Connect Wallet</button>
        </div>
      </div>

      <div className="card" style={{marginTop:16}}>
        <div className="row"><b>Connected:</b> <code>{address || '—'}</code></div>
        <div className="row"><b>Chain:</b> <code>{chainIdHex || '—'}</code></div>
        <div className="row" style={{marginTop:12}}>
          <button onClick={signMessage}>Sign Test Message</button>
        </div>
        {log && <pre style={{marginTop:12}}>{log}</pre>}
      </div>
    </div>
  );
}
