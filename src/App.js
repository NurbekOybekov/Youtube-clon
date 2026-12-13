import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { VideoCard } from './components/VideoCard';
import { Categories } from './components/Categories';
import { Watch } from './pages/Watch';
import { Shorts } from './pages/Shorts';
import { Subscriptions } from './pages/Subscriptions';
import { History } from './pages/History';
import { Liked } from './pages/Liked';
import { categories, videos as fallbackVideos } from './data/mockData';
import { fetchVideos } from './services/api';
import { useTheme } from './context/ThemeContext';

function Home({ selectedCategory, onSelectCategory, videosList }) {
  return (
    <main className="flex-1 p-6 bg-white overflow-x-hidden">
      <Categories
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
        {videosList.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </main>
  );
}

function App() {
  const { darkMode } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Hammasi");
  const [searchQuery, setSearchQuery] = useState("");
  const [videosList, setVideosList] = useState(fallbackVideos);

  const [subscribedChannels, setSubscribedChannels] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("yt_subscribed_channels")) || [];
    } catch {
      return [];
    }
  });

  const [likedVideos, setLikedVideos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("yt_liked_videos")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("yt_subscribed_channels", JSON.stringify(subscribedChannels));
  }, [subscribedChannels]);

  useEffect(() => {
    localStorage.setItem("yt_liked_videos", JSON.stringify(likedVideos));
  }, [likedVideos]);

  useEffect(() => {
    const queryToFetch = searchQuery || selectedCategory;
    fetchVideos(queryToFetch)
      .then((data) => {
        if (data.length > 0) {
          setVideosList(data);
        }
      })
      .catch(() => {
        setVideosList(fallbackVideos);
      });
  }, [selectedCategory, searchQuery]);

  const handleToggleSubscribe = (channel) => {
    if (!channel?.name) return;
    setSubscribedChannels((prev) => {
      const exists = prev.some((item) => item.name === channel.name);
      if (exists) {
        return prev.filter((item) => item.name !== channel.name);
      }
      return [...prev, channel];
    });
  };

  const handleToggleLike = (video) => {
    if (!video?.id) return;
    setLikedVideos((prev) => {
      const exists = prev.some((item) => String(item.id) === String(video.id));
      if (exists) {
        return prev.filter((item) => String(item.id) !== String(video.id));
      }
      return [video, ...prev];
    });
  };

  const handleSearch = (text) => {
    setSearchQuery(text);
  };

  const handleSelectCategory = (category) => {
    setSearchQuery("");
    setSelectedCategory(category);
  };

  const handleResetHome = () => {
    setSearchQuery("");
    setSelectedCategory("Hammasi");
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark-mode bg-[#0f0f0f] text-white' : 'bg-white text-gray-900'}`}>
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onSearch={handleSearch}
        onResetHome={handleResetHome}
      />
      <div className="flex">
        <Sidebar isOpen={isSidebarOpen} />
        <Routes>
          <Route
            path="/"
            element={
              <Home
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
                videosList={videosList}
              />
            }
          />
          <Route path="/shorts" element={<Shorts />} />
          <Route
            path="/subscriptions"
            element={
              <Subscriptions
                subscribedChannels={subscribedChannels}
                onToggleSubscribe={handleToggleSubscribe}
              />
            }
          />
          <Route path="/history" element={<History />} />
          <Route path="/liked" element={<Liked likedVideos={likedVideos} />} />
          <Route
            path="/watch/:id"
            element={
              <Watch
                videosList={videosList}
                subscribedChannels={subscribedChannels}
                onToggleSubscribe={handleToggleSubscribe}
                likedVideos={likedVideos}
                onToggleLike={handleToggleLike}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
