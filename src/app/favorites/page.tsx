"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { songs } from "@/data/songs";
import { useFavorites } from "@/hooks/useFavorites";

type SortType = "time" | "name";

export default function FavoritesPage() {
  const { favorites, toggleFavorite, isLoaded } = useFavorites();
  const [sortBy, setSortBy] = useState<SortType>("time");

  // 获取收藏的歌曲详情
  const favoriteSongs = useMemo(() => {
    const items = songs.filter((song) =>
      favorites.some((fav) => fav.id === song.id)
    );

    if (sortBy === "time") {
      // 按收藏时间倒序（最新的在前）
      return items.sort((a, b) => {
        const aTime = favorites.find((f) => f.id === a.id)?.addedAt || 0;
        const bTime = favorites.find((f) => f.id === b.id)?.addedAt || 0;
        return bTime - aTime;
      });
    } else {
      // 按歌名 A-Z 排序
      return items.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    }
  }, [favorites, sortBy]);

  if (!isLoaded) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">我的收藏</h1>
        <p className="text-gray-500">加载中...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">我的收藏</h1>

      {favoriteSongs.length === 0 ? (
        /* 空状态 */
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🎵</div>
          <p className="text-lg text-gray-600">还没有收藏任何歌曲</p>
          <p className="text-sm text-gray-500 mt-1">去推荐页发现喜欢的音乐吧</p>
          <Link
            href="/recommend"
            className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            去发现音乐
          </Link>
        </div>
      ) : (
        <>
          {/* 排序切换 */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              共收藏 {favoriteSongs.length} 首歌曲
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">排序：</span>
              <button
                onClick={() => setSortBy("time")}
                className={
                  "px-3 py-1 text-sm rounded " +
                  (sortBy === "time"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100")
                }
              >
                收藏时间
              </button>
              <button
                onClick={() => setSortBy("name")}
                className={
                  "px-3 py-1 text-sm rounded " +
                  (sortBy === "name"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100")
                }
              >
                歌名 A-Z
              </button>
            </div>
          </div>

          {/* 收藏列表 */}
          <div className="space-y-3">
            {favoriteSongs.map((song) => (
              <div
                key={song.id}
                className="flex items-center gap-4 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                {/* 封面 */}
                <img
                  src={song.cover}
                  alt={song.title}
                  className="w-16 h-16 rounded object-cover flex-shrink-0"
                />

                {/* 歌曲信息 */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {song.title}
                  </h3>
                  <p className="text-sm text-gray-600 truncate">{song.artist}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                      {song.genre}
                    </span>
                    <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded">
                      {song.mood}
                    </span>
                  </div>
                </div>

                {/* 取消收藏按钮 */}
                <button
                  onClick={() => toggleFavorite(song.id)}
                  className="flex-shrink-0 px-4 py-2 text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  ♥ 已收藏
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
