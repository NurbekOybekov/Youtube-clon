import React from 'react';

export const Shorts = () => {
  const shortsVideos = [
    { id: 1, title: "React'da useEffect hookini to'g'ri ishlatish", views: "45K", thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&auto=format&fit=crop&q=60" },
    { id: 2, title: "Tailwind flexbox sirlari #shorts", views: "12K", thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=400&auto=format&fit=crop&q=60" },
    { id: 3, title: "JavaScript ES2026 yangiliklari", views: "88K", thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=60" },
    { id: 4, title: "1 daqiqada VS Code tezkor tugmalari", views: "95K", thumbnail: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop&q=60" },
    { id: 5, title: "Dasturchilar hayotidan hazillar", views: "150K", thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=60" }
  ];

  return (
    <div className="flex-1 p-6 bg-white overflow-x-hidden max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Shorts</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {shortsVideos.map((video) => (
          <div key={video.id} className="flex flex-col cursor-pointer group">
            <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-gray-100 shadow-md">
              <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" />
            </div>
            <h3 className="font-semibold text-sm text-gray-900 mt-2 line-clamp-2">{video.title}</h3>
            <span className="text-xs text-gray-500 mt-0.5">{video.views} ko'rish</span>
          </div>
        ))}
      </div>
    </div>
  );
};