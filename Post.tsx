import React from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import CreatePost from '../components/CreatePost';

const Post = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-md mx-auto px-4 py-4 pb-20">
        <CreatePost />
      </main>

      <BottomNav />
    </div>
  );
};

export default Post;