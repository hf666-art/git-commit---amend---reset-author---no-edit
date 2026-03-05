"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "music-builder-favorites";

export interface FavoriteItem {
  id: string;
  addedAt: number;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从 localStorage 加载收藏
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch {
        setFavorites([]);
      }
    }
    setIsLoaded(true);
  }, []);

  // 持久化到 localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, isLoaded]);

  // 切换收藏状态
  const toggleFavorite = useCallback((songId: string) => {
    setFavorites((prev) => {
      const exists = prev.find((item) => item.id === songId);
      if (exists) {
        return prev.filter((item) => item.id !== songId);
      }
      return [...prev, { id: songId, addedAt: Date.now() }];
    });
  }, []);

  // 检查是否已收藏
  const isFavorite = useCallback(
    (songId: string) => favorites.some((item) => item.id === songId),
    [favorites]
  );

  // 获取收藏 ID 列表
  const favoriteIds = favorites.map((item) => item.id);

  // 获取收藏详情（含时间）
  const favoritesWithTime = favorites;

  return {
    favoriteIds,
    favorites: favoritesWithTime,
    toggleFavorite,
    isFavorite,
    isLoaded,
  };
}
