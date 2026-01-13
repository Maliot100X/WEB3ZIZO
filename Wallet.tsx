import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import WalletConnect from '../components/WalletConnect';
import { Wallet as WalletIcon, TrendingUp, ArrowUpRight, ArrowDownLeft, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useFarcaster } from '../contexts/FarcasterContext';

const Wallet = () => {
  const [wallet, setWallet] = useState<any>(null);
  const [balance, setBalance] = useState<any>(null);
  const [earnings, setEarnings] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { context, sendTransaction, requestContext } = useFarcaster();

  useEffect(() => {
    // If provider gives a context, treat it as connected wallet
    if (context) {
      setWallet(context);
      loadWalletData(context);
    } else {
      // ask host for context
      requestContext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [context]);

  const loadWalletData = async (walletData: any) => {
    setIsLoading(true);
    try {
      // NOTE: production should query on-chain indexers (Alchemy / Neynar) for real balances/earnings.
      // Here we keep UI wiring and expect platform integration to replace mock data with live queries.
      const mockBalance = {
        eth: 1.234,
        usd: 2468.50
      };

      const mockEarnings = {
        total: 0.456,
        pending: 0.123,
        withdrawn: 0.333
      };

      const mockTransactions = [
        {
          id: '1',
          type: 'buy',
          coin: 'ALICE',
          amount: 0.05,
          timestamp: '2024-01-15T10:30:00Z',
          hash: '0x1234567890abcdef'
        },
        {
          id: '2',
          type: 'sell',
          coin: 'BOB',
          amount: 0.032,
          timestamp: '2024-01-15T09:15:00Z',
          hash: '0xabcdef1234567890'
        },
        {
          id: '3',
          type: 'earnings',
          coin: 'CHARLIE',
          amount: 0.018,
          timestamp: '2024-01-15T08:45:00Z',
          hash: '0x567890abcdef1234'
        }
      ];

      setBalance(mockBalance);
      setEarnings(mockEarnings);
      setTransactions(mockTransactions);
    } catch (error) {
      console.error('Failed to load wallet data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleWithdraw = async () => {
    if (!wallet?.custodyAddress) {
      toast.error('No custody address available to withdraw to');
      return;
    }

    try {
      const result = await sendTransaction({
        chainId: 8453,
        to: wallet.custodyAddress,
        data: '0x', // host should handle withdrawal ABI/data
        value: '0x0'
      });

      console.debug('Withdraw result', result);
      toast.success('Withdrawal initiated');
    } catch (error: any) {
      console.error('Withdrawal failed', error);
      toast.error(`Withdrawal failed: ${error?.message ?? 'unknown'}`);
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString();
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return <ArrowUpRight className="w-4 h-4 text-green-600" />;
      case 'sell':
        return <ArrowDownLeft className="w-4 h-4 text-red-600" />;
      case 'earnings':
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      default:
        return <WalletIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  if (!wallet) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-md mx-auto px-4 py-8 pb-20">
          <WalletConnect onConnect={setWallet} />
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-md mx-auto px-4 py-4 pb-20">
        {/* Wallet Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 mb-4"
        >
          <div className="flex items-center space-x-3 mb-4">
            <WalletIcon className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">Wallet</h1>
          </div>

          <div className="text-center mb-4">
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {balance?.eth?.toFixed?.(4) ?? '--'} ETH
            </div>
            <div className="text-lg text-gray-600">
              ${balance?.usd?.toLocaleString?.() ?? '--'}
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <span>Base Mainnet</span>
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Connected</span>
          </div>
        </motion.div>

        {/* Earnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-4 mb-4"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Creator Earnings</h2>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{earnings?.total?.toFixed?.(3) ?? '--'}</div>
              <div className="text-xs text-gray-600">Total</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-600">{earnings?.pending?.toFixed?.(3) ?? '--'}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{earnings?.withdrawn?.toFixed?.(3) ?? '--'}</div>
              <div className="text-xs text-gray-600">Withdrawn</div>
            </div>
          </div>

          <button
            onClick={handleWithdraw}
            disabled={!earnings?.pending || earnings.pending === 0}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Withdraw Earnings
          </button>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-4"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Transactions</h2>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-3 p-3 animate-pulse">
                  <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border">
                      {getTransactionIcon(tx.type)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 capitalize">
                        {tx.type} {tx.coin}
                      </div>
                      <div className="text-sm text-gray-600">
                        {formatTime(tx.timestamp)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`font-semibold ${
                      tx.type === 'sell' || tx.type === 'buy' 
                        ? tx.type === 'buy' ? 'text-red-600' : 'text-green-600'
                        : 'text-blue-600'
                    }`}>
                      {tx.type === 'buy' ? '-' : '+'}
                      {tx.amount.toFixed(3)} ETH
                    </div>
                    <button
                      onClick={() => window.open(`https://basescan.org/tx/${tx.hash}`, '_blank')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && transactions.length === 0 && (
            <div className="text-center py-8">
              <WalletIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">No transactions yet</p>
            </div>
          )}
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Wallet;