import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { videos as fallbackVideos } from '../data/mockData';

export const Watch = ({
  videosList = fallbackVideos,
  subscribedChannels = [],
  onToggleSubscribe,
  likedVideos = [],
  onToggleLike,
}) => {
  const { id } = useParams();
  const currentVideo =
    videosList.find((v) => String(v.id) === String(id)) || {
      id,
      title: "Video",
      channel: "YouTube",
      views: "—",
      time: "",
      avatar: "",
      description: "",
      embedUrl: `https://www.youtube.com/embed/${id}`
    };

  const relatedVideos = videosList.filter((v) => String(v.id) !== String(currentVideo.id));
  const playerSrc =
    currentVideo.embedUrl || `https://www.youtube.com/embed/${currentVideo.id}`;

  const isSubscribed = subscribedChannels.some((ch) => ch.name === currentVideo.channel);
  const isLiked = likedVideos.some((v) => String(v.id) === String(currentVideo.id));

  return (
    <div className="flex flex-col lg:flex-row px-6 py-4 gap-6 max-w-[1800px] mx-auto">
      <div className="flex-1">
        <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative shadow-lg">
          <iframe
            src={playerSrc}
            title={currentVideo.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h1 className="text-xl font-bold text-gray-900 mt-3">
          {currentVideo.title}
        </h1>

        <div className="flex items-center justify-between mt-3 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            {currentVideo.avatar && (
              <img
                src={currentVideo.avatar}
                alt={currentVideo.channel}
                className="w-11 h-11 rounded-full object-cover"
              />
            )}
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">{currentVideo.channel}</h3>
              <span className="text-xs text-gray-500">
                {isSubscribed ? "Obuna bo'lingansiz" : "YouTube kanal"}
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                onToggleSubscribe &&
                onToggleSubscribe({
                  name: currentVideo.channel,
                  avatar: currentVideo.avatar || "",
                })
              }
              className={`ml-4 text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-pointer ${
                isSubscribed
                  ? "bg-gray-200 text-gray-900 hover:bg-gray-300"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {isSubscribed ? "Obuna bo'lingan" : "Obuna bo'lish"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLike && onToggleLike(currentVideo)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                isLiked
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              <svg className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                />
              </svg>
              <span>{isLiked ? "Yoqdi" : "Like"}</span>
            </button>
          </div>
        </div>

        <div className="bg-gray-100 rounded-xl p-3 mt-4 text-sm text-gray-800">
          <div className="flex gap-3 font-semibold mb-1">
            <span>{currentVideo.views} ko'rish</span>
            <span>{currentVideo.time}</span>
          </div>
          <p className="leading-relaxed whitespace-pre-line">
            {currentVideo.description || "Video tavsifi mavjud emas."}
          </p>
        </div>
      </div>

      <div className="w-full lg:w-[400px] flex flex-col gap-3">
        <h2 className="font-bold text-gray-900 text-lg mb-1">Tavsiya etilganlar</h2>
        {relatedVideos.map((video) => (
          <Link to={`/watch/${video.id}`} key={video.id} className="flex gap-2 group cursor-pointer">
            <div className="w-40 aspect-video rounded-xl overflow-hidden bg-gray-100 shrink-0 relative">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col">
              <h4 className="font-semibold text-xs text-gray-900 line-clamp-2 leading-snug group-hover:text-blue-600">
                {video.title}
              </h4>
              <span className="text-[11px] text-gray-600 mt-1">{video.channel}</span>
              <span className="text-[11px] text-gray-600">{video.time}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
