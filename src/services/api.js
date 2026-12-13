const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

export const fetchVideos = async (category = "Hammasi") => {
  if (!API_KEY) {
    throw new Error("REACT_APP_YOUTUBE_API_KEY topilmadi (.env faylni tekshiring)");
  }

  const query = category === "Hammasi" ? "dasturlash react javascript" : category;
  const url = `${BASE_URL}/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(query)}&key=${API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("YouTube API xatoligi");
  }

  const data = await response.json();
  const items = Array.isArray(data.items) ? data.items : [];

  return items.map((item) => {
    const videoId = item.id?.videoId;
    const snippet = item.snippet || {};
    return {
      id: videoId,
      title: snippet.title || "Nomsiz video",
      channel: snippet.channelTitle || "Kanal",
      views: "—",
      time: snippet.publishedAt ? snippet.publishedAt.slice(0, 10) : "",
      duration: "",
      category: category,
      thumbnail:
        snippet.thumbnails?.high?.url ||
        snippet.thumbnails?.medium?.url ||
        snippet.thumbnails?.default?.url ||
        "",
      avatar:
        snippet.thumbnails?.default?.url ||
        "",
      description: snippet.description || "",
      embedUrl: videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : ""
    };
  }).filter((v) => v.id);
};
