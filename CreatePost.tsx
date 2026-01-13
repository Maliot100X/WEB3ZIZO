import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Coins } from 'lucide-react';
import { toast } from 'react-toastify';
import { useFarcaster } from '../contexts/FarcasterContext';

const postSchema = z.object({
  content: z.string().min(1, 'Post content is required').max(280, 'Post too long'),
  coinName: z.string().min(1, 'Coin name is required').max(50, 'Name too long'),
  coinSymbol: z.string().min(1, 'Symbol is required').max(10, 'Symbol too long').regex(/^[A-Z0-9]+$/, 'Invalid symbol format'),
});

type PostFormData = z.infer<typeof postSchema>;

const CreatePost = () => {
  const [isPosting, setIsPosting] = useState(false);
  const { sendTransaction, share } = useFarcaster();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors }
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      content: '',
      coinName: '',
      coinSymbol: ''
    }
  });

  const content = watch('content');
  const remainingChars = 280 - (content?.length || 0);

  const onSubmit = async (data: PostFormData) => {
    setIsPosting(true);
    try {
      // Send deploy transaction to the coin factory via host embedded wallet.
      // The UI forwards a request and the host is expected to provide ABI-encoded tx or UI to confirm parameters.
      const txResult = await sendTransaction({
        chainId: 8453,
        to: '0x0000000000000000000000000000000000000000', // Replace with real factory address in production; UI forwards as-is
        data: '0x', // ABI encoded createCoin(...) data should be provided by an upstream integration or pre-encoded
        value: '0x0',
      });

      // If host returns deployed coin address, use it for share
      const deployedAddress = txResult?.address ?? txResult?.contractAddress ?? null;

      share({
        text: data.content,
        embeds: [{ url: deployedAddress ? `https://coincast.app/coin/${deployedAddress}` : 'https://coincast.app' }]
      });

      toast.success('Post created and coin deploy requested');
      reset();
    } catch (error: any) {
      console.error('Failed to create post', error);
      toast.error(`Create post failed: ${error?.message ?? 'unknown'}`);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Coins className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">Create Post & Deploy Coin</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Post Content */}
        <div>
          <textarea
            {...register('content')}
            placeholder="What's happening? Your post will automatically create a tradable coin..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
          />
          <div className="flex justify-between items-center mt-2">
            {errors.content && (
              <span className="text-red-500 text-sm">{errors.content.message}</span>
            )}
            <span className={`text-sm ml-auto ${
              remainingChars < 20 ? 'text-red-500' : 'text-gray-500'
            }`}>
              {remainingChars} characters left
            </span>
          </div>
        </div>

        {/* Coin Details */}
        <div className="bg-gray-50 rounded-lg p-3 space-y-3">
          <h3 className="font-medium text-gray-900">Coin Details</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Coin Name
              </label>
              <input
                {...register('coinName')}
                type="text"
                placeholder="My Awesome Coin"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {errors.coinName && (
                <span className="text-red-500 text-xs">{errors.coinName.message}</span>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Symbol
              </label>
              <input
                {...register('coinSymbol')}
                type="text"
                placeholder="MAC"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
              />
              {errors.coinSymbol && (
                <span className="text-red-500 text-xs">{errors.coinSymbol.message}</span>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPosting}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>{isPosting ? 'Creating Post & Deploying Coin...' : 'Post & Deploy Coin'}</span>
        </button>
      </form>

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>How it works:</strong> Your post will be shared on Farcaster and a deploy request will be sent to the host wallet to create a tradable coin. The host is responsible for ABI-encoding and submitting on-chain transactions.
        </p>
      </div>
    </div>
  );
};

export default CreatePost;