import React from 'react';
import { Link } from 'react-router-dom';

export const VideoCard = ({ video }) => {
  return (
    <Link to={`/watch/${video.id}`} className="flex flex-col cursor-pointer group">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gray-100">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </span>
      </div>

      <div className="flex gap-3 mt-3">
        <img 
          src={video.avatar} 
          alt={video.channel} 
          className="w-9 h-9 rounded-full object-cover shrink-0"
        />
        <div className="flex flex-col">
          <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 leading-snug">
            {video.title}
          </h3>
          <span className="text-xs text-gray-600 mt-1 hover:text-gray-900">
            {video.channel}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <span>{video.views} ko'rish</span>
            <span>•</span>
            <span>{video.time}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

