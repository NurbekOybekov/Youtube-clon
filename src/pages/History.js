import React from 'react';
import { videos } from '../data/mockData';
import { VideoCard } from '../components/VideoCard';

export const History = () => {
  const historyVideos = videos.slice(0, 4);

  return (
    <div className="flex-1 p-6 bg-white overflow-x-hidden">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Tomosha tarixi</h1>
        <button className="text-sm font-medium text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-full">
          Tarixni tozalash
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {historyVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};