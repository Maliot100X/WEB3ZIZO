import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { User, Coins, TrendingUp, Users, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFarcaster } from '../contexts/FarcasterContext';

const Profile = () => {
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [createdCoins, setCreatedCoins] = useState<any[]>([]);
  const [heldCoins, setHeldCoins] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { context, requestContext } = useFarcaster();

  useEffect(() => {
    // If host provided context, use it
    if (context) {
      loadProfile(context);
    } else {
      requestContext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [context]);

  const loadProfile = async (ctx: any) => {
    setIsLoading(true);
    try {
      // In production, query Neynar for Farcaster profile and on-chain indexers for earnings and coins
      const mockProfile = {
        fid: ctx?.fid ?? 123,
        username: ctx?.username ?? 'alice',
        displayName: ctx?.displayName ?? 'Alice Cooper',
        pfpUrl: ctx?.pfpUrl ?? 'https://placehold.co/150x150',
        bio: 'Building the future of social finance 🚀',
        followers: 1234,
        following: 567,
        custodyAddress: ctx?.custodyAddress ?? '0x1234567890123456789012345678901234567890'
      };

      const mockStats = {
        totalEarnings: 2.45,
        coinsCreated: 8,
        coinsHeld: 23,
        totalVolume: 45600
      };

      const mockCreatedCoins = [
        {
          symbol: 'ALICE',
          name: 'Alice Coin',
          price: 0.0234,
          volume24h: 12500,
          holders: 89,
          change24h: 15.6,
          earnings: 0.89
        },
        {
          symbol: 'BUILD',
          name: 'Builder Coin',
          price: 0.0156,
          volume24h: 8900,
          holders: 67,
          change24h: -3.2,
          earnings: 0.34
        }
      ];

      const mockHeldCoins = [
        {
          symbol: 'BOB',
          name: 'Bob Coin',
          price: 0.0445,
          amount: 1250,
          value: 55.625,
          change24h: 28.9
        },
        {
          symbol: 'CHARLIE',
          name: 'Charlie Coin',
          price: 0.0189,
          amount: 890,
          value: 16.821,
          change24h: -5.4
        }
      ];

      setProfile(mockProfile);
      setStats(mockStats);
      setCreatedCoins(mockCreatedCoins);
      setHeldCoins(mockHeldCoins);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    if (price < 0.01) return `$${price.toFixed(6)}`;
    return `$${price.toFixed(4)}`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `$${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `$${(volume / 1000).toFixed(1)}K`;
    return `$${volume.toFixed(0)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-md mx-auto px-4 py-4 pb-20">
          <div className="animate-pulse">
            <div className="bg-white rounded-lg p-6 mb-4">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
              </div>
              <div className="h-4 bg-gray-200 rounded mb-4"></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-16 bg-gray-200 rounded"></div>
                <div className="h-16 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-md mx-auto px-4 py-4 pb-20">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-6 mb-4"
        >
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={profile.pfpUrl}
              alt={profile.displayName}
              className="w-20 h-20 rounded-full"
            />
            <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">{profile.displayName}</h1>
              <p className="text-gray-600">@{profile.username}</p>
              <div className="flex items-center space-x-1 mt-1">
                <span className="text-sm text-gray-500">FID: {profile.fid}</span>
                <button
                  onClick={() => window.open(`https://warpcast.com/${profile.username}`, '_blank')}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-gray-700 mb-4">{profile.bio}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{profile.followers.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-gray-900">{profile.following.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Following</div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-4 mb-4"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Trading Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-800">Total Earnings</span>
              </div>
              <div className="text-xl font-bold text-green-900">{stats.totalEarnings.toFixed(3)} ETH</div>
            </div>

            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Coins className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">Coins Created</span>
              </div>
              <div className="text-xl font-bold text-blue-900">{stats.coinsCreated}</div>
            </div>

            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <User className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Coins Held</span>
              </div>
              <div className="text-xl font-bold text-purple-900">{stats.coinsHeld}</div>
            </div>

            <div className="bg-orange-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-1">
                <Users className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-orange-800">Total Volume</span>
              </div>
              <div className="text-xl font-bold text-orange-900">{formatVolume(stats.totalVolume)}</div>
            </div>
          </div>
        </motion.div>

        {/* Created Coins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg p-4 mb-4"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Created Coins</h2>
          <div className="space-y-3">
            {createdCoins.map((coin, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{coin.symbol.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{coin.symbol}</div>
                    <div className="text-sm text-gray-600">{formatPrice(coin.price)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">+{coin.earnings.toFixed(3)} ETH</div>
                  <div className="text-sm text-gray-600">{coin.holders} holders</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Held Coins */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg p-4"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Coin Holdings</h2>
          <div className="space-y-3">
            {heldCoins.map((coin, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{coin.symbol.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{coin.symbol}</div>
                    <div className="text-sm text-gray-600">{coin.amount.toLocaleString()} coins</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">${coin.value.toFixed(2)}</div>
                  <div className={`text-sm ${coin.change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {coin.change24h >= 0 ? '+' : ''}{coin.change24h.toFixed(1)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;