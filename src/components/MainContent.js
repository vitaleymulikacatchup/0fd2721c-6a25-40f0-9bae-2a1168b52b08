import React from 'react';
import ProfileHeader from './ProfileHeader';
import TweetList from './TweetList';

const MainContent = () => {
  return (
    <div className="flex-1 max-w-600 border-x border-gray-800">
      <ProfileHeader />
      <TweetList />
    </div>
  );
};

export default MainContent;