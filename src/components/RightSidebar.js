import React from 'react';
import { Search } from 'lucide-react';

const RightSidebar = () => {
  const trends = [
    { category: 'Technology', topic: 'Gemini AI', posts: '125K' },
    { category: 'Business', topic: 'Google Cloud', posts: '89K' },
    { category: 'Science', topic: 'Quantum Computing', posts: '67K' },
    { category: 'Technology', topic: 'Machine Learning', posts: '156K' }
  ];

  const suggestions = [
    { name: 'Sundar Pichai', handle: '@sundarpichai', verified: true },
    { name: 'Google AI', handle: '@GoogleAI', verified: true },
    { name: 'Google Cloud', handle: '@googlecloud', verified: true }
  ];

  return (
    <div className="w-80 p-4 space-y-4 hidden lg:block">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input 
          type="text" 
          placeholder="Search" 
          className="w-full bg-gray-900 text-white pl-12 pr-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-twitter-blue"
        />
      </div>

      {/* What's Happening */}
      <div className="bg-gray-900 rounded-2xl p-4">
        <h2 className="text-xl font-bold mb-4">What's happening</h2>
        <div className="space-y-3">
          {trends.map((trend, index) => (
            <div key={index} className="hover:bg-gray-800 p-2 rounded cursor-pointer">
              <p className="text-gray-500 text-sm">{trend.category} · Trending</p>
              <p className="font-bold">{trend.topic}</p>
              <p className="text-gray-500 text-sm">{trend.posts} posts</p>
            </div>
          ))}
        </div>
        <button className="text-twitter-blue hover:underline mt-4">Show more</button>
      </div>

      {/* Who to Follow */}
      <div className="bg-gray-900 rounded-2xl p-4">
        <h2 className="text-xl font-bold mb-4">Who to follow</h2>
        <div className="space-y-3">
          {suggestions.map((user, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-700 rounded-full"></div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-bold">{user.name}</span>
                    {user.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm">{user.handle}</p>
                </div>
              </div>
              <button className="follow-button">
                Follow
              </button>
            </div>
          ))}
        </div>
        <button className="text-twitter-blue hover:underline mt-4">Show more</button>
      </div>

      {/* Footer Links */}
      <div className="text-gray-500 text-sm space-y-2">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Cookie Policy</a>
          <a href="#" className="hover:underline">Accessibility</a>
          <a href="#" className="hover:underline">Ads info</a>
          <a href="#" className="hover:underline">More</a>
        </div>
        <p>© 2024 X Corp.</p>
      </div>
    </div>
  );
};

export default RightSidebar;