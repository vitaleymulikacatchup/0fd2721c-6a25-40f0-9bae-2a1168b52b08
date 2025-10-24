import React from 'react';
import { MessageCircle, Heart, ArrowRight, Upload, MapPin } from 'lucide-react';

const Tweet = ({ tweet }) => {
  const PlayButton = () => (
    <div className="play-button">
      <div className="play-icon">
        <div className="w-0 h-0 border-l-6 border-l-white border-y-4 border-y-transparent ml-1"></div>
      </div>
    </div>
  );

  return (
    <div className="border-b border-gray-800 p-4 tweet-hover">
      {tweet.isPinned && (
        <div className="flex items-center space-x-2 text-gray-500 text-sm mb-2 ml-12">
          <MapPin className="w-4 h-4" />
          <span>Pinned</span>
        </div>
      )}
      
      <div className="flex space-x-3">
        {/* Profile Picture */}
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
          <img 
            src="/images/google-logo.png" 
            alt="Google" 
            className="w-6 h-6 object-contain"
          />
        </div>

        {/* Tweet Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-bold text-white">Google</span>
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
            <span className="text-gray-500">@Google</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500">{tweet.timestamp}</span>
          </div>

          {/* Tweet Text */}
          <div className="text-white mb-3 leading-relaxed">
            {tweet.content}
          </div>

          {/* Media */}
          {tweet.media && (
            <div className="media-container mb-3 relative">
              <img 
                src={tweet.media.url} 
                alt="Tweet media" 
                className="w-full h-auto object-cover"
              />
              {tweet.media.type === 'video' && <PlayButton />}
            </div>
          )}

          {/* Engagement Stats */}
          <div className="flex items-center justify-between max-w-md text-gray-500">
            <div className="flex items-center space-x-2 hover:text-twitter-blue cursor-pointer group">
              <div className="p-2 rounded-full group-hover:bg-twitter-blue group-hover:bg-opacity-10">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-sm">{tweet.replies}</span>
            </div>
            
            <div className="flex items-center space-x-2 hover:text-green-500 cursor-pointer group">
              <div className="p-2 rounded-full group-hover:bg-green-500 group-hover:bg-opacity-10">
                <ArrowRight className="w-5 h-5" />
              </div>
              <span className="text-sm">{tweet.retweets}</span>
            </div>
            
            <div className="flex items-center space-x-2 hover:text-red-500 cursor-pointer group">
              <div className="p-2 rounded-full group-hover:bg-red-500 group-hover:bg-opacity-10">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-sm">{tweet.likes}</span>
            </div>
            
            <div className="flex items-center space-x-2 hover:text-twitter-blue cursor-pointer group">
              <div className="p-2 rounded-full group-hover:bg-twitter-blue group-hover:bg-opacity-10">
                <Upload className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tweet;