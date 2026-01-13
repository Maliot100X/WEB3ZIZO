import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import PostCard from '../components/PostCard';
import { Users, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const Following = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    loadFollowingFeed();
  }, []);

  const loadFollowingFeed = async () => {
    setIsLoading(true);
    try {
      // Simulate API call to load following feed
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock following posts (subset of global feed)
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
        }
      ];
      
      setPosts(mockPosts);
      setFollowingCount(42);
    } catch (error) {
      console.error('Failed to load following feed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-md mx-auto px-4 py-4 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Following</h1>
            <div className="flex items-center space-x-2 text-gray-600">
              <Users className="w-4 h-4" />
              <span>{followingCount} following</span>
            </div>
          </div>
          <button
            onClick={loadFollowingFeed}
            className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="space-y-4">
            {[1, 2].map((i) => (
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
        {!isLoading && posts.length > 0 && (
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
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts from following</h3>
            <p className="text-gray-600 mb-4">Follow more people to see their coin posts here</p>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Discover Posts
            </button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Following;