import React from 'react';
import Tweet from './Tweet';

const TweetList = () => {
  const tweets = [
    {
      id: 1,
      content: "Introducing Gemini, our most capable AI model yet. Built from the ground up to be multimodal, Gemini can reason across text, images, video, audio and code.",
      media: {
        type: 'video',
        url: '/images/gemini-video.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '2h',
      likes: '12.5K',
      retweets: '3.2K',
      replies: '1.8K',
      isPinned: true
    },
    {
      id: 2,
      content: "The magic of AI happening right before your eyes ✨",
      media: {
        type: 'image',
        url: '/images/ai-magic.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '4h',
      likes: '8.7K',
      retweets: '2.1K',
      replies: '945'
    },
    {
      id: 3,
      content: "From coral reefs to rainforests, explore the beauty of our planet with Google Earth 🌍",
      media: {
        type: 'image',
        url: '/images/earth-beauty.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '6h',
      likes: '15.2K',
      retweets: '4.3K',
      replies: '2.1K'
    },
    {
      id: 4,
      content: "The future of work is here. See how AI is transforming productivity across industries.",
      media: {
        type: 'image',
        url: '/images/future-work.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '8h',
      likes: '9.8K',
      retweets: '2.7K',
      replies: '1.3K'
    },
    {
      id: 5,
      content: "Dive deep into the ocean with Street View 🌊 Explore underwater worlds from the comfort of your home.",
      media: {
        type: 'video',
        url: '/images/ocean-dive.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '12h',
      likes: '18.9K',
      retweets: '5.4K',
      replies: '3.2K'
    },
    {
      id: 6,
      content: "Innovation never stops. Here's a glimpse into our latest research breakthroughs.",
      media: {
        type: 'image',
        url: '/images/research.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '1d',
      likes: '11.4K',
      retweets: '3.8K',
      replies: '1.9K'
    },
    {
      id: 7,
      content: "Quantum computing is getting closer to reality. See how we're pushing the boundaries of what's possible.",
      media: {
        type: 'image',
        url: '/images/quantum.jpg',
        aspectRatio: '16:9'
      },
      timestamp: '1d',
      likes: '22.1K',
      retweets: '7.2K',
      replies: '4.5K'
    }
  ];

  return (
    <div>
      {tweets.map(tweet => (
        <Tweet key={tweet.id} tweet={tweet} />
      ))}
    </div>
  );
};

export default TweetList;