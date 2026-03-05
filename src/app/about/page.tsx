export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">关于 Music Builder</h1>

      {/* 版本信息 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">版本信息</h2>
        <div className="space-y-2 text-gray-600">
          <p>
            <span className="font-medium">当前版本：</span>v1.0.0
          </p>
          <p>
            <span className="font-medium">最后更新：</span>2026-03-05
          </p>
        </div>
      </div>

      {/* 功能简介 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">功能简介</h2>
        <ul className="space-y-2 text-gray-600">
          <li>• 🎵 智能音乐推荐 - 基于你的音乐品味推荐喜欢的歌曲</li>
          <li>• ❤️ 收藏管理 - 一键收藏喜欢的音乐</li>
          <li>• 🔍 多种筛选 - 按心情、流派、场景快速筛选</li>
          <li>• 📱 响应式设计 - 支持手机、平板、电脑访问</li>
          <li>• 💾 本地存储 - 数据保存在浏览器本地</li>
        </ul>
      </div>

      {/* 技术栈 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">技术栈</h2>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
            Next.js
          </span>
          <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm">
            TypeScript
          </span>
          <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm">
            Tailwind CSS
          </span>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
            localStorage
          </span>
        </div>
      </div>

      {/* 联系方式 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold mb-4">联系我们</h2>
        <div className="space-y-3 text-gray-600">
          <p>
            <span className="font-medium">作者：</span>Music Builder Team
          </p>
          <p>
            <span className="font-medium">邮箱：</span>
            <a href="mailto:contact@musicbuilder.example" className="text-blue-600 hover:underline">
              contact@musicbuilder.example
          </a>
          </p>
          <p>
            <span className="font-medium">网站：</span>
            <a href="#" className="text-blue-600 hover:underline">
              https://musicbuilder.example
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
