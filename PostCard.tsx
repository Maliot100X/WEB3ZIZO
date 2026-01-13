import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Share2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useFarcaster } from '../contexts/FarcasterContext';

interface PostCardProps {
  post: {
    id: string;
    author: {
      fid: number;
      username: string;
      displayName: string;
      pfpUrl: string;
    };
    content: string;
    timestamp: string;
    coin: {
      address: string;
      symbol: string;
      price: number;
      volume24h: number;
      holders: number;
      change24h: number;
      marketCap: number;
    };
    boosts: number;
  };
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { sendTransaction, share } = useFarcaster();

  const handleBuy = async () => {
    setIsLoading(true);
    try {
      // Prepare a transaction payload to the coin's contract or router.
      // The UI layer must only send encoded data provided by an on-chain integration layer.
      // Here we forward a transaction request to the host (embedded wallet).
      const result = await sendTransaction({
        chainId: 8453,
        to: post.coin.address,
        data: '0x', // UI leaves ABI-encoding to the integration layer / host or library that produces proper data
        value: '0x0', // buyers decide native value via the host UI; keep zero here for flexibility
      });

      // The host should return authority result (tx hash or receipt)
      toast.success('Buy / Boost transaction sent');
      console.debug('Buy result', result);
    } catch (error: any) {
      console.error('Failed to buy coin', error);
      toast.error(`Buy failed: ${error?.message ?? 'unknown'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    share({
      text: `Check out this coin: ${post.coin.symbol} 🚀`,
      embeds: [{ url: `https://coincast.app/coin/${post.coin.address}` }],
    });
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-200 rounded-lg p-4 mb-4"
    >
      {/* Author Header */}
      <div className="flex items-center space-x-3 mb-3">
        <img
          src={post.author.pfpUrl}
          alt={post.author.displayName}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-gray-900">{post.author.displayName}</span>
            <span className="text-gray-500 text-sm">@{post.author.username}</span>
          </div>
          <span className="text-gray-500 text-xs">{post.timestamp}</span>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-900 leading-relaxed">{post.content}</p>
      </div>

      {/* Coin Info */}
      <div className="bg-gray-50 rounded-lg p-3 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">{post.coin.symbol.charAt(0)}</span>
            </div>
            <span className="font-semibold text-gray-900">{post.coin.symbol}</span>
          </div>
          <div className="flex items-center space-x-1">
            {post.coin.change24h >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            <span className={`text-sm font-medium ${
              post.coin.change24h >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {post.coin.change24h >= 0 ? '+' : ''}{post.coin.change24h.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-gray-500 block">Price</span>
            <span className="font-semibold text-gray-900">{formatPrice(post.coin.price)}</span>
          </div>
          <div>
            <span className="text-gray-500 block">Volume</span>
            <span className="font-semibold text-gray-900">{formatVolume(post.coin.volume24h)}</span>
          </div>
          <div>
            <span className="text-gray-500 block">Holders</span>
            <span className="font-semibold text-gray-900">{post.coin.holders}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-3">
        <button
          onClick={handleBuy}
          disabled={isLoading}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          {isLoading ? 'Processing...' : 'Buy & Boost'}
        </button>

        <button
          onClick={handleShare}
          className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <Share2 className="w-4 h-4 text-gray-600" />
        </button>

        <button
          onClick={() => window.open(`https://basescan.org/address/${post.coin.address}`, '_blank')}
          className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ExternalLink className="w-4 h-4 text-gray-600" />
        </button>
      </div>

      {/* Boost Count */}
      {post.boosts > 0 && (
        <div className="flex items-center space-x-1 mt-3 pt-3 border-t border-gray-100">
          <Users className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-600">{post.boosts} boosts</span>
        </div>
      )}
    </motion.div>
  );
};

export default PostCard;