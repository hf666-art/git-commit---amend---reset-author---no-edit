"use client";

import { useState, useMemo, useEffect } from "react";
import { songs } from "@/data/songs";
import { useFavorites } from "@/hooks/useFavorites";

// 筛选选项
const moodOptions = ["全部", "治愈", "平静", "愉悦", "忧郁", "浪漫", "怀旧", "激励", "激昂"];
const genreOptions = ["全部", "流行", "民谣", "摇滚", "电子", "乡村", "拉丁"];
const sceneOptions = ["全部", "白天", "夜晚", "旅行"];

// 骨架卡片组件
function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-200" />
      <div className="p-3">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2" />
        <div className="flex gap-1">
          <div className="h-5 bg-gray-200 rounded w-12" />
          <div className="h-5 bg-gray-200 rounded w-12" />
        </div>
      </div>
    </div>
  );
}

export default function RecommendPage() {
  const [mood, setMood] = useState("全部");
  const [genre, setGenre] = useState("全部");
  const [scene, setScene] = useState("全部");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { favoriteIds, toggleFavorite, isFavorite } = useFavorites();

  // 模拟首次加载延迟
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // 筛选后的歌曲
  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      const matchMood = mood === "全部" || song.mood === mood;
      const matchGenre = genre === "全部" || song.genre === genre;
      const matchScene = scene === "全部" || song.scene === scene;
      const matchSearch =
        search === "" ||
        song.title.includes(search) ||
        song.artist.includes(search);
      return matchMood && matchGenre && matchScene && matchSearch;
    });
  }, [mood, genre, scene, search]);

  // 播放占位函数
  const handlePlay = (songTitle: string) => {
    console.log("播放:", songTitle);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">为你推荐</h1>

      {/* 搜索框 */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="搜索歌曲或歌手..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* 筛选栏 */}
      <div className="flex flex-wrap gap-4 mb-6">
        {/* 心情筛选 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">心情:</span>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {moodOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 流派筛选 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">流派:</span>
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {genreOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 场景筛选 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">场景:</span>
          <select
            value={scene}
            onChange={(e) => setScene(e.target.value)}
            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {sceneOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* 结果数量 */}
        <div className="flex items-center ml-auto text-sm text-gray-500">
          共 {filteredSongs.length} 首
        </div>
      </div>

      {/* 骨架加载 */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filteredSongs.length === 0 ? (
        /* 空状态 */
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg">没有找到匹配的歌曲</p>
          <p className="text-sm mt-1">试试调整筛选条件</p>
        </div>
      ) : (
        /* 歌曲卡片网格 */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredSongs.map((song) => {
            const favorited = isFavorite(song.id);
            return (
              <div
                key={song.id}
                className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* 封面图 */}
                <div className="aspect-square bg-gray-200 relative group">
                  <img
                    src={song.cover}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                  {/* 播放按钮（悬浮） */}
                  <button
                    onClick={() => handlePlay(song.title)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-800 text-xl">
                      ▶
                    </span>
                  </button>
                  {/* 收藏按钮 */}
                  <button
                    onClick={() => toggleFavorite(song.id)}
                    className={`absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center transition-colors ${
                      favorited
                        ? "text-red-500"
                        : "text-gray-600 hover:text-red-500"
                    }`}
                    title={favorited ? "取消收藏" : "收藏"}
                  >
                    {favorited ? "♥" : "♡"}
                  </button>
                </div>

                {/* 歌曲信息 */}
                <div className="p-3">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {song.title}
                  </h3>
                  <p className="text-sm text-gray-600 truncate">{song.artist}</p>

                  {/* 标签 */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                      {song.genre}
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                      {song.mood}
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded">
                      {song.language}
                    </span>
                  </div>

                  {/* 推荐理由 */}
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                    💡 {song.reason}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
