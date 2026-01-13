import React, { useState } from 'react';
import { Wallet, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFarcaster } from '../contexts/FarcasterContext';

interface WalletConnectProps {
  onConnect: (wallet: any) => void;
}

const WalletConnect: React.FC<WalletConnectProps> = ({ onConnect }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const { context, requestContext } = useFarcaster();

  const connectWallet = async (walletType: string) => {
    setIsConnecting(true);
    try {
      if (walletType === 'farcaster') {
        // Request host context; host will send back farcaster-context message
        requestContext();
        // No immediate return payload — consumer components should react to context changes
        return;
      }

      if (walletType === 'metamask' && (window as any).ethereum) {
        try {
          const accounts = await (window as any).ethereum.request({
            method: 'eth_requestAccounts'
          });

          await (window as any).ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: '0x2105' }], // Base mainnet chainId
          });

          onConnect({ address: accounts[0], type: 'metamask' });
        } catch (err) {
          console.error('MetaMask connection failed', err);
        }
      }
    } catch (error) {
      console.error('Wallet connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  if (context) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-200 rounded-lg p-4"
      >
        <div className="flex items-center space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <h3 className="font-semibold text-green-900">Connected</h3>
            <p className="text-sm text-green-700">
              {context.displayName} (@{context.username})
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Wallet className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">Connect Wallet</h2>
        <p className="text-gray-600">Connect your wallet to start trading coins</p>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => connectWallet('farcaster')}
          disabled={isConnecting}
          className="w-full flex items-center justify-center space-x-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          <span>Farcaster Embedded Wallet</span>
          <span className="text-xs bg-purple-500 px-2 py-1 rounded">Recommended</span>
        </button>

        <button
          onClick={() => connectWallet('metamask')}
          disabled={isConnecting}
          className="w-full flex items-center justify-center space-x-3 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          <span>MetaMask</span>
        </button>
      </div>

      <div className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg">
        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <div className="text-sm text-blue-800">
          <p className="font-medium mb-1">Base Mainnet Required</p>
          <p>Make sure your wallet is connected to Base mainnet for real trading.</p>
        </div>
      </div>
    </div>
  );
};

export default WalletConnect;