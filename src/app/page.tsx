import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero 区 */}
      <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          发现你的音乐世界
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          基于你的音乐品味，智能推荐你喜欢的歌曲
        </p>
        <Link
          href="/recommend"
          className="inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          发现好音乐
        </Link>
      </div>

      {/* 快捷入口 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <Link
          href="/recommend"
          className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center"
        >
          <div className="text-3xl mb-2">🎵</div>
          <h3 className="font-semibold text-gray-900">推荐音乐</h3>
          <p className="text-sm text-gray-500 mt-1">根据你的口味推荐</p>
        </Link>
        <Link
          href="/favorites"
          className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center"
        >
          <div className="text-3xl mb-2">❤️</div>
          <h3 className="font-semibold text-gray-900">我的收藏</h3>
          <p className="text-sm text-gray-500 mt-1">管理你喜欢的歌曲</p>
        </Link>
        <Link
          href="/about"
          className="p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center"
        >
          <div className="text-3xl mb-2">ℹ️</div>
          <h3 className="font-semibold text-gray-900">关于我们</h3>
          <p className="text-sm text-gray-500 mt-1">了解更多</p>
        </Link>
      </div>
    </div>
  );
}
