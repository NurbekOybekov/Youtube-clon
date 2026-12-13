import React from 'react';
import { VideoCard } from '../components/VideoCard';

export const Liked = ({ likedVideos = [] }) => {
  return (
    <div className="flex-1 p-6 bg-white overflow-x-hidden">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Yoqqan videolar</h1>
      {likedVideos.length === 0 ? (
        <p className="text-gray-500 text-sm">
          Hali like bosilgan videolar yo'q. Video sahifasida "Like" tugmasini bosing.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {likedVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};
