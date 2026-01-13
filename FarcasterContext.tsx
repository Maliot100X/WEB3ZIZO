// Centralized Farcaster host integration and helper hook
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export type FarcasterContextPayload = {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  custodyAddress?: string;
  verifiedAddresses?: string[];
};

type TxRequest = {
  id: string;
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
};

type FarcasterContextType = {
  context: FarcasterContextPayload | null;
  requestContext: () => void;
  sendTransaction: (payload: { chainId: number; to: string; data: string; value?: string }) => Promise<any>;
  share: (payload: { text: string; embeds?: { url: string }[] }) => void;
};

const FarcasterCtx = createContext<FarcasterContextType | undefined>(undefined);

export const FarcasterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [context, setContext] = useState<FarcasterContextPayload | null>(null);
  const pendingTxs = useRef<Record<string, TxRequest>>({});

  useEffect(() => {
    // Request Farcaster context on mount (mandatory)
    requestContext();

    const handleMessage = (event: MessageEvent) => {
      if (!event?.data) return;

      const { type, payload } = event.data;

      // Hydrate farcaster context coming from host
      if (type === 'farcaster-context') {
        // payload may contain the context directly or under payload
        const ctx = payload ?? event.data;
        setContext(ctx);
      }

      // Wallet tx result handling (host convention)
      if (type === 'farcaster-wallet-transaction-result') {
        const { id, result, error } = payload ?? {};
        if (id && pendingTxs.current[id]) {
          const { resolve, reject } = pendingTxs.current[id];
          delete pendingTxs.current[id];
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      }

      // Generic host-provided notifications could be handled here
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestContext = () => {
    try {
      parent.postMessage({ type: 'get-farcaster-context' }, '*');
    } catch (e) {
      console.error('Failed to request farcaster context', e);
    }
  };

  const sendTransaction = async (payload: { chainId: number; to: string; data: string; value?: string }) => {
    const id = `tx_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;

    return new Promise((resolve, reject) => {
      // store pending
      pendingTxs.current[id] = { id, resolve, reject };

      try {
        parent.postMessage(
          {
            type: 'farcaster-wallet-send-transaction',
            payload: { id, ...payload },
          },
          '*'
        );
      } catch (err) {
        delete pendingTxs.current[id];
        reject(err);
      }

      // fallback timeout (2 minutes)
      setTimeout(() => {
        if (pendingTxs.current[id]) {
          delete pendingTxs.current[id];
          reject(new Error('Transaction response timed out'));
        }
      }, 2 * 60 * 1000);
    });
  };

  const share = (payload: { text: string; embeds?: { url: string }[] }) => {
    try {
      parent.postMessage({ type: 'farcaster-share', payload }, '*');
    } catch (e) {
      console.error('Failed to share via host', e);
    }
  };

  return (
    <FarcasterCtx.Provider value={{ context, requestContext, sendTransaction, share }}>
      {children}
    </FarcasterCtx.Provider>
  );
};

export const useFarcaster = (): FarcasterContextType => {
  const ctx = useContext(FarcasterCtx);
  if (!ctx) {
    throw new Error('useFarcaster must be used within a FarcasterProvider');
  }
  return ctx;
};