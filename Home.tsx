import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import PostCard from '../components/PostCard';
import { RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadFeed();
  }, []);

  const loadFeed = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to load posts with coin data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockPosts = [
        {
          id: '1',
          author: {
            fid: 123,
            username: 'alice',
            displayName: 'Alice Cooper',
            pfpUrl: 'https://placehold.co/150x150'
          },
          content: 'Just launched my new project! Building the future of decentralized social media 🚀',
          timestamp: '2h ago',
          coin: {
            address: '0x1234567890123456789012345678901234567890',
            symbol: 'ALICE',
            price: 0.0234,
            volume24h: 12500,
            holders: 89,
            change24h: 15.6,
            marketCap: 45600
          },
          boosts: 23
        },
        {
          id: '2',
          author: {
            fid: 456,
            username: 'bob',
            displayName: 'Bob Builder',
            pfpUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
          },
          content: 'GM everyone! Today feels like a great day to build something amazing. What are you working on?',
          timestamp: '4h ago',
          coin: {
            address: '0x2345678901234567890123456789012345678901',
            symbol: 'BOB',
            price: 0.0156,
            volume24h: 8900,
            holders: 67,
            change24h: -3.2,
            marketCap: 23400
          },
          boosts: 12
        },
        {
          id: '3',
          author: {
            fid: 789,
            username: 'charlie',
            displayName: 'Charlie Dev',
            pfpUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          },
          content: 'Web3 is eating the world. The next wave of innovation is happening right here on Farcaster 🌊',
          timestamp: '6h ago',
          coin: {
            address: '0x3456789012345678901234567890123456789012',
            symbol: 'CHARLIE',
            price: 0.0445,
            volume24h: 34200,
            holders: 156,
            change24h: 28.9,
            marketCap: 89300
          },
          boosts: 45
        }
      ];
      
      setPosts(mockPosts);
    } catch (error) {
      console.error('Failed to load feed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadFeed();
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-md mx-auto px-4 py-4 pb-20">
        {/* Header with refresh */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Global Feed</h1>
            <p className="text-gray-600">Latest posts with tradable coins</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        )}

        {/* Posts */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </motion.div>
        )}

        {/* Empty State */}
        {!isLoading && posts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts yet</h3>
            <p className="text-gray-600 mb-4">Be the first to create a post with a coin!</p>
            <button
              onClick={handleRefresh}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Refresh Feed
            </button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Home;