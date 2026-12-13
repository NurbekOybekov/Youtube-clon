import React from 'react';

export const Subscriptions = ({ subscribedChannels = [], onToggleSubscribe }) => {
  return (
    <div className="flex-1 p-6 bg-white overflow-x-hidden max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Obuna bo'lingan kanallar</h1>
      {subscribedChannels.length === 0 ? (
        <p className="text-gray-500 text-sm">
          Hali hech qaysi kanalga obuna bo'lmagansiz. Videoni ochib "Obuna bo'lish" tugmasini bosing.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {subscribedChannels.map((channel, index) => (
            <div
              key={`${channel.name}-${index}`}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100"
            >
              <div className="flex items-center gap-4">
                {channel.avatar && (
                  <img
                    src={channel.avatar}
                    alt={channel.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                )}
                <div>
                  <h3 className="font-semibold text-gray-900 text-base">{channel.name}</h3>
                  <span className="text-sm text-gray-500">Obuna bo'lingan kanal</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleSubscribe && onToggleSubscribe(channel)}
                className="bg-gray-200 text-gray-800 text-sm font-medium px-5 py-2 rounded-full hover:bg-gray-300 cursor-pointer"
              >
                Obuna bo'lingan
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};