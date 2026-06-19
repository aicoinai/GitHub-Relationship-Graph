import React from 'react';
import { Github, Network, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Network className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-slate-950 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white flex items-center gap-2">
                GitHub 关系图谱
                <Sparkles className="w-4 h-4 text-purple-400" />
              </h1>
              <p className="text-xs text-slate-400">热门资源可视化 · 力导向布局</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-slate-300">实时数据</span>
            </div>
            <a
              href="https://github.com/trending"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all text-white text-sm border border-slate-700/50"
            >
              <Github className="w-4 h-4" />
              <span>Trending</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
