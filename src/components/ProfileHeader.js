import React from 'react';
import { ArrowLeft, Calendar, ExternalLink } from 'lucide-react';

const ProfileHeader = () => {
  return (
    <div>
      {/* Header with back button */}
      <div className="sticky top-0 bg-black bg-opacity-80 backdrop-blur-md border-b border-gray-800 p-4">
        <div className="flex items-center space-x-4">
          <ArrowLeft className="w-5 h-5 cursor-pointer hover:bg-gray-900 hover:bg-opacity-50 rounded-full p-1 w-8 h-8" />
          <div>
            <h1 className="text-xl font-bold">Google</h1>
            <p className="text-gray-500 text-sm">76.8K posts</p>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="h-48 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 relative">
        <img 
          src="/images/google-cover.jpg" 
          alt="Google Cover" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Info */}
      <div className="px-4 pb-4">
        {/* Profile Picture */}
        <div className="relative -mt-16 mb-4">
          <div className="w-32 h-32 rounded-full border-4 border-black bg-white flex items-center justify-center">
            <img 
              src="/images/google-logo.png" 
              alt="Google" 
              className="w-20 h-20 object-contain"
            />
          </div>
          <button className="absolute top-4 right-0 follow-button">
            Follow
          </button>
        </div>

        {/* Profile Details */}
        <div className="space-y-3">
          <div>
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <span>Google</span>
              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </h2>
            <p className="text-gray-500">@Google</p>
          </div>

          <p className="text-white">
            Google unfiltered—sometimes with filters.
          </p>

          <div className="flex items-center space-x-4 text-gray-500 text-sm">
            <div className="flex items-center space-x-1">
              <ExternalLink className="w-4 h-4" />
              <span>google.com</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>Joined March 2009</span>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-sm">
            <div>
              <span className="font-bold text-white">1</span>
              <span className="text-gray-500 ml-1">Following</span>
            </div>
            <div>
              <span className="font-bold text-white">27.6M</span>
              <span className="text-gray-500 ml-1">Followers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-800">
        <div className="flex">
          <div className="flex-1 text-center py-4 border-b-2 border-twitter-blue text-twitter-blue font-semibold cursor-pointer">
            Posts
          </div>
          <div className="flex-1 text-center py-4 text-gray-500 hover:bg-gray-900 hover:bg-opacity-50 cursor-pointer">
            Replies
          </div>
          <div className="flex-1 text-center py-4 text-gray-500 hover:bg-gray-900 hover:bg-opacity-50 cursor-pointer">
            Media
          </div>
          <div className="flex-1 text-center py-4 text-gray-500 hover:bg-gray-900 hover:bg-opacity-50 cursor-pointer">
            Likes
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;